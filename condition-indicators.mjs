import {readIndicatorRecords,saveIndicatorRecord} from './indicator-store-bridge.mjs';
import {shortNames} from './condition-indicator-pages.mjs';
(() => {
  'use strict';
  const $ = s => document.querySelector(s), esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const params=new URLSearchParams(location.search);
  const embedded=params.get('embedded')==='1';
  const readOnly=sessionStorage.getItem('demo-family-mode')==='1';
  const patient=params.get('patient')||'p1';
  const KEY='health-six-demo-integrated-v1:'+encodeURIComponent(params.get('mock')||'normal')+':'+encodeURIComponent(patient);
  const fields = {
    sbp:['收缩压','mmHg'],dbp:['舒张压','mmHg'],glucose:['血糖','mmol/L'],hba1c:['糖化血红蛋白','%'],
    ldl:['低密度脂蛋白胆固醇 LDL-C','mmol/L'],tg:['甘油三酯 TG','mmol/L'],tc:['总胆固醇 TC','mmol/L'],hdl:['高密度脂蛋白胆固醇 HDL-C','mmol/L'],
    hcy:['同型半胱氨酸','μmol/L'],urate:['血尿酸','μmol/L'],weight:['体重','kg'],alt:['丙氨酸转氨酶 ALT','U/L'],ast:['天冬氨酸转氨酶 AST','U/L']
  };
  const configs = {
    bp:{name:'高血压',keys:['sbp','dbp'],source:'家用血压计',hint:'尽量对照相同测量场景与来源的记录。'},
    glucose:{name:'高血糖',keys:['glucose','hba1c'],source:'血糖仪',hint:'空腹、餐后2小时、随机分别对比；糖化血红蛋白使用独立检验日期。'},
    lipid:{name:'高血脂',keys:['ldl','tg','tc','hdl'],source:'医院化验报告',hint:'保留报告的检验日期与来源，四项指标分别查看。'},
    urate:{name:'高尿酸',keys:['urate'],source:'医院化验报告',hint:'单位固定为 μmol/L；请按对应单位录入。'},
    hcy:{name:'高同型半胱氨酸血症',keys:['hcy'],source:'医院化验报告',hint:'按报告记录日期、数值、单位与来源。'},
    weight:{name:'体重管理',keys:['weight'],source:'体重秤',hint:'对照相同测量条件下的体重记录。'},
    liver:{name:'脂肪肝',keys:['weight','alt','ast'],source:'体重秤',hint:'体重、肝酶和影像报告分别记录。肝酶正常也不能排除脂肪肝。'},
    plaque:{name:'颈动脉斑块',keys:[],source:'医院超声报告',hint:'报告按检查日期排列；对照同侧、同部位，变化需由专业人员核对。'}
  };
  $('#hm-condition').innerHTML=['bp','lipid','glucose','urate','hcy','weight'].map(k=>`<option value="${k}">${configs[k].name}</option>`).join('');
  const seed = [];
  const addSeed = (condition,date,values,source,type) => seed.push({condition,date,values,source,type,kind:'record',demo:true});
  [['2026-09-14T08:00',148,92],['2026-09-28T08:00',142,89],['2026-10-12T08:00',138,86]].forEach(([d,s,b])=>addSeed('bp',d,{sbp:s,dbp:b},'家用血压计'));
  [['2026-09-14T07:30',7.8],['2026-09-28T07:30',7.5],['2026-10-12T07:30',7.1]].forEach(([d,g])=>addSeed('glucose',d,{glucose:g},'血糖仪','空腹'));
  addSeed('glucose','2026-09-14T12:00',{glucose:10.2},'血糖仪','餐后2小时');
  addSeed('glucose','2026-10-12T12:00',{glucose:9.6},'血糖仪','餐后2小时');
  addSeed('glucose','2026-10-10T15:20',{glucose:8.8},'血糖仪','随机');
  addSeed('lipid','2026-08-14',{ldl:3.6,tg:2.1,tc:5.8,hdl:1.1},'医院化验报告');
  addSeed('lipid','2026-10-12',{ldl:3.1,tg:1.9,tc:5.3,hdl:1.2},'医院化验报告');
  [['2026-08-14',470],['2026-09-14',450],['2026-10-12',430]].forEach(([d,u])=>addSeed('urate',d,{urate:u},'医院化验报告'));
  [['2026-08-14T08:00',75],['2026-09-14T08:00',73.5],['2026-10-12T08:00',72]].forEach(([d,w])=>addSeed('liver',d,{weight:w},'体重秤'));
  seed.push({condition:'glucose',kind:'report',date:'2026-10-10',hba1cDate:'2026-10-09',source:'医院化验报告',values:{hba1c:7.2},conclusion:'糖化血红蛋白检验结果（演示）',demo:true});
  seed.push({condition:'liver',kind:'report',date:'2026-08-13',source:'医院超声报告',reportType:'影像检查',values:{},conclusion:'超声提示脂肪肝（演示）',demo:true});
  seed.push({condition:'liver',kind:'report',date:'2026-08-14',source:'医院化验报告',reportType:'肝酶化验',values:{alt:60,ast:42},conclusion:'ALT、AST检验结果（演示）',demo:true});
  seed.push({condition:'plaque',kind:'report',date:'2026-08-14',source:'医院超声报告',values:{},side:'左侧',site:'颈总动脉分叉处',size:'12 × 2.1 mm',echo:'低回声斑块',stenosis:'报告未给出狭窄率',conclusion:'左侧颈动脉斑块（演示）',demo:true});
  [['2026-09-14',18.2],['2026-10-12',17.6]].forEach(([d,v])=>addSeed('hcy',d,{hcy:v},'医院化验报告'));
  [['2026-09-14T08:00',75],['2026-10-12T08:00',74]].forEach(([d,v])=>addSeed('weight',d,{weight:v},'体重秤'));
  const integrated=params.has('patient');
  let items = integrated?readIndicatorRecords(patient):structuredClone(seed), loadError = '';
  try {
    const raw = localStorage.getItem(KEY);
    if(raw&&!integrated) {
      const parsed = JSON.parse(raw);
      if(parsed.version!==1 || !Array.isArray(parsed.items) || !parsed.items.every(r=>configs[r.condition] && typeof r.date==='string' && r.values && typeof r.source==='string')) throw Error('invalid');
      items = parsed.items;
    }
  } catch { loadError='无法读取浏览器存储，暂显示初始演示数据。保存失败时会明确提示。'; }
  let historyPage=0,reportPage=0,detailRecord=null,detailReturn='history';
  const requested=params.get('condition');
  let current=configs[requested]?requested:'urate', mode='summary', formKind='record', metric=current==='glucose'?'空腹':configs[current].keys[0];
  $('#hm-condition').value=current;
  document.querySelector('.hm-title').textContent=configs[current].name+(current==='plaque'?'':'指标');
  document.title=configs[current].name+'指标 · 华溯健康';
  const fontScale=Number(localStorage.getItem('demo-text-scale')||1);
  document.documentElement.style.setProperty('--patient-scale',Number.isFinite(fontScale)&&fontScale>=1&&fontScale<=2?fontScale:1);
  if(embedded)document.body.classList.add('embedded');
  if(fontScale>1.25)document.body.classList.add('font-large');
  document.body.classList.add('linked-condition');
  if(readOnly)document.body.classList.add('read-only');
  const back=document.createElement('a');back.className='hm-link return-mine';back.textContent='← 返回我的';
  const backParams=new URLSearchParams({patient});if(params.get('mock'))backParams.set('mock',params.get('mock'));
  back.href='patient.html?'+backParams+'#mine';
  document.querySelector('.hm-top').prepend(back);
  const order = list => [...list].sort((a,b)=>a.date.localeCompare(b.date));
  const currentItems = () => order(items.filter(r=>r.condition===current));
  const primaryKeys = () => current==='bp'?['sbp','dbp']:[current==='glucose' && metric!=='hba1c'?'glucose':metric];
  function selectedRecords() {
    const keys=primaryKeys();
    return order(currentItems().filter(r=>keys.every(k=>Number.isFinite(r.values[k])) && (current!=='glucose'||metric==='hba1c'||r.type===metric)).map(r=>({...r,date:metric==='hba1c'?(r.hba1cDate||r.date):r.date})));
  }
  const displayDate = d => d.replace('T',' ');
  const valueText = (r,keys) => r?keys.map(k=>r.values[k]).join(' / '):'暂无记录';
  function notify(s,error=false) { $('#hm-status').textContent=s; $('#hm-status').classList.toggle('hm-error',error); }
  function filters() {
    const opts=current==='glucose'?[['空腹','空腹血糖'],['餐后2小时','餐后2小时血糖'],['随机','随机血糖'],['hba1c','糖化血红蛋白']]:configs[current].keys.map(k=>[k,shortNames[k]]);
    $('#hm-filter-wrap').hidden=!['glucose','lipid','liver'].includes(current)||mode!=='summary';
    $('#hm-filter').innerHTML=opts.map(([k,l])=>`<option value="${k}" ${metric===k?'selected':''}>${l}</option>`).join('');
  }
  function chart(list,keys,unit) {
    if(list.length<2) return '<p class="hm-hint">至少两次同类型记录后展示变化。</p>';
    const vals=list.flatMap(r=>keys.map(k=>r.values[k])), lo=Math.min(...vals), hi=Math.max(...vals), pad=Math.max((hi-lo)*.2,1), min=lo-pad,max=hi+pad;
    const start=Date.parse(list[0].date),end=Date.parse(list.at(-1).date);
    const x=r=>end===start?210:112+(Date.parse(r.date)-start)/(end-start)*196,y=v=>154-(v-min)/(max-min)*112;
    let svg=`<svg class="trend" viewBox="0 0 340 196" role="img" aria-label="${esc(keys.map(k=>fields[k][0]).join('与'))}按日期变化，单位${esc(unit)}"><title>演示数据趋势</title><text x="8" y="26">${esc(unit)}</text>`;
    [min,(min+max)/2,max].forEach(v=>{svg+=`<line x1="112" y1="${y(v)}" x2="308" y2="${y(v)}" stroke="#dce7df"/><text x="104" y="${y(v)+4}" text-anchor="end">${+v.toFixed(1)}</text>`;});
    keys.forEach((k,i)=>{
      const color=i?'#b97538':'#24796d';
      svg+=`<polyline fill="none" stroke="${color}" stroke-width="2.5" ${i?'stroke-dasharray="5 3"':''} points="${list.map(r=>`${x(r)},${y(r.values[k])}`).join(' ')}"/>`;
      list.forEach(r=>{svg+=`<circle cx="${x(r)}" cy="${y(r.values[k])}" r="4" fill="${color}"><title>${esc(displayDate(r.date))} · ${esc(r.source)} · ${esc(fields[k][0])} ${r.values[k]} ${esc(unit)}</title></circle>`;});
    });
    svg+=`<text x="112" y="190">${list[0].date.slice(5,10)}</text><text x="308" y="190" text-anchor="end">${list.at(-1).date.slice(5,10)}</text></svg>`;
    return svg+(keys.length>1?'<div class="legend"><span>实线 · 收缩压</span><span>虚线 · 舒张压</span></div>':'');
  }
  function reportMarkup(r) {
    const lines = [['报告类型',r.reportType],['侧别',r.side],['部位',r.site],['尺寸原文',r.size],['回声或性状',r.echo],['狭窄描述',r.stenosis],['报告结论',r.conclusion]];
    return `<div class="hm-small">${esc(displayDate(r.date))} · ${esc(r.source)} · 演示</div>`+
      Object.entries(r.values).map(([k,v])=>`<div class="hm-report-line">${esc(fields[k][0])}：${v} ${esc(fields[k][1])}${k==='hba1c'?`<div class="hm-small">检验日期 ${esc(r.hba1cDate||r.date)}</div>`:''}</div>`).join('')+
      lines.filter(([,v])=>v).map(([l,v])=>`<div class="hm-report-line"><span class="hm-small">${l}：</span>${esc(v)}</div>`).join('')+
      (r.file?`<div class="hm-small">文件名：${esc(r.file)}（未上传、未保存文件内容）</div>`:'');
  }
  const actionButton=(label,action,cls='')=>`<button class="hm-button ${cls}" data-action="${action}" type="button">${label}</button>`;
  const unitFor=()=>fields[primaryKeys()[0]]?.[1]||'';
  const recordLabel=()=>current==='liver'?(metric==='weight'?'记体重':'补充化验报告'):current==='plaque'?'补充报告':'记一次';
  function summary() {
    const rs=currentItems().filter(r=>r.kind==='report'),list=current==='plaque'?[]:selectedRecords(),last=current==='plaque'?rs.at(-1):list.at(-1);
    let content='';
    if(current==='plaque')content=`<h2 class="hm-card-title">最近一次超声报告</h2>${last?`<p class="hm-latest-site">${esc(last.side||'侧别未注明')} · ${esc(last.site||'部位未注明')}</p><p class="hm-small">${esc(last.date)}</p>`:'<p>暂无报告</p>'}`;
    else if(current==='bp')content=`<h2 class="hm-card-title">最新血压 · mmHg</h2><div class="hm-bp-current">${['sbp','dbp'].map(k=>`<div><span>${shortNames[k]}</span><strong>${last?last.values[k]:'—'}</strong></div>`).join('')}</div><p class="hm-small">${last?esc(displayDate(last.date)):'暂无记录'}${last?.status?' · '+esc(last.status):''}</p>`;
    else content=`<h2 class="hm-card-title">${current==='glucose'&&metric!=='hba1c'?esc(metric+'血糖'):esc(shortNames[primaryKeys()[0]])}</h2><div class="hm-latest-value"><strong>${last?last.values[primaryKeys()[0]]:'—'}</strong><span>${esc(unitFor())}</span></div><p class="hm-small">${last?esc(displayDate(last.date)):'暂无记录'}${last?.status?' · '+esc(last.status):''}</p>`;
    const recordAction=current==='plaque'||(current==='liver'&&metric!=='weight')?'report':'record';
    $('#hm-view').innerHTML=`<section class="hm-card hm-latest">${content}</section><div class="hm-home-primary">${actionButton(recordLabel(),recordAction,'hm-primary')}</div><div class="hm-home-menu ${current==='plaque'?'two':''}">${current!=='plaque'?actionButton('看变化','trend'):''}${actionButton('看记录','history')}${actionButton('看报告','reports')}</div><p class="hm-home-note">${current==='plaque'?'变化需核对同侧、同部位。':'数值变化仅供记录对照。'}</p>`;
  }
  function trendView() {
    const keys=primaryKeys(),list=selectedRecords(),first=list[0],last=list.at(-1),unit=unitFor();
    const delta=list.length>1?'较最早记录 '+keys.map(k=>{const d=+(last.values[k]-first.values[k]).toFixed(2);return(d>0?'+':'')+d;}).join(' / ')+(metric==='hba1c'?' 个百分点':' '+unit):'至少两次同类型记录后对比。';
    const changed=new Set(list.map(r=>r.source.trim())).size>1||new Set(list.map(r=>r.scene||'未注明')).size>1;
    const label=current==='bp'?'血压':current==='glucose'&&metric!=='hba1c'?metric+'血糖':shortNames[keys[0]];
    const caution=changed?'':current==='liver'?'体重或肝酶变化不代表病情改善。':current==='glucose'?'同类型血糖分别比较。':'请对照相同测量条件。';
    $('#hm-view').innerHTML=`<section class="hm-card"><h2 class="hm-card-title">${esc(label)} · ${esc(unit)}</h2><div class="hm-compare">${[['最早',first],['最新',last]].map(([l,r])=>`<div><span class="hm-small">${l}</span><strong class="hm-number">${valueText(r,keys)}</strong><span class="hm-small">${r?esc(r.date.slice(0,10)):'暂无记录'}</span></div>`).join('')}</div><p class="hm-delta">${esc(delta)}</p>${changed?'<p class="hm-hint">来源或场景不同，先核对可比性。</p>':''}${chart(list,keys,unit)}</section>${caution?`<p class="hm-hint">${esc(caution)}</p>`:''}${actionButton('返回首页','back','hm-wide')}`;
  }
  function pager(page,count) {
    return `<div class="hm-pager"><button class="hm-button" data-action="previous-page" ${page===0?'disabled':''}>上一页</button><span>${page+1} / ${Math.max(1,count)}</span><button class="hm-button" data-action="next-page" ${page+1>=count?'disabled':''}>下一页</button></div>`;
  }
  function listView(reportOnly=false) {
    const all=currentItems().slice().reverse().filter(r=>!reportOnly||r.kind==='report'),size=2,page=reportOnly?reportPage:historyPage,count=Math.ceil(all.length/size),list=all.slice(page*size,(page+1)*size);
    $('#hm-view').innerHTML=`<section class="hm-card"><div class="hm-page-heading"><h2 class="hm-card-title">${reportOnly?'报告记录':'历次记录'}</h2></div>${list.map(r=>{
      const firstKey=Object.keys(r.values)[0];const value=r.values.sbp!=null&&r.values.dbp!=null?`血压 ${r.values.sbp} / ${r.values.dbp} mmHg`:firstKey?`${{ldl:'LDL-C',tg:'TG',tc:'TC',hdl:'HDL-C'}[firstKey]||shortNames[firstKey]} ${r.values[firstKey]} ${fields[firstKey][1]}`:'测量记录';
      return `<button class="hm-record-row" data-action="record-detail" data-index="${items.indexOf(r)}"><span class="hm-record-copy"><span class="hm-small">${esc(displayDate(r.date))}</span><strong>${esc(r.kind==='report'?(r.reportType||'检查报告'):(r.type?r.type+' · '+value:value))}</strong></span><span class="hm-row-open" aria-hidden="true">›</span></button>`;
    }).join('')||'<p>暂无记录</p>'}</section>${count>1?pager(page,count):''}${reportOnly?`<div class="hm-home-primary">${actionButton('补充报告','report','hm-primary')}</div>`:''}${actionButton('返回首页','back','hm-wide')}`;
  }
  function detailView() {
    const r=detailRecord;
    $('#hm-view').innerHTML=`<section class="hm-card"><h2 class="hm-card-title">${r.kind==='report'?'报告详情':'记录详情'}</h2>${r.kind==='report'?reportMarkup(r):`<p class="hm-small">${esc(displayDate(r.date))}</p>`+Object.entries(r.values).map(([k,v])=>`<p class="hm-report-line">${esc(fields[k][0])}：<strong>${v} ${fields[k][1]}</strong></p>`).join('')+`<p>来源：${esc(r.source)}</p>${r.type?`<p>类型：${esc(r.type)}</p>`:''}${r.scene?`<p>场景：${esc(r.scene)}</p>`:''}`}</section>${actionButton('返回列表','return-list','hm-wide')}`;
  }
  function input(name,label,type='text',required=false,value='') {
    return `<div class="hm-form-item"><label class="hm-label" for="hm-${name}">${label}</label><input class="hm-input" id="hm-${name}" name="${name}" type="${type}" ${required?'required':''} ${type==='number'?'min="0.01" step="any" inputmode="decimal"':''} value="${esc(value)}"></div>`;
  }
  function choice(name,label,options,value) { return `<div class="hm-form-item"><label class="hm-label" for="hm-${name}">${label}</label><select class="hm-select" id="hm-${name}" name="${name}">${options.map(o=>`<option ${o===value?'selected':''}>${esc(o)}</option>`).join('')}</select></div>`; }
  function form() {
    const report=formKind==='report',c=configs[current];
    const localNow=new Date();localNow.setMinutes(localNow.getMinutes()-localNow.getTimezoneOffset());
    const today=localNow.toISOString().slice(0,10);
    let ks=c.keys;
    if(current==='liver')ks=report?['alt','ast']:['weight'];
    if(current==='glucose'&&!report)ks=metric==='hba1c'?['hba1c']:['glucose'];
    if(current==='lipid'&&!report)ks=[metric];
    const dateOnly=report||['lipid','urate','hcy'].includes(current)||ks[0]==='hba1c';
    const sourceDefault=report?'医院报告':ks[0]==='hba1c'?'医院化验报告':c.source;
    const nums=ks.map(k=>input(k,fields[k].join(' · '),'number',!report));
    const dateSource=input('date',report?'检查／检验日期':dateOnly?'检验日期':'测量时间',dateOnly?'date':'datetime-local',true,dateOnly?today:localNow.toISOString().slice(0,16))+input('source','来源','text',true,sourceDefault)+(integrated?'<label class="hm-hint"><input type="checkbox" name="purposeConsent" required> 同意本次资料用于健康记录与管理师核对</label>':'');
    const conclusion='<div class="hm-form-item"><label class="hm-label" for="hm-conclusion">报告结论'+(current==='plaque'?' *':'')+'</label><textarea class="hm-input" id="hm-conclusion" name="conclusion" '+(current==='plaque'?'required':'')+'></textarea></div>'+input('file','报告文件（可选）','file')+'<p class="hm-hint">仅保存文件名，附件不会上传。</p>';
    const typeChoice=current==='glucose'&&ks.includes('glucose')?choice('type','血糖类型',['空腹','餐后2小时','随机'],metric):'';
    let groups;
    if(!report)groups=[['填写指标',typeChoice+nums.join('')],['核对时间与来源',dateSource+(current==='bp'?'<details class="hm-extra"><summary>测量场景（可选）</summary>'+choice('scene','测量场景',['未注明','家庭静息','诊室','其他'],'家庭静息')+'</details>':'')]];
    else if(current==='plaque')groups=[['报告位置',choice('side','侧别',['左侧','右侧','双侧','未注明'],'左侧')+input('site','部位（按报告填写）','text',true)],['报告描述',input('size','尺寸与单位')+input('echo','回声或性状')+input('stenosis','狭窄描述')],['报告结论',conclusion],['核对日期与来源',dateSource]];
    else if(current==='glucose')groups=[['血糖结果（可留空）',typeChoice+nums[0]],['糖化结果（可留空）',nums[1]+input('hba1cDate','糖化血红蛋白检验日期','date')],['报告结论',conclusion],['核对日期与来源',dateSource]];
    else if(current==='lipid')groups=[['血脂结果（可留空）',nums.slice(0,2).join('')],['其他血脂（可留空）',nums.slice(2).join('')],['报告结论',conclusion],['核对日期与来源',dateSource]];
    else groups=[['报告指标（可留空）',(current==='liver'?choice('reportType','报告类型',['肝酶化验','影像检查'],'肝酶化验'):'')+nums.join('')],['报告结论',conclusion],['核对日期与来源',dateSource]];
    let step=0;
    $('#hm-view').innerHTML=`<section class="hm-card hm-form-card"><form id="hm-form" novalidate><p class="hm-step-count" id="hm-step-count" role="status" aria-live="polite"></p>${groups.map(([title,body],i)=>`<section class="hm-step" data-step="${i}" ${i?'hidden':''}><h2 class="hm-card-title" tabindex="-1">${title}</h2>${body}</section>`).join('')}<div class="hm-buttons"><button class="hm-button" type="button" id="hm-previous">取消</button><button class="hm-button hm-primary" type="submit" id="hm-next">下一步</button></div></form></section>`;
    const formNode=$('#hm-form');
    function showStep(n){notify('');step=n;formNode.querySelectorAll('.hm-step').forEach((node,i)=>node.hidden=i!==step);$('#hm-step-count').textContent=`${groups[step][0]} · ${step+1}/${groups.length}`;$('#hm-previous').textContent=step?'上一步':'取消';$('#hm-next').textContent=step===groups.length-1?'保存记录':'下一步';if(embedded)parent.postMessage({type:'condition-indicator-top'},location.origin);}
    function checkStep(){for(const n of formNode.querySelector(`.hm-step[data-step="${step}"]`).querySelectorAll('input,select,textarea')){if(!n.checkValidity()){n.reportValidity();return false;}}return true;}
    $('#hm-previous').addEventListener('click',()=>{if(step)showStep(step-1);else{mode='summary';render();notify('');}});
    showStep(0);
    if(report)$('#hm-file').accept='image/*,.pdf';
    formNode.querySelectorAll('input[type=date]').forEach(n=>n.max=today);formNode.querySelectorAll('input[type=datetime-local]').forEach(n=>n.max=today+'T23:59');
    const hb=formNode.querySelector('#hm-hba1c');if(hb)hb.max='100';
    if(report&&current==='glucose')hb.addEventListener('input',()=>$('#hm-hba1cDate').required=hb.value.trim()!=='');
    if(current==='liver'&&report)$('#hm-reportType').addEventListener('change',()=>{const imaging=$('#hm-reportType').value==='影像检查';['alt','ast'].forEach(k=>{const n=$('#hm-'+k);n.disabled=imaging;n.closest('.hm-form-item').hidden=imaging;});});
    $('#hm-form').addEventListener('submit',event=>{
      event.preventDefault();if(readOnly)return notify('家属当前仅查看资料。',true);if(!checkStep())return;if(step<groups.length-1){if(step===0&&current==='bp'&&$('#hm-sbp').value&&$('#hm-dbp').value&&Number($('#hm-sbp').value)<=Number($('#hm-dbp').value))return notify('高压应大于低压，请核对。',true);showStep(step+1);return;}for(const n of formNode.querySelectorAll('input,select,textarea')){if(!n.checkValidity()){showStep(Number(n.closest('.hm-step').dataset.step));n.reportValidity();return;}}const fd=new FormData(event.target),values={};
      for(const k of ks) {const v=fd.get(k); if(v!==null&&String(v).trim()!=='') {if(!Number.isFinite(Number(v))||Number(v)<=0) return notify('请填写大于0的有效数值。',true); values[k]=Number(v);}}
      if(values.sbp!=null&&values.sbp<=values.dbp) return notify('请核对收缩压和舒张压，收缩压应大于舒张压。',true);
      if(values.hba1c>100) return notify('糖化血红蛋白百分比不能大于100。',true);
      const date=String(fd.get('date')), hba1cDate=String(fd.get('hba1cDate')||'');
      const checkDate=d=>/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/.test(d)&&Number.isFinite(Date.parse(d))&&d.slice(0,10)<=today;
      if(!checkDate(date)) return notify('请核对日期，不支持未来日期。',true);
      if(report&&current==='glucose'&&values.hba1c!=null&&!checkDate(hba1cDate)){showStep(1);return notify('请补充糖化血红蛋白的有效检验日期。',true);}
      const source=String(fd.get('source')).trim(),conclusion=String(fd.get('conclusion')||'').trim();
      if(!source) return notify('请填写来源。',true);
      if(report&&!Object.keys(values).length&&!conclusion) return notify('请填写一项指标或报告结论，文件名不能代替报告记录。',true);
      const r={condition:current,kind:formKind,date,source,values,demo:true};
      ['type','scene','reportType','side','site','size','echo','stenosis'].forEach(k=>{if(fd.has(k)) r[k]=String(fd.get(k)).trim();});
      if(report) Object.assign(r,{conclusion,hba1cDate,file:$('#hm-file').files[0]?.name||''});
      const next=[...items,r];
      try {if(integrated)items=saveIndicatorRecord(patient,r,{consent:fd.get('purposeConsent')==='on',family:readOnly});else localStorage.setItem(KEY,JSON.stringify({version:1,items:next}));} catch {return notify('浏览器存储不可用，未保存。请保留当前填写内容。',true);}
      if(!integrated)items=next; if(current==='glucose'&&values.glucose!=null) metric=r.type;
      if(current==='liver'&&!report) metric='weight';
      mode='summary';render();notify(integrated?'已保存至健康档案，等待管理师核对。':'记录已保存。');
    });
  }
  function render() {
    filters();document.body.dataset.view=mode;$('#hm-status').textContent='';
    if(mode==='form')form();else if(mode==='history')listView();else if(mode==='reports')listView(true);else if(mode==='trend')trendView();else if(mode==='detail')detailView();else summary();
    if(embedded)parent.postMessage({type:'condition-indicator-top'},location.origin);
  }
  $('#hm-condition').addEventListener('change',()=>{current=$('#hm-condition').value;metric=current==='glucose'?'空腹':configs[current].keys[0];mode='summary';render();});
  $('#hm-filter').addEventListener('change',()=>{metric=$('#hm-filter').value;render();});
  $('#hm-view').addEventListener('click',e=>{
    const b=e.target.closest('[data-action]');if(!b)return;const a=b.dataset.action;if(readOnly&&['record','report'].includes(a))return;
    if(a==='previous-page'||a==='next-page'){const d=a==='next-page'?1:-1;if(mode==='reports')reportPage+=d;else historyPage+=d;}
    else if(a==='record-detail'){detailRecord=items[Number(b.dataset.index)];if(!detailRecord)return;detailReturn=mode;mode='detail';}
    else if(a==='return-list')mode=detailReturn;
    else if(a==='record'||a==='report'){mode='form';formKind=a;}
    else if(['trend','history','reports'].includes(a)){mode=a;historyPage=reportPage=0;}
    else mode='summary';
    render();
  });
  render();if(loadError)notify(loadError,true);
  if(readOnly)notify('家属当前仅查看演示记录。');
  if(embedded){
    let previousHeight=0;
    const resize=()=>{const height=document.querySelector('#health-indicator-example').getBoundingClientRect().height;if(height!==previousHeight){previousHeight=height;parent.postMessage({type:'condition-indicator-size',height},location.origin);}};
    new ResizeObserver(resize).observe(document.querySelector('#health-indicator-example'));
    resize();
  }
})();
