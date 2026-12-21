import http from 'node:http';
import path from 'node:path';
import {readFile, stat, realpath} from 'node:fs/promises';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {Readable} from 'node:stream';

const ownFile = fileURLToPath(import.meta.url);
const defaultRoot = path.dirname(ownFile);
const cookieName = 'huasuo_public_chat';
const lifetime = 8 * 3600_000;
const allowedActions = new Set(['open_profile', 'open_questionnaire', 'upload_report']);
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8',
  '.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8',
  '.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png',
  '.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.gif':'image/gif',
  '.ico':'image/x-icon','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf',
  '.mp4':'video/mp4','.webm':'video/webm','.pdf':'application/pdf','.txt':'text/plain; charset=utf-8'};

const failure = (status, code, message) => Object.assign(new Error(message), {status, code});
function send(res, status, data) {
  res.writeHead(status, {'Content-Type':'application/json; charset=utf-8',
    'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  res.end(JSON.stringify(data));
}
async function readBody(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 24_000) throw failure(413, 'BODY_TOO_LARGE', '消息内容过长。');
    chunks.push(chunk);
  }
  try {
    const value = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
    if (!value || Array.isArray(value) || typeof value !== 'object') throw new Error();
    return value;
  } catch { throw failure(400, 'INVALID_JSON', '消息格式不正确。'); }
}

export async function loadPatientEnvironment(root = defaultRoot, env = process.env) {
  // Load only this application's model settings. Other project credentials stay local.
  for (const file of [path.join(root, '.server', '.env'), path.join(root, '..', '.env')]) {
    let text;
    try { text = await readFile(file, 'utf8'); } catch (e) { if (e.code === 'ENOENT') continue; throw e; }
    for (const line of text.split(/\r?\n/)) {
      const m = line.match(/^\s*(DEEPSEEK_API_KEY|DEEPSEEK_MODEL|DEEPSEEK_BASE_URL)\s*=\s*(.*?)\s*$/);
      if (m && !env[m[1]]) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
    }
  }
  return env;
}

export async function createPatientServer({root = defaultRoot, env = process.env, fetchImpl = fetch, patientUpstream} = {}) {
  const base = await realpath(root);
  if(patientUpstream===undefined){
    try{patientUpstream=JSON.parse(await readFile(path.join(base,'.server','patient-upstream.json'),'utf8'));}
    catch(error){if(error.code!=='ENOENT')throw error;}
  }
  const upstream=patientUpstream?new URL(patientUpstream.url):null;
  if(upstream&&(upstream.protocol!=='https:'||upstream.username||upstream.password||upstream.pathname!=='/'||upstream.search||upstream.hash))throw Error('Invalid patient upstream');
  const upstreamRoutes=(patientUpstream?.api_routes||[]).map(route=>({...route,pattern:new RegExp(route.path)}));
  const prompt = (await readFile(path.join(base, '.server', 'ai-butler-prompt.md'), 'utf8')).trim();
  const modelUrl = new URL('chat/completions', (env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com').replace(/\/?$/, '/'));
  if (!['https:', 'http:'].includes(modelUrl.protocol)) throw new Error('Invalid model URL');
  const visitors = new Map(), chats = new Map(), rates = new Map(), cache = new Map();
  let inFlight = 0;

  function visitor(req, res) {
    const now = Date.now();
    for (const [id, item] of visitors) if (item.expires < now) visitors.delete(id);
    for (const [id, item] of chats) if (!item.pending && item.expires < now) chats.delete(id);
    const token = (req.headers.cookie || '').split(';').map(x => x.trim())
      .find(x => x.startsWith(cookieName + '='))?.slice(cookieName.length + 1);
    if (token && visitors.has(token)) return token;
    if (visitors.size >= 2000) throw failure(429, 'CHAT_BUSY', '健康管家有点忙，请稍后再试。');
    const id = randomUUID();
    visitors.set(id, {expires: now + lifetime});
    const secure = req.headers.origin?.startsWith('https:') || req.headers['x-forwarded-proto'] === 'https';
    res.setHeader('Set-Cookie', `${cookieName}=${id}; HttpOnly; SameSite=Lax; Path=/api/demo; Max-Age=28800${secure ? '; Secure' : ''}`);
    return id;
  }

  function checkOrigin(req) {
    if (req.headers['x-demo-terminal'] && req.headers['x-demo-terminal'] !== 'patient') {
      throw failure(403, 'PATIENT_REQUIRED', '请使用患者端。');
    }
    if (!req.headers.origin) return;
    let origin;
    try { origin = new URL(req.headers.origin); } catch { throw failure(403, 'ORIGIN_DENIED', '请求来源不允许。'); }
    const allowed = new Set(['huasuo-health-demo.app.workbuddy.host', '127.0.0.1', 'localhost', '[::1]']);
    if (!allowed.has(origin.hostname)) throw failure(403, 'ORIGIN_DENIED', '请求来源不允许。');
  }

  // Publishing transport only: the existing local service still owns agents and business rules.
  async function forwardPatient(req,res,pathname){
    if(!upstreamRoutes.some(route=>route.pattern.test(pathname)&&route.methods.includes(req.method)))throw failure(404,'NOT_FOUND','该服务暂时不可用。');
    if(pathname==='/api/demo/intake/browser-chat'){
      const now=Date.now(),ip=String(req.headers['x-forwarded-for']||req.socket.remoteAddress).split(',')[0].trim();
      for(const [key,value] of rates)if(value.until<now)rates.delete(key);
      const rate=rates.get(ip)||{count:0,until:now+60_000};rates.set(ip,rate);
      if(++rate.count>20||inFlight>=8)throw failure(429,'CHAT_BUSY','健康管家有点忙，请稍后再试。');
    }
    let size=0;const chunks=[];
    for await(const chunk of req){size+=chunk.length;if(size>512000)throw failure(413,'BODY_TOO_LARGE','消息内容过长。');chunks.push(chunk);}
    const headers={'X-Demo-Terminal':'patient',Origin:upstream.origin};
    for(const key of ['content-type','accept'])if(req.headers[key])headers[key]=req.headers[key];
    // The public demo returns one complete reply instead of relaying token streams through both proxies.
    if(pathname==='/api/demo/intake/browser-chat')headers.accept='application/json';
    // WorkBuddy sharing cookies are not forwarded to the local business system.
    const cookies=(req.headers.cookie||'').split(';').map(x=>x.trim()).filter(x=>/^(?:demo_patient|demo_session)=/.test(x));
    if(cookies.length)headers.Cookie=cookies.join('; ');
    inFlight++;
    const controller=new AbortController(),closed=()=>{if(!res.writableEnded)controller.abort();};res.on('close',closed);
    try{
      const target=new URL(req.url,upstream);target.searchParams.delete('sharecode');
      const response=await fetchImpl(target,{method:req.method,headers,redirect:'error',signal:AbortSignal.any([controller.signal,AbortSignal.timeout(120000)]),
        ...(!['GET','HEAD'].includes(req.method)?{body:Buffer.concat(chunks)}:{})});
      const stream=response.headers.get('content-type')?.includes('text/event-stream');
      const outgoing={'Content-Type':response.headers.get('content-type')||'application/json; charset=utf-8','Cache-Control':stream?'no-cache, no-transform':'no-store','X-Content-Type-Options':'nosniff','X-Accel-Buffering':'no'};
      const setCookies=response.headers.getSetCookie?.()||[];if(setCookies.length)outgoing['Set-Cookie']=setCookies;
      res.writeHead(response.status,outgoing);
      if(stream)res.flushHeaders();
      if(req.method==='HEAD'||!response.body){res.end();return;}
      await new Promise((resolve,reject)=>{const source=Readable.fromWeb(response.body);source.on('error',reject);res.once('finish',resolve);res.once('close',resolve);source.pipe(res);});
    }catch(error){if(!res.headersSent)throw failure(502,'SERVICE_UNAVAILABLE','当前无法办理，请稍后再试。');res.end();}
    finally{inFlight--;res.off('close',closed);}
  }

  async function chat(req, res) {
    const owner = visitor(req, res), input = await readBody(req);
    const query = typeof input.query === 'string' ? input.query.trim() : '';
    if (!query || query.length > 4000) throw failure(400, 'INVALID_QUERY', '请输入要发送的内容。');
    const now = Date.now(), ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress).split(',')[0].trim();
    for (const [id, value] of rates) if (value.until < now) rates.delete(id);
    const rate = rates.get(ip) || {count: 0, until: now + 60_000};
    if (++rate.count > 20 || inFlight >= 8) throw failure(429, 'CHAT_BUSY', '健康管家有点忙，请稍后再试。');
    rates.set(ip, rate);
    if (!env.DEEPSEEK_API_KEY) throw failure(503, 'CHAT_UNAVAILABLE', '健康管家暂时无法回复，请稍后重试。');
    const requested = typeof input.conversationId === 'string' ? input.conversationId : '';
    let conversation = requested && chats.get(requested);
    if (requested && (!conversation || conversation.owner !== owner)) {
      throw failure(409, 'CHAT_SESSION_CHANGED', '这段对话已经失效，请再发一次刚才的话。');
    }
    if (conversation?.pending) throw failure(409, 'CHAT_IN_PROGRESS', '请等健康管家回复后再发送。');
    if (!conversation && chats.size >= 1000) throw failure(429, 'CHAT_BUSY', '健康管家有点忙，请稍后再试。');
    const id = requested || randomUUID();
    conversation ||= {owner, messages: [], expires: now + lifetime};
    conversation.pending = true;
    chats.set(id, conversation);
    inFlight++;
    try {
      const state = '当前只可访问本段对话，不能读取数据库、个人档案、报告或订单。不要声称已读取、保存或提交资料，不编造个人健康结论。不要展示内部实现、演示或测试说明。需要查看资料时引导用户使用已有页面入口。';
      const messages = [{role:'system', content:prompt + '\n\n' + state},
        ...conversation.messages, {role:'user', content:query}];
      const response = await fetchImpl(modelUrl, {method:'POST',
        headers:{'Content-Type':'application/json', Authorization:`Bearer ${env.DEEPSEEK_API_KEY}`},
        body:JSON.stringify({model:env.DEEPSEEK_MODEL || 'deepseek-chat', messages, temperature:0.2, max_tokens:800, stream:false}),
        signal:AbortSignal.timeout(60_000)});
      if (!response.ok) throw failure(502, 'CHAT_UNAVAILABLE', '健康管家暂时无法回复，请稍后重试。');
      const value = await response.json();
      const raw = value?.choices?.[0]?.message?.content;
      if (typeof raw !== 'string' || !raw.trim()) throw failure(502, 'CHAT_UNAVAILABLE', '健康管家暂时无法回复，请稍后重试。');
      const marker = raw.match(/\[\[action:([a-z_]+)\]\]/)?.[1];
      const answer = raw.replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/\[\[action:[a-z_]+\]\]/g, '').trim();
      if (!answer) throw failure(502, 'CHAT_UNAVAILABLE', '健康管家暂时无法回复，请稍后重试。');
      conversation.messages = [...conversation.messages, {role:'user',content:query}, {role:'assistant',content:answer}].slice(-16);
      conversation.expires = Date.now() + lifetime;
      const data = {answer, conversationId:id, ...(allowedActions.has(marker) ? {action:marker} : {})};
      send(res, 200, {data, ...data});
    } catch (error) {
      if (!requested) chats.delete(id);
      throw error.status ? error : failure(502, 'CHAT_UNAVAILABLE', '健康管家暂时无法回复，请稍后重试。');
    } finally { conversation.pending = false; inFlight--; }
  }

  async function serve(req, res, pathname) {
    let relative;
    try { relative = decodeURIComponent(pathname).replace(/^\/+/, '') || 'index.html'; }
    catch { throw failure(400, 'INVALID_PATH', '页面地址不正确。'); }
    if(upstream&&(patientUpstream.blocked_pages||[]).includes(path.basename(relative)))throw failure(404,'NOT_FOUND','页面不存在。');
    if (relative.split(/[\\/]/).some(part => part.startsWith('.')) ||
        /^(?:server\.js|package(?:-lock)?\.json)$/.test(relative) || relative.includes('\0')) {
      throw failure(403, 'PRIVATE_FILE', '无法访问此文件。');
    }
    let file = path.resolve(base, relative);
    if (!file.startsWith(base + path.sep)) throw failure(403, 'PRIVATE_FILE', '无法访问此文件。');
    try {
      if ((await stat(file)).isDirectory()) file = path.join(file, 'index.html');
      file = await realpath(file);
      if (!file.startsWith(base + path.sep)) throw failure(403, 'PRIVATE_FILE', '无法访问此文件。');
      if (path.relative(base, file).split(path.sep).some(part => part.startsWith('.'))) {
        throw failure(403, 'PRIVATE_FILE', '无法访问此文件。');
      }
      const info = await stat(file), type = mime[path.extname(file).toLowerCase()] || 'application/octet-stream';
      let entry = cache.get(file);
      if (!entry || entry.mtime !== info.mtimeMs) {
        const bytes = await readFile(file);
        entry = {mtime:info.mtimeMs, bytes, gzip:/^(text\/|application\/json|image\/svg)/.test(type) && bytes.length > 1024 ? gzipSync(bytes) : null};
        if (cache.size > 128) cache.clear();
        cache.set(file, entry);
      }
      const compressed = entry.gzip && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
      const bytes = compressed ? entry.gzip : entry.bytes;
      res.writeHead(200, {'Content-Type':type,'Content-Length':bytes.length,'Cache-Control':'no-cache',
        'X-Content-Type-Options':'nosniff','Vary':'Accept-Encoding',...(compressed ? {'Content-Encoding':'gzip'} : {})});
      res.end(req.method === 'HEAD' ? undefined : bytes);
    } catch (e) {
      if (e.status) throw e;
      if (['ENOENT','ENOTDIR'].includes(e.code)) throw failure(404, 'NOT_FOUND', '页面不存在。');
      throw e;
    }
  }

  return http.createServer(async (req, res) => {
    try {
      const pathname = new URL(req.url, 'http://localhost').pathname;
      if (pathname.startsWith('/api/')) {
        checkOrigin(req);
        if(upstream){await forwardPatient(req,res,pathname);return;}
        if (pathname === '/api/demo/health' && req.method === 'GET') {
          send(res, 200, {data:{ready:true, chatConfigured:Boolean(env.DEEPSEEK_API_KEY)}}); return;
        }
        if (pathname === '/api/demo/session') {
          if (req.method === 'DELETE') {
            const token = (req.headers.cookie || '').split(';').map(x => x.trim())
              .find(x => x.startsWith(cookieName + '='))?.slice(cookieName.length + 1);
            visitors.delete(token);
            for (const [id, item] of chats) if (item.owner === token) chats.delete(id);
            res.setHeader('Set-Cookie', `${cookieName}=; HttpOnly; SameSite=Lax; Path=/api/demo; Max-Age=0`);
            send(res, 200, {data:{signedOut:true}}); return;
          }
          if (!['POST','GET'].includes(req.method)) throw failure(405, 'METHOD_NOT_ALLOWED', '该操作不可用。');
          if (req.method === 'POST') {
            const input = await readBody(req);
            if (input.accountCode && input.accountCode !== 'mobile-diabetes-preview') {
              throw failure(403, 'ACCOUNT_UNAVAILABLE', '当前账号不可用。');
            }
          }
          visitor(req, res);
          send(res, 200, {data:{terminal:'patient',mode:'public_chat',signedIn:false,profile:null}}); return;
        }
        if (pathname === '/api/demo/intake/context' && req.method === 'GET') {
          visitor(req, res);
          send(res, 200, {data:{progress:'visitor',signedIn:false,profile:null,questionnaireStatus:'not_started'}}); return;
        }
        if (pathname === '/api/demo/intake/chat' && req.method === 'POST') { await chat(req,res); return; }
        throw failure(404, 'NOT_FOUND', '该服务暂时不可用。');
      }
      if (!['GET','HEAD'].includes(req.method)) throw failure(405, 'METHOD_NOT_ALLOWED', '该操作不可用。');
      await serve(req, res, pathname);
    } catch (error) {
      if (!res.headersSent && !res.destroyed) send(res, error.status || 500,
        {error:{code:error.code || 'SERVICE_UNAVAILABLE',message:error.status ? error.message : '服务暂时不可用，请稍后重试。'}});
      else if (!res.writableEnded) res.end();
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === ownFile) {
  await loadPatientEnvironment();
  const server = await createPatientServer();
  server.listen(Number(process.env.PORT || 8080), process.env.HOST || '0.0.0.0', () => {
    console.log('Patient page and chat service ready.');
  });
}
