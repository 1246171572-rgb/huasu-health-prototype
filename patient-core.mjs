import {e,icon,btn,badge,field,select,check,form,toast} from './ui.mjs?v=20261028c';
import {load,save,action,addQueue,now} from './store.mjs';
import {experiencePages} from './patient-experience.mjs?v=20261028c';
import {isDoctorRequest} from './external-hospital.mjs?v=20261028c';
import {healthMetricCards,healthMetricPairs} from './patient-health-view.mjs?v=20261028c';
import {careState,currentTasks} from './patient-experience-model.mjs?v=20261028c';
import {CORE_TODAY,CORE_DIRECTIONS,CONSTITUTIONS,applyCoreRecord,latestCore,latestPhysical,recordSummary,wecomInvitation} from './patient-core-model.mjs?v=20261028c';
const nav=(label,route,cls='secondary full')=>btn(label,'p-nav',cls,`data-route="${e(route)}"`);
const back=(route='management')=>`<button class="backlink" data-act="p-nav" data-route="${route}">${icon('back',20)}返回</button>`;
const title=(label,sub='')=>`<div class="px-title"><h1>${label}</h1>${sub?`<p>${e(sub)}</p>`:''}</div>`;
const section=(label,more='')=>`<div class="px-section"><h2>${label}</h2>${more}</div>`;
const row=(label,route,ic='file',detail='')=>`<button class="px-row" data-act="p-nav" data-route="${route}"><span class="px-row-icon">${icon(ic,23)}</span><span><strong>${label}</strong>${detail?`<small>${e(detail)}</small>`:''}</span>${icon('chevron',20)}</button>`;
const shortcuts=items=>`<div class="px-shortcuts core-shortcuts">${items.map(([label,route,ic])=>`<button data-act="p-nav" data-route="${route}"><span>${icon(ic,24)}</span>${label}</button>`).join('')}</div>`;
const fieldset=(label,content)=>`<fieldset class="core-fieldset"><legend>${label}</legend>${content}</fieldset>`;
const numeric=(label,name,value='',options={})=>field(label,name,value,'number',options);
const confirmed=()=>check('我已核对本次填写的信息','confirmed',false);
const savedRecords=(p,kind)=>{
 const rs=(p.coreRecords||[]).filter(r=>!kind||r.kind===kind).slice(0,6);
 const names={baseline:'身体指标',daily:'日常记录',followup:'随访记录',constitution:'体质与感受'};
 return rs.length?rs.map(r=>`<section class="px-card core-record"><div class="flex between"><strong>${names[r.kind]}</strong>${badge(r.status,r.status==='待人工核对'?'orange':'')}</div><p class="px-muted">${e(r.date)} · ${e(r.source)}</p><p>${e(recordSummary(r))}</p></section>`).join(''):'<div class="px-empty"><h3>还没有填写记录</h3><p>填写后会保存在这里。</p></div>';
};
const physical=healthMetricCards;
function management(p){
 const state=careState(p),last=latestCore(p,'daily'),tasks=currentTasks(p),next=tasks.find(t=>t.status==='待完成');
 return `${title('健管','每天少做几步，照顾好自己')}<section class="px-state-card"><div class="px-overline">我的健康管理</div><h2>${e(state.title)}</h2><p>${e(state.text)}</p>${nav(state.label,state.route,'px-state-link')}</section>
 ${shortcuts([['日常记录','daily-record','leaf'],['填写随访','followup','chat'],['阶段变化','assessment','chart']])}
 ${section(state.active?'今天的安排':'我的日常记录',nav(state.active?'全部':'查看记录',state.active?'today':'core-records','text-button'))}<section class="px-card"><div class="core-today"><span class="px-row-icon">${icon(state.active?'calendar':'file',24)}</span><div><h3>${e(next?.name||(last?.date===CORE_TODAY?'今天的近况已保存':'记录一次今天的近况'))}</h3><p class="px-muted">${next?e(next.time):last?'最近填写：'+e(last.date):'活动、睡眠和心情，一次填写'}</p></div></div><div class="px-two-actions">${nav(next?'去完成':'记一次近况',next?'today':'daily-record','primary')}${nav('找管理师','help','secondary')}</div></section>
 ${section('身体指标',nav('补记','core-baseline','text-button'))}${physical(p)}
 <div class="px-list mt">${row('健康管理评估','evaluation','chart')}${row('我的方案','plan','calendar')}${row('标准方案','standard-plan','leaf')}${row('我的服务团队','service-team','users')}</div>`;
}
function baselineForm(p){return `${back()}${title('基本建档','先填写手边已有的测量结果')}<section class="px-card">${form('p-core-baseline',
 field('测量日期','date',CORE_TODAY,'date',{required:true})+
 fieldset('基本身体指标',`<div class="core-form-grid">${numeric('身高 cm','height')}${numeric('体重 kg','weight')}${numeric('腰围 cm','waist')}</div><p class="px-muted">BMI按本次体重与已记录身高计算。</p>`)+
 `<details class="core-more"><summary>我还测了血压或心率</summary><div class="core-form-grid">${numeric('收缩压 mmHg','sbp')}${numeric('舒张压 mmHg','dbp')}${numeric('心率或脉搏 次/分','pulse')}</div></details>`+
 select('本次测量来源','source',['本人实际测量','设备读数手动记录','已有报告'],'本人实际测量')+confirmed(),'核对并保存')}
 </section><div class="px-list mt">${row('已有体检报告','capture','upload','直接上传，已有资料不重复填写')}${row('补充基本资料','profile','user','联系方式、过敏与已有注意事项')}${row('查看开始时的情况','baseline','calendar')}</div>`;}
function daily(p){return `${back()}${title('记一次近况','填已记录的数值，其余可以留空')}<div class="core-record-toolbar">${nav('记录身体指标','indicator-records','secondary')}${nav('查看指标变化','assessment','text-button')}</div><section class="px-card">${form('p-core-daily',field('记录日期','date',CORE_TODAY,'date',{required:true})+
 `<div class="core-form-grid">${numeric('今天活动 分钟','activityMinutes')}${numeric('昨晚睡眠 小时','sleepHours')}${numeric('体重 kg 可选','weight')}</div>`+
 select('今天心情怎么样？','mood',[['','请选择'],'比较轻松','一般','有些困扰','希望找人聊聊'],'')+
 select('今天的精力','energy',[['','请选择'],'精力不错','一般','容易疲劳'],'')+
 `<details class="core-more"><summary>补充饮食记录</summary><div class="core-form-grid">${numeric('蔬菜 g/日','vegetables')}${numeric('水果 g/日','fruit')}${numeric('饮水 mL/日','water')}</div></details>`+
 confirmed(),'核对并保存')}
 </section>${section('最近填写')}${savedRecords(p,'daily')}`;}
function followup(p){const last=latestCore(p,'followup');return `${back()}${title('填写本周随访','回顾近7天，管理师收到后跟进')}<div class="core-record-toolbar">${nav('查看与补记指标','indicator-records','secondary')}</div><section class="px-card"><div class="core-mini-context">已有身体指标可直接沿用 ${nav('补记指标','core-baseline','text-button')}</div>${form('p-core-followup',field('本次记录日期','date',CORE_TODAY,'date',{required:true})+
 select('本周安排完成得怎么样？','completion',[['','请选择'],'基本完成','部分完成','暂时做不到'],'')+
 `<div class="core-form-grid">${numeric('平均睡眠 小时/晚','sleepHours')}${numeric('活动总量 分钟/周','activityMinutes')}${numeric('情绪困扰 天/周','emotionDays')}${numeric('疲劳影响活动 天/周','fatigueDays')}</div>`+
 select('希望谁帮助您？','support',['暂不需要','健康管理师','营养师','心理咨询师'],'暂不需要')+
 `<details class="core-more"><summary>还有想补充的情况</summary>${field('想告诉管理师的事','note','','textarea')}</details>`+confirmed(),'提交给健康管理师')}
 </section>${last?section('最近一次随访填写')+savedRecords(p,'followup'):''}`;}
function team(p,db){return `${back('mine')}${title('我的服务团队')}<section class="px-card"><div class="core-team-person"><span class="px-row-icon">${icon('user',26)}</span><div><h2>${e(p.manager||'待安排')}</h2><p class="px-muted">专属健康管理师</p></div></div><p class="px-muted">服务时间 ${e(db.rules.hours)}</p>${nav('在这里和管理师沟通','platform-chat','primary full')}</section><div class="px-list mt">${row('营养支持','platform-chat','leaf','由健康管理师协调真人营养师')}${row('心理支持','platform-chat','heart','由健康管理师协调真人心理咨询师')}${row('企微专属服务群','wecom','chat','按需加入，也可继续在这里沟通')}</div>${section('记录与跟进')}<div class="px-list">${row('填写随访','followup','file')}${row('查看阶段变化','assessment','chart')}</div>`;}
function humanChat(p,db){
 const messages=p.serviceMessages||[],qs=db.queue.filter(q=>q.patientId===p.id&&q.kind==='人工求助');
 const replies=qs.filter(q=>q.feedback).map(q=>({author:q.owner||p.manager,text:q.feedback,date:q.feedbackAt||q.completedDate||q.due,staff:true}));
 const entries=[...messages.map(m=>({...m,staff:false})),...replies].sort((a,b)=>String(a.date).localeCompare(String(b.date)));
 return `${back('service-team')}${title('和管理师沟通',p.manager+' · '+db.rules.hours)}<div class="core-conversation">${entries.length?entries.slice(-10).map(m=>`<div class="core-human-message ${m.staff?'':'mine'}"><small>${e(m.staff?m.author:'我')} · ${e(m.date)}</small><p>${e(m.text)}</p></div>`).join(''):'<section class="px-card"><h3>想聊什么，直接告诉我</h3><p class="px-muted">消息发送后，由健康管理师接手回复。</p></section>'}</div><section class="px-card mt">${form('p-core-message',select('希望获得的帮助','support',['健康管理师','营养师','心理咨询师'],'健康管理师')+field('给管理师留言','message','','textarea',{required:true,placeholder:'说说您的需要或遇到的困难'}),'发送给管理师')}</section><div class="px-two-actions mt">${nav('填写随访','followup','secondary')}${nav('记录指标','core-baseline','secondary')}</div>${nav('查看我的请求','help','text-button full')}`;
}
function wecom(p){const invite=wecomInvitation(p);return `${back('service-team')}${title('企微专属服务群')}<section class="px-card"><span class="px-row-icon">${icon('chat',28)}</span><h2 class="mt">${invite?'已收到入群邀请':'尚未收到入群邀请'}</h2><p class="px-muted">${invite?'邀请来自您的健康管理师。':'需要群内联络时，可以请管理师发送邀请。'}</p>${invite?`<a class="btn primary full" href="${e(invite.url)}" target="_blank" rel="noopener noreferrer">查看入群邀请</a>`:btn('请管理师发送邀请','p-core-wecom','secondary full')}${nav('继续在这里沟通','platform-chat','primary full')}</section><section class="px-card mt"><h3>需要填写健康记录时</h3><p class="px-muted">群里收到提醒后，回到这里填写和查看。</p><div class="px-two-actions">${nav('日常记录','daily-record','secondary')}${nav('填写随访','followup','secondary')}</div></section>`;}
function standardPlan(p){const selected=sessionStorage.getItem('core-plan-direction')||(CORE_DIRECTIONS.some(d=>d.name===p.focus)?p.focus:'通用健康管理'),direction=CORE_DIRECTIONS.find(d=>d.name===selected)||CORE_DIRECTIONS[0];
 return `${back()}${title('标准方案')}<div class="core-direction-picker">${select('想了解的管理方向','core-plan-direction',CORE_DIRECTIONS.map(d=>d.name),direction.name)}</div><section class="px-card"><span class="px-overline">${e(direction.group)}</span><h2>${e(direction.name)}</h2><p class="px-muted">${e(direction.focus)}</p><dl class="core-details"><div><dt>核心记录</dt><dd>${e(direction.metrics)}</dd></div><div><dt>阶段回顾</dt><dd>指标变化、执行情况、生活感受</dd></div></dl></section><div class="px-list mt">${row('生活方式','daily-record','leaf','饮食、睡眠、烟酒习惯')}${row('身体活动','daily-record','sun','一般活动、已有抗阻安排')}${row('心理与社会支持','service-team','heart','情绪、家人朋友与真人支持')}<details class="core-plan-more"><summary>查看其他服务内容</summary>${row('非医疗养生','constitution','leaf','日常养生与已有体质资料')}${row('已有用药提醒','medication-reminders','clock')}${row('健康教育','education','file')}</details></div><section class="px-card mt"><h3>希望进一步管理？</h3><p class="px-muted">与管理师确认个人安排和相应服务后，由管理师办理入组。</p>${btn('请管理师联系我','p-core-plan-interest','primary full',`data-direction="${e(direction.name)}"`)}</section>`;
}
function constitution(p){return `${back('indicator-records')}${title('体质与日常感受')}<section class="px-card">${form('p-core-constitution',field('记录日期','date',CORE_TODAY,'date',{required:true})+select('已有体质结果','constitutionResult',CONSTITUTIONS,'未提供')+field('结果出处 有结果时填写','resultSource','','text',{placeholder:'如已有体质报告名称'})+numeric('近7日疲劳影响活动 天','fatigueDays')+confirmed(),'核对并保存')}</section><div class="px-list mt">${row('上传已有体质报告','capture','upload')}${row('日常养生安排','plan','leaf')}</div>${section('已有记录')}${savedRecords(p,'constitution')}`;}
function resultReturn(p){const reports=p.reports.filter(r=>r.sourceType==='hospital-return'||r.origin==='hospital'||r.hospitalReturned===true);return `${back('records')}${title('院方回传资料')}<div class="px-list">${reports.length?reports.map(r=>`<button class="px-row" data-act="p-report" data-id="${e(r.id)}"><span class="px-row-icon">${icon('file',24)}</span><span><strong>${e(r.name)}</strong><small>${e(r.date)} · ${e(r.source)}</small></span>${icon('chevron',20)}</button>`).join(''):'<section class="px-empty"><h3>暂无院方回传资料</h3><p>已有的纸质或电子报告，也可以直接上传。</p></section>'}</div><div class="px-two-actions mt">${nav('上传已有报告','capture','primary')}${nav('查看全部报告','reports','secondary')}</div>${nav('资料用途与授权','privacy','text-button full')}`;}
function indicators(){return `${back('records')}${title('分项指标与感受')}<div class="px-indicators">${[['高血压','血压'],['高血糖','血糖'],['高血脂','血脂'],['高尿酸','尿酸'],['高同型半胱氨酸血症','同型半胱氨酸'],['体重管理','体重'],['睡眠管理','睡眠'],['疼痛管理','身体感受']].map(([key,label])=>`<button data-act="p-condition" data-condition="${key}">${icon('chart',24)}<strong>${label}</strong>${icon('chevron',19)}</button>`).join('')}<button data-act="p-nav" data-route="constitution">${icon('leaf',24)}<strong>体质</strong>${icon('chevron',19)}</button></div>`;}
function assessment(p){const a=p.assessment,pairs=healthMetricPairs(p);
 return `${back()}${title('阶段变化')}<section class="px-card"><div class="flex between"><h2>身体指标对照</h2>${nav('补记','core-baseline','text-button')}</div>${pairs.length?pairs.map(({key,current,base})=>`<div class="core-compare"><strong>${e(key==='餐后血糖'?'餐后2小时血糖':key)}</strong><div><small>开始时</small><span>${base?e(base.value)+' '+e(base.unit):'待核对基线'}</span></div><div><small>最近 ${e(current.date)}</small><span>${e(current.value)} ${e(current.unit)}</span>${current.verified===false?'<small>待核对</small>':''}</div></div>`).join(''):'<p class="px-muted">有记录后，可以在这里查看变化。</p>'}</section><section class="px-card mt"><h3>管理师阶段意见</h3>${a?`<p>${e(a.reason)}</p><p class="px-muted">${e(a.author)} · ${e(a.date)}</p><p>${e(a.outcome)}</p>`:'<p class="px-muted">还没有已确认的阶段评估。</p>'}<p class="px-muted">下次复评 ${e(p.cycle.review||'待管理师安排')}</p>${nav('补充本阶段情况','followup','primary full')}</section><div class="px-two-actions mt">${btn('申请复评','p-review','secondary','data-reason="本人申请阶段回顾"')}${nav('联系管理师','platform-chat','secondary')}</div>`;
}
function mine(p){return experiencePages.mine(p).replace('<div class="px-list">','<div class="px-list">'+row('我的服务团队','service-team','users')+row('日常与随访记录','core-records','file'));}
function records(p){return `${back('mine')}${title('健康档案')}${physical(p)}${shortcuts([['补记指标','indicator-records','scale'],['日常记录','daily-record','leaf'],['填写随访','followup','chat']])}<div class="px-list mt">${row('分项指标与感受','indicator-records','chart')}${row('我的报告','reports','file')}${row('院方回传资料','hospital-results','hospital')}${row('基本资料与建档','profile','user')}${row('开始时的情况','baseline','calendar')}${row('本轮与历史管理','history','heart')}</div>`;}

export const corePages={
 home:(p)=>experiencePages.home({...p,reports:[...p.reports].sort((a,b)=>b.date.localeCompare(a.date))}).replace('data-route="survey"','data-route="core-baseline"').replace('健康问卷','基本建档'),
 management,mine,records,assessment,'standard-plan':standardPlan,'indicator-records':indicators,
 'core-baseline':baselineForm,'daily-record':daily,followup,'service-team':team,'platform-chat':humanChat,wecom,constitution,
 'hospital-results':resultReturn,'core-records':p=>`${back('records')}${title('填写与随访记录')}${savedRecords(p)}`,
 help:(p,db)=>`${back()}${title('找人帮忙')}<section class="px-card"><h2>${e(p.manager)}</h2><p class="px-muted">专属健康管理师 · ${e(db.rules.hours)}</p>${nav('在这里继续沟通','platform-chat','primary full')}${nav('查看服务团队','service-team','secondary full')}</section>${section('我的请求')}${db.queue.filter(q=>q.patientId===p.id&&q.kind!=='医生交接').slice(0,5).map(q=>`<section class="px-card"><div class="flex between"><strong>${e(q.title)}</strong>${badge(q.status,'orange')}</div>${q.feedback?`<p>${e(q.feedback)}</p>`:'<p class="px-muted">等待工作人员处理</p>'}</section>`).join('')||'<p class="px-muted">暂时没有待处理的请求。</p>'}`
};
export function coreAction(act,b,{p,loginThen}){
 if(!act.startsWith('p-core-'))return false;
 const title=act==='p-core-wecom'?'希望收到企微服务群邀请':act==='p-core-resume'?'希望恢复健康管理':'希望了解'+(b.dataset.direction||'通用健康管理')+'方案';
 loginThen(()=>{const db=load(),client=db.patients.find(x=>x.id===p.id);addQueue(db,p.id,'人工求助',title,{reason:act==='p-core-wecom'?'本人申请可选企微联络，健康记录继续在系统填写':'需与本人沟通并由真人确认后续安排',owner:client.manager,cycleId:client.cycle.id});save(db);toast('已提交，等待管理师联系');location.hash='help';});return true;
}
export function coreForm(name,v,{p,actor,loginThen}){
 if(!name.startsWith('p-core-'))return false;
 loginThen(()=>{
  const db=load(),client=db.patients.find(x=>x.id===p.id);
  if(name==='p-core-message'){
   if(!v.message?.trim())throw Error('请填写想告诉管理师的内容');
   if(/医疗级|医疗服务|医疗套餐|医疗项目/.test(v.message)&&/买|购买|下单|付款/.test(v.message)){toast('医疗服务需前往互联网医院下单购买');location.hash='hospital-services';return;}
   if(isDoctorRequest(v.message)){toast('联系医生需前往互联网医院，与院方真人医生继续沟通');location.hash='hospital';return;}
   if(!['健康管理师','营养师','心理咨询师'].includes(v.support))throw Error('请核对需要的支持');
   action(db,'help',{pid:p.id,title:'平台内沟通：'+v.support,reason:v.message.trim()},actor);
   const q=db.queue.find(q=>q.patientId===p.id&&q.title==='平台内沟通：'+v.support&&q.status!=='已反馈');
   client.serviceMessages??=[];client.serviceMessages.push({id:'message-'+Date.now(),text:v.message.trim().slice(0,1000),date:now(),author:actor,queueId:q?.id||'',support:v.support});
   save(db);toast('消息已发送，等待管理师回复');location.hash='platform-chat';return;
  }
  const kind=name.slice('p-core-'.length);applyCoreRecord(db,p.id,kind,v,{actor});save(db);toast(kind==='followup'?'随访已保存，等待管理师核对':'记录已保存');location.hash='core-records';
 });return true;
}
if(typeof document!=='undefined')document.addEventListener('change',event=>{if(event.target.name==='core-plan-direction'){sessionStorage.setItem('core-plan-direction',event.target.value);window.dispatchEvent(new HashChangeEvent('hashchange'));}});
