import {experiencePages,experienceAction,experienceChat,patientComposer,PATIENT_TABS} from './patient-experience.mjs?v=20261028c';
import {corePages,coreAction,coreForm} from './patient-core.mjs?v=20261028c';
import {showcasePages,showcaseAction,showcaseForm} from './patient-showcase.mjs?v=20261028c';
import {MOBILE_DATE} from './patient-showcase-data.mjs?v=20261028c';
import {leaderPages,leaderAction} from './patient-leader-layout.mjs?v=20261028c';
import {hospitalPages,requiresHospital,showTransferPrompt} from './external-hospital.mjs?v=20261028c';
import {usableExternalUrl} from './patient-experience-model.mjs?v=20261028c';
import {CONDITION_INDICATORS,conditionIndicatorId,conditionIndicatorHref} from './condition-indicator-links.mjs?v=20261028c';
import {patientDirections,relevantMetricNames,DIRECTION_FIELDS} from './focus-model.mjs?v=20261028c';
import {directionFields} from './focus-ui.mjs?v=20261028c';
import {referencePages,referenceAction,referenceForm} from './patient-reference.mjs?v=20261028c';
import {patientTab,todaySummary} from './patient-layout.mjs?v=20261028c';
import {extraPages,extraAction,extraForm} from './patient-extra.mjs?v=20261028c';
import {load,save,TODAY} from './store.mjs';
import {e,icon,logo,badge,btn,link,field,select,check,form,modal,closeModal,toast,mutate,currentPatient,currentPid,trend,stats,reportOriginal} from './ui.mjs?v=20261028c';
export let capture={kind:'report',files:[],urls:[]};
const route=()=>location.hash.slice(1)||'home';
const go=r=>{location.hash=r;};
const patientActor=()=>sessionStorage.getItem('demo-family-mode')==='1'&&currentPatient().family.enabled?currentPatient().family.name:currentPatient().name;
const back=to=>`<button class="backlink" data-act="p-nav" data-route="${to}">${icon('back',20)}返回</button>`;
const navButton=(text,r,style='secondary',ic='')=>btn(`${ic?icon(ic):''}${text}`,'p-nav',style,`data-route="${r}"`);
const statusTone=s=>s==='已完成'||s==='已核对'||s==='管理中'?'':s==='已出组'?'blue':'orange';
export function patientRender(){
 const p=currentPatient(),requested=route(),r=requested.startsWith('condition-service/')?'condition-service':requested,db=load();
 const activeFrame=document.querySelector('#condition-indicator-frame');
 if(r==='condition-service'&&activeFrame?.contentDocument?.querySelector('#hm-form')&&new URL(activeFrame.src).searchParams.get('condition')===conditionIndicatorId(sessionStorage.getItem('demo-condition'),requested))return;
 if(!p.family.enabled)sessionStorage.removeItem('demo-family-mode');
 const family=sessionStorage.getItem('demo-family-mode')==='1';
 const page={...extraPages,...referencePages,today:today,records:records,'record-history':records,capture:capturePage,report:reportPage,reports:reportLibrary,'care-tools':careTools,privacy:privacy,units:units,'health-settings':healthSettings,'condition-service':conditionService,profile:profile,assessment:assessment,help:help,emergency:emergency,accompany:accompany,settings:settings,followup:followup,baseline:baseline,reminders:reminders,'medication-reminders':reminders,...experiencePages,...corePages,...showcasePages,...leaderPages,...hospitalPages}[r]||leaderPages.home;
 const selected=patientTab(r);
 document.documentElement.style.removeProperty('--patient-scale');
 document.querySelector('#app').innerHTML=`<div class="mobile-stage"><section class="phone ${r==='mine'?'mine-center':''}" style="font-size:24px"><header class="phone-header"><a class="logo" href="#home">${logo()}</a><div class="header-actions"><button class="help-top" data-act="p-nav" data-route="mine" aria-label="我的资料与设置">${icon('user',23)}</button><button class="help-top" data-act="p-hospital-contact">${icon('hospital',21)}联系医生</button></div></header><div class="phone-main" id="phone-scroll" tabindex="0" aria-label="页面内容">${family?`<div class="note mb">${e(p.name)}的健康资料 · 家属只读查看${btn('返回本人账户','p-family-exit','text-button full')}</div>`:''}${family?familyView(p,r,db):page(p,db)}</div>${family?'':patientComposer(r,p)}<nav class="phone-nav" aria-label="主导航">${PATIENT_TABS.map(([id,t,ic])=>`<a href="#${id}" class="${selected===id?'active':''}" ${selected===id?'aria-current="page"':''}>${icon(ic)}<span>${t}</span></a>`).join('')}</nav></section></div>`;
}
function familyView(p,r,db){
 if(r==='report'){const report=p.reports.find(x=>x.id===sessionStorage.getItem('demo-report-id'))||p.reports[0];return report?`<h1>${e(report.name)}</h1><p class="small">${e(report.date)} · ${e(report.status)}</p>${reportOriginal(report)}`:'<p>尚无报告。</p>';}
 return `<h1>${e(p.name)}的健康记录</h1><p class="small mb">获本人授权后查看监测、报告和日常反馈。</p><section class="card"><h3>最近的监测</h3>${p.metrics.slice(-4).reverse().map(m=>`<p class="small mt">${e(m.key)} ${e(m.value)} ${e(m.unit)}<br>${e(m.date)} · ${e(m.source)}</p>`).join('')||'<p class="small mt">暂无记录。</p>'}</section><h2 class="section-title">报告</h2><div class="mobile-list">${p.reports.map(x=>`<button class="list-item" data-act="p-report" data-id="${x.id}"><span class="row-icon">${icon('file')}</span><div class="row-body"><h3>${e(x.name)}</h3><p>${e(x.date)} · ${e(x.status)}</p></div>${icon('chevron')}</button>`).join('')||'<p class="small">暂无报告。</p>'}</div><h2 class="section-title">身体反馈与跟进</h2>${p.directionRecords.slice(0,4).map(x=>`<div class="card mb"><h3>${e(x.direction)}</h3><p class="small mt">${e(x.fields.feeling||x.fields.context||x.fields.conclusion||'已记录')} ${e(x.fields.part||'')}<br>${e(x.date)} · ${e(x.source)}</p></div>`).join('')}${p.followups.slice(0,3).map(x=>`<div class="card mb"><p class="small">${e(x.text)}<br>${e(x.author)} · ${e(x.date)}</p></div>`).join('')}`;
}
function rows(items){return items.map(([r,t,d,ic])=>`<button class="list-item" data-act="p-nav" data-route="${r}"><span class="row-icon">${icon(ic)}</span><div class="row-body"><h3>${t}</h3><p>${d}</p></div>${icon('chevron',20)}</button>`).join('');}
function careTools(){return `${back('management')}<h1>管理与跟进</h1><div class="mobile-list mt">${rows([['assessment','阶段评估与出入组','先评估，再结束或申请复评','chart'],['renewal','本轮续期申请','管理师评估后调整本轮安排','calendar'],['notices','消息与提醒','执行提醒与真人反馈','bell'],['contact','真人联络进展','经本人授权衔接合作院方','users'],['hospital','合作互联网医院入口','由院方和真人医生承接','hospital'],['emergency','紧急求助','及时获得线下帮助','alert']])}</div>`;}
function today(p){
 if(p.experience?.paused)return `${back('management')}<h1>管理任务已暂停</h1><section class="card"><p>健康管理师将与您沟通后续安排。</p>${navButton('查看沟通进展','help','primary full')}</section>`;
 if(p.cycle.state!=='管理中')return `${back('home')}<h1>今天要做的事</h1><div class="card"><h3>${e(todaySummary(p).detail)}</h3><p class="small mt">${p.cycle.state==='已出组'?'已完成本期管理，您仍可记录指标或申请复评。':'查看计划或先上传资料，管理师会协助准备。'}</p><div class="stack mt">${navButton(p.cycle.state==='待确认出组'?'查看本轮评估':p.cycle.state==='已出组'?'查看评估与复评':'查看我的计划',['待确认出组','已出组'].includes(p.cycle.state)?'assessment':'plan','primary')}${btn('记录一个指标','p-metric','secondary')}${navButton('申请再次评估','assessment','secondary')}</div></div>`;
 const s=stats(p);
 return `${back('home')}<h1>今天要做的事</h1><p class="small mb">${p.showcase?MOBILE_DATE:TODAY} · 已完成 ${s.done}/${s.total} 项</p><div class="progress mb"><span style="width:${s.rate}%"></span></div><div class="mobile-list">${p.tasks.map(t=>`<section class="card task-card"><div class="flex"><span class="row-icon">${icon(t.kind==='体重'?'scale':t.kind==='睡眠时长'?'clock':'leaf')}</span><div class="row-body"><h3>${e(t.name)}</h3><p class="small">${e(t.time)} · ${e(t.status)}</p></div>${t.status==='已完成'?icon('check',28):''}</div>${t.status==='待完成'?`<div class="task-actions">${t.kind==='睡眠时长'?btn('记录昨晚情况','p-focus-feedback','primary',`data-direction="睡眠管理"`):t.kind==='疼痛反馈'?btn('记录身体感受','p-focus-feedback','primary',`data-direction="疼痛管理"`):load().fields.some(f=>f.name===t.kind)?btn('去记录','p-metric','primary',`data-key="${e(t.kind)}"`):btn('我完成了','p-task-done','primary',`data-tid="${t.id}"`)}${btn('暂时做不到','p-task-unable','secondary',`data-tid="${t.id}"`)}</div>`:t.reason?`<p class="small">已记录原因：${e(t.reason)}<br>健康管理师会查看并跟进。</p>`:''}</section>`).join('')}</div><div class="grid2 mt">${navButton('生活知识','education','secondary','leaf')}${navButton('随访问答','followup','secondary','chat')}</div>${patientDirections(p).some(n=>['睡眠管理','疼痛管理'].includes(n))?btn('说说今天的身体感受','p-focus-feedback','secondary full','style="margin-top:14px"'):''}`;
}
function records(p){
 const keys=[...new Set(p.metrics.map(m=>m.key))],selected=sessionStorage.getItem('demo-trend-key'),key=keys.includes(selected)?selected:keys[0]||'体重';
 return `<h1>健康记录</h1>${select('查看哪个指标的变化','metric-trend',keys,key)}${trend(p,key,true)}<div class="card mt"><h3>与本轮起始情况对照</h3>${p.cycle.baseline.map(b=>{const latest=p.metrics.filter(m=>m.key===b.key&&m.unit===b.unit).slice().sort((a,b)=>a.date.localeCompare(b.date)).at(-1);return `<p class="small mt">${e(b.key)}：起始 ${e(b.value)} ${e(b.unit)}（${e(b.date)}）${latest?`<br>最近 ${e(latest.value)} ${e(latest.unit)}（${e(latest.date)}，${latest.verified===false?'待核对':'本人记录/已核对资料'}）`:''}</p>`;}).join('')||'<p class="small">当前尚未确认本轮基线。</p>'}<p class="small mt">只展示同单位记录，不据此判断健康风险。</p></div><div class="grid2 mt">${navButton('开始时的情况','baseline','secondary')}${navButton('阶段变化','assessment','secondary')}</div><div class="card-heading mt"><h2 class="section-title" style="margin:0">我的报告</h2>${btn(`${icon('plus',19)}上传`,'p-capture','text-button','data-kind="report"')}</div><div class="mobile-list">${p.reports.length?p.reports.map(r=>`<button class="list-item" data-act="p-report" data-id="${r.id}"><span class="row-icon">${icon('file')}</span><div class="row-body"><h3>${e(r.name)}</h3><p>${e(r.type)} · ${e(r.date)}</p>${badge(r.status,statusTone(r.status))}</div>${icon('chevron',20)}</button>`).join(''):'<div class="card"><p class="small">还没有报告，可以先上传一份。</p></div>'}</div><h2 class="section-title">指标记录</h2><div class="mobile-list">${p.metrics.slice().reverse().slice(0,8).map(m=>`<div class="list-item"><div class="row-body"><h3>${e(m.key)} ${e(m.value)} ${e(m.unit)}</h3><p>${e(m.date)} · ${e(m.source)}</p></div>${icon('check',20)}</div>`).join('')}</div>`;
}
const mineConditions=[
 {name:'高血压',icon:'heart',summary:'血压记录与变化'},
 {name:'高血脂',icon:'chart',summary:'血脂四项与报告'},
 {name:'高血糖',icon:'chart',summary:'血糖、糖化血红蛋白'},
 {name:'高尿酸',icon:'chart',summary:'血尿酸与报告'},
 {name:'高同型半胱氨酸血症',icon:'file',summary:'同型半胱氨酸（HCY）报告'},
 {name:'疼痛管理',icon:'heart',summary:'身体感受与记录'},
 {name:'睡眠管理',icon:'clock',summary:'昨晚睡眠与日间感受'},
 {name:'体重管理',icon:'scale',summary:'体重记录与变化'}
];
function healthSettings(){return `${back('mine')}<h1>健康设置</h1><div class="mobile-list mt">${rows([['profile','基本信息','姓名、联系方式与补充资料','user'],['survey','健康关注','选择希望管理的方向','heart'],['records','健康档案','指标、报告与基线','file'],['plan','我的健康管理计划','已确认的本轮管理安排','calendar'],['membership','会员与服务权益','查看已确认的服务','shield'],['service-progress','预约、陪诊与服务进展','预约意向与服务记录','clock'],['settings','家属协助与授权','按自己的习惯使用','settings'],['notices','消息与提醒','偏好设置与跟进消息','bell'],['privacy','资料授权','资料用途与院方共享','shield'],['help','联系健康管理师','找真人协助','chat']])}</div>`;}
function conditionService(p){
 const name=sessionStorage.getItem('demo-condition'),id=conditionIndicatorId(name,route());
 if(['sleep','pain'].includes(id))return simpleManagement(p,id==='sleep'?'睡眠管理':'疼痛管理');
 const label=Object.keys(CONDITION_INDICATORS).find(n=>CONDITION_INDICATORS[n]===id);
 const src=conditionIndicatorHref(name,{route:route(),patient:p.id,mock:new URLSearchParams(location.search).get('mock')||'',embedded:true});
 return `<div class="condition-indicator-page">${back('indicator-records')}<iframe id="condition-indicator-frame" src="${e(src)}" title="${e(label)}指标记录与变化" style="width:100%;height:1100px;border:0;display:block" scrolling="no"></iframe></div>`;
}
function simpleManagement(p,direction){
 const records=p.directionRecords.filter(r=>r.direction===direction).slice(0,10);
 return `${back('indicator-records')}<h1>${e(direction)}</h1><div class="card mt">${btn(direction==='睡眠管理'?'记录昨晚睡眠':'记录身体感受','p-focus-feedback','primary full',`data-direction="${e(direction)}"`)}${navButton('查看我的计划','plan','secondary full')}${navButton('联系健康管理师','help','text-button full')}</div><h2 class="section-title">最近记录</h2>${records.map(r=>`<div class="card mt"><strong>${e(r.date)}</strong>${DIRECTION_FIELDS[direction].filter(f=>r.fields[f.key]!==undefined&&r.fields[f.key]!=='').map(f=>`<p class="small mt">${e(f.label)}：${e(r.fields[f.key])} ${e(f.unit||'')}</p>`).join('')}</div>`).join('')||'<div class="card mt"><p>还没有记录。</p></div>'}`;
}
// Only the active same-origin child can resize its own viewport.
window.addEventListener('message',event=>{
 const frame=document.getElementById('condition-indicator-frame');
 if(!frame||event.source!==frame.contentWindow||event.origin!==location.origin||!['condition-indicator-size','condition-indicator-top'].includes(event.data?.type))return;
 if(event.data.type==='condition-indicator-top'){document.querySelector('#phone-scroll')?.scrollTo({top:0,behavior:'instant'});return;}
 const height=Number(event.data.height);
 if(Number.isFinite(height)&&height>0&&height<100000)frame.style.height=Math.ceil(height)+'px';
});
function privacy(p){return `${back('mine')}<h1>资料用途与授权</h1><div class="card mt"><h3>资料整理与人工核对</h3><p class="small mt">${p.consent?'已确认用途':'尚未确认用途'}。本人上传的资料用于健康记录，已授权的管理师可核对。</p></div><div class="card mt"><h3>院方资料共享</h3><p class="small mt">${p.sharing?'已授权本次资料共享':'当前未授权共享'}。共享范围与用途在前往院方前单独确认。</p>${p.sharing?btn('撤回院方资料授权','p-revoke-sharing','secondary full','style="margin-top:18px"'):navButton('查看共享范围','hospital','secondary full')}</div><div class="card mt"><h3>家属协助</h3><p class="small mt">${p.family.enabled?`${e(p.family.name)} · ${e(p.family.scope)}`:'未启用家属协助'}</p>${navButton('查看或调整家属授权','settings','secondary full')}</div>`;}
function units(p,db){return `${back('mine')}<h1>单位设置</h1><p class="small mb">按原始记录单位展示，避免不同单位混用。当前不提供自动换算。</p><div class="mobile-list">${db.fields.map(f=>`<div class="list-item"><strong class="row-body">${e(f.name)}</strong><span>${e(f.unit)}</span></div>`).join('')}</div>`;}
function reportLibrary(p){
 const type=sessionStorage.getItem('demo-report-filter')||'全部',types=['全部',...new Set(p.reports.map(r=>r.type))];
 const reports=type==='全部'?p.reports:p.reports.filter(r=>r.type===type);
 return `${back('home')}<div class="card-heading"><h1>我的报告</h1>${btn('上传','p-capture','text-button','data-kind="report"')}</div><div class="report-filters" aria-label="报告分类">${types.map(t=>`<button data-act="p-report-filter" data-type="${e(t)}" class="${type===t?'active':''}" aria-pressed="${type===t}">${e(t)}</button>`).join('')}</div><div class="mobile-list mt">${reports.map(r=>`<button class="list-item" data-act="p-report" data-id="${e(r.id)}"><span class="row-icon">${icon('file')}</span><div class="row-body"><h3>${e(r.name)}</h3><p>${e(r.type)} · ${e(r.date)}</p>${badge(r.status,statusTone(r.status))}</div>${icon('chevron',20)}</button>`).join('')||'<div class="card"><p class="small">这一类还没有报告，可以先上传。</p></div>'}</div>${navButton('查看指标变化与档案','records','secondary full','chart')}`;
}
function capturePage(p){
 const tongue=capture.kind==='tongue';
 return `${back('home')}<h1>${tongue?'拍舌头':'上传报告'}</h1>${!p.consent?`<div class="card"><h3>先了解资料用途</h3><p class="small mt">您的图片用于健康资料整理，并提供给已授权的健康管理师核对。共享给院方会另外征求您的同意。</p>${btn('同意用途，继续','p-consent','primary full','style="margin-top:20px"')}${navButton('暂时不上传','home','secondary full','')}</div>`:`<div class="capture-frame">${icon(tongue?'camera':'upload',42)}<p>${tongue?'上传已有第三方舌象报告':'报告平整，字迹清楚'}</p><small>${tongue?'保留原始图片与来源':'支持图片、PDF、多页资料'}</small></div><label class="file-picker">${icon('camera',24)} ${capture.files.length?'重新选择文件':'拍照或选择文件'}<input aria-label="选择采集文件" id="capture-file" type="file" ${tongue?'accept="image/*" capture="environment"':'accept="image/*,.pdf" multiple'}></label>${!tongue?btn('使用示例报告','p-sample-report','secondary full','style="margin-top:12px"'):''}${capture.files.length?`<div class="card mt"><h3>已选择 ${capture.files.length} 份资料</h3>${capture.urls[0]&&capture.files[0].type.startsWith('image/')?`<img class="upload-preview mt" src="${capture.urls[0]}" alt="已选取资料预览">`:''}<p class="small mt">${capture.files.map(f=>e(f.name)).join('<br>')}</p>${btn('填写名称并保存','p-capture-next','primary full','style="margin-top:18px"')}${btn('不清楚，重新选择','p-retry','secondary full','style="margin-top:10px"')}</div>`:''}<div class="note mt">拒绝共享不影响继续记录。保存资料时需要登录。</div>`}`;
}
function reportPage(p){
 const rid=sessionStorage.getItem('demo-report-id'),r=p.reports.find(r=>r.id===rid)||p.reports[0];
 if(!r)return `${back('records')}<h1>报告详情</h1><p>暂未保存报告。</p>`;
 return `${back('records')}<h1>${e(r.name)}</h1><div class="flex wrap mb">${badge(r.status,statusTone(r.status))}<small>${e(r.date)}</small></div><div class="card"><h3>资料摘要</h3><p class="small mt">${r.status==='已核对'?`已由 ${e(r.verifiedBy||p.manager)} 核对`:'AI整理字段待人工核对，不能作为确定结论'}</p><div class="mini-metrics">${r.values.map(v=>`<div class="mini-metric"><span>${e(v.key)}</span><strong>${e(v.value)}</strong> <small>${e(v.unit)}</small></div>`).join('')||'<p class="small">采集资料待人工核对。</p>'}</div><p class="small mt">来源：${e(r.source)}<br>报告类型：${e(r.type)}</p>${btn('请管理师帮我核对','p-report-help','secondary full','style="margin-top:20px"')}</div><h2 class="section-title">对应原件</h2>${reportOriginal(r)}`;
}
function profile(p){return `${back('mine')}<h1>基本资料</h1><div class="note mb">基础资料与每轮指标基线分别保存；不需要一次填完。</div>${form('p-basic',field('姓名','name',p.name,'text',{readonly:true})+field('联系电话','phone',p.phone,'tel')+field('地址（服务需要时补充）','address',p.address)+field('家族健康情况','familyHistory',p.familyHistory,'textarea')+field('过敏与用药限制（本人已有资料）','allergies',p.allergies,'textarea'),'保存资料')}`;}
function baseline(p){return `${back('records')}<h1>开始时的健康情况</h1><p class="small mb">本轮 ${e(p.cycle.id)} · ${e(p.cycle.start)}</p><div class="mobile-list">${p.baseline.length?p.baseline.map(b=>`<div class="card"><div class="flex between"><h3>${e(b.key)}</h3>${badge(b.verified?'已核对':'待核对',b.verified?'':'orange')}</div><h2 class="mt">${e(b.value)} <small>${e(b.unit)}</small></h2><p class="small mt">${e(b.date)} · ${e(b.source)}</p></div>`).join(''):'<div class="card"><h3>还需补充起始资料</h3><p class="small mt">报告经核对后，建立这一轮的健康情况记录。</p></div>'}</div><div class="note mt">用同样的测量条件观察变化；不同设备或来源的资料需注明差异。缺失资料显示待补充。</div>${p.history.length?`<h2 class="section-title">历史周期</h2>${p.history.map(h=>`<div class="card mb"><h3>${e(h.cycle.id)}</h3><p class="small mt">${e(h.cycle.start)} · ${e(h.cycle.state)}<br>起始指标：${h.cycle.baseline.map(b=>`${e(b.key)} ${e(b.value)} ${e(b.unit)}`).join('，')}</p></div>`).join('')}`:''}`;}
function assessment(p){const a=p.assessment,s=stats(p);return `${back('records')}<h1>这一阶段的变化</h1>${trend(p,'体重',true)}<div class="card mt"><div class="card-heading"><h3>执行情况</h3>${badge(`${s.done}/${s.total} 项已完成`)}</div><p class="small">同时查看指标变化和任务执行，不用一个分数代替评估。</p></div>${a?`<div class="card mt"><div class="flex between"><h3>管理师评估</h3>${badge(a.outcome,a.exitEligible?'':'orange')}</div><p class="small mt">${e(a.reason)}</p><p class="small mt">${e(a.author)} · ${e(a.date)}<br>下次复评：${e(p.cycle.review||"待管理师确认")}</p></div>`:'<div class="note mt">阶段评估尚未确认，您可以按约或主动申请复评。</div>'}${p.cycle.state==='待确认出组'?'<div class="note mt">阶段沟通后，由真人健康管理师确认后续安排。</div>':''}${p.cycle.state==='已出组'?`<div class="note mt">本期已结束，历史资料仍可查看。按约复评或有新需要时，可重新申请评估。</div>`:''}<div class="stack mt">${btn('按约申请复评','p-review','secondary','data-reason="按约"')}${btn('有新需要，再次评估','p-review','secondary','data-reason="主动需要"')}${navButton('查看我的计划','plan','secondary')}</div>`;}
function help(p,db){const qs=db.queue.filter(q=>q.patientId===p.id&&q.kind!=='医生交接');return `${back('home')}<h1>找人帮忙</h1><div class="card"><div class="flex"><div class="avatar">陈</div><div><h3>${e(p.manager)}</h3><p class="small">健康管理师</p></div></div><p class="small mt">服务时段 ${e(db.rules.hours)}</p>${form('p-help',field('想请我们帮什么？','reason','','textarea',{placeholder:'例如：报告看不清，想预约回电'}),'提交求助')}</div><h2 class="section-title">我的请求</h2><div class="mobile-list">${qs.slice(0,5).map(q=>`<div class="card"><div class="flex between"><h3>${e(q.kind)}</h3>${badge(q.status,q.status==='已反馈'?'':'orange')}</div><p class="small mt">${e(q.title)}</p><p class="small mt">负责人 ${e(q.owner)} · ${e(q.due)}</p>${q.feedback?`<hr class="separator"><p class="small">${e(q.feedback)}</p>`:''}</div>`).join('')||'<p class="small">还没有请求。</p>'}</div>${navButton('紧急情况，直接求助','emergency','text-button mt','alert')}`;}
function emergency(){return `${back('home')}<h1>紧急求助</h1><div class="card"><span class="row-icon" style="background:#fbefe7;color:#b26941">${icon('alert')}</span><h3 class="mt">紧急情况，请及时寻求线下医疗帮助</h3><p class="small mt">无需等待AI回复、工作人员待办或购买流程。</p><a class="btn danger full mt" href="tel:120">${icon('hospital')}拨打 120</a><p class="small mt">请在需要急救时使用，点击会调用本机拨号功能。</p></div>${navButton('返回首页','home','secondary full')}`;}
function serviceProgress(p){return `<div class="mobile-list">${p.services.map(s=>`<div class="card"><div class="flex between"><h3>${e(s.name)}</h3>${badge(s.status,s.status==='已完成'?'':'orange')}</div><p class="small mt">提供方 ${e(s.provider)}<br>${s.hospital?`${e(s.hospital)} · ${e(s.appointment)}<br>`:''}记录依据 ${e(s.source)}</p><p class="small mt">取消、退款和售后需联系服务提供方；管理师可以协助跟进。</p></div>`).join('')||'<p class="small">暂无服务申请或跳转记录。</p>'}</div>`;}
function accompany(p){return `${back('mine')}<h1>线下陪诊</h1><div class="note mb">按您指定的医院和时间提交。服务方确认后再约定服务、收费及取消规则。</div><div class="card">${form('p-accompany',field('您指定的医院','hospital','','text',{required:true,placeholder:'请输入医院名称'})+field('希望陪诊的时间','appointment',TODAY+'T09:00','datetime-local',{required:true})+field('需要哪些帮助？','reason','','textarea',{placeholder:'例如：院内陪同、协助找到科室'}),'提交陪诊申请')}</div><h2 class="section-title">已申请的服务</h2>${serviceProgress(p)}`;}
function settings(p){const family=p.family;return `${back('mine')}<h1>家属协助与授权</h1><div class="card mt"><h3>家属协助</h3><p class="small mt">明确代录对象和范围，您可以随时撤销。</p>${form('p-family',field('协助家属姓名','name',family.name)+select('授权范围','scope',['报告与记录','仅查看报告'],family.scope)+check('允许这位家属协助','enabled',family.enabled),'保存家属授权')}${family.enabled?btn('查看家属协助界面','p-family-mode','secondary full'):''}${btn('撤销家属授权','p-family-revoke','secondary full','style="margin-top:10px"')}</div>`;}
function followup(p){return `${back('today')}<h1>本周随访问答</h1><div class="note mb">说说这一周的感受，管理师会核对并跟进。</div>${form('p-followup',select('记录任务完成得怎么样？','completion',['基本完成','部分完成','暂时做不到'],'基本完成')+select('这一周睡眠情况？','sleep',['与平时差不多','比平时好一些','有想交流的问题'],'与平时差不多')+field('还有什么想告诉管理师？','reason','','textarea'),'提交给管理师')}<h2 class="section-title">跟进记录</h2>${p.followups.slice(0,4).map(f=>`<div class="card mb"><div class="flex between"><small>${e(f.date)}</small>${badge(f.status,f.status==='已确认'?'':'orange')}</div><p class="small mt">${e(f.text)}</p><p class="small mt">${e(f.author)} ${f.next?`· 下次跟进 ${e(f.next)}`:''}</p></div>`).join('')}`;}
function reminders(p){return `${back('today')}<h1>既有用药提醒</h1><details class="card mb"><summary>补充已有用药安排</summary>${form('p-x-existing-med',field('已有安排的名称','name','','text',{required:true})+field('按已有记录原样填写','detail','','textarea',{required:true})+field('每天的提醒时间（用顿号分隔）','times','08:00、20:00','text',{required:true})+field('频次（按原安排填写）','frequency','按已有安排')+check('确认这是本人已有安排，不是AI新建议','confirmed',false)+check('允许保存提醒设置','enabled',false),'保存已有安排')}</details><div class="note mb">只记录已有安排，不新增或调整。</div>${p.reminders.map(r=>`<div class="card mb"><div class="flex between"><h3>${e(r.name)}</h3>${badge(r.done?'本人已反馈':'待本人反馈',r.done?'':'orange')}</div><p class="small mt">${e(r.detail)}<br>${e(r.frequency)} · ${e(r.time)}</p><div class="stack mt">${btn(r.enabled?'修改提醒设置':'授权并设置提醒','p-reminder-settings','secondary',`data-id="${r.id}"`)}${btn(r.done?'已反馈，不重复记录':'我已按原安排完成','p-reminder-done','primary',`data-id="${r.id}" ${r.done?'disabled':''}`)}</div></div>`).join('')}`;}
function loginThen(callback){const p=currentPatient();if(p.logged){callback();return;}pendingLogin=callback;modal('模拟登录并保存',`${form('p-login',field('联系电话','phone',p.phone,'tel',{required:true})+check('我确认以本人身份保存这些资料','agree',false),'确认保存')}`);}
let pendingLogin=null;
export async function patientAction(act,b){const p=currentPatient(),pid=p.id,actor=patientActor();
 if(sessionStorage.getItem('demo-family-mode')==='1'&&!['p-nav','p-report','p-report-filter','p-trend','p-family-exit','p-hospital-contact'].includes(act))throw Error('家属当前仅查看父母资料，不能修改或代确认');
 if(act==='p-hospital-contact'){showTransferPrompt(null,load(),'doctor');return;}
 if(leaderAction(act,b,{p,loginThen}))return;
 if(p.showcase&&act==='p-metric'){go(['空腹血糖','餐后血糖','糖化血红蛋白'].includes(b.dataset.key)?'condition-service/glucose':'core-baseline');return;}
 if(p.showcase&&act==='p-focus-feedback'&&b.dataset.direction!=='疼痛管理'){go('daily-record');return;}
 if(showcaseAction(act,b))return;
 if(coreAction(act,b,{p,pid,actor,loginThen,render:patientRender}))return;
 if(experienceAction(act,b,{p,pid,actor,loginThen,render:patientRender}))return;
 if(referenceAction(act,b,{p,pid,actor,loginThen}))return;
 if(extraAction(act,b,{p,pid,actor,loginThen}))return;
 switch(act){
  case 'p-focus-feedback':{const direction=b.dataset.direction||patientDirections(p).find(n=>['睡眠管理','疼痛管理'].includes(n))||'睡眠管理';loginThen(()=>modal(direction==='睡眠管理'?'昨晚睡得怎么样？':'今天哪里不舒服？',form('p-focus-feedback',`<input type="hidden" name="direction" value="${e(direction)}"><input type="hidden" name="date" value="${TODAY}">`+directionFields(direction,{},true),'保存给管理师')));break;}
  case 'p-nav':if(b.dataset.route==='capture'){capture={kind:'report',files:[],urls:[]};}go(b.dataset.route);break;
  case 'p-condition':if(!mineConditions.some(c=>c.name===b.dataset.condition))throw Error('未找到服务入口');sessionStorage.setItem('demo-condition',b.dataset.condition);go('condition-service/'+CONDITION_INDICATORS[b.dataset.condition]);break;
  case 'p-member-code':modal('我的会员编号',`<h3>${e('HS'+p.id.replace(/\D/g,'').padStart(6,'0'))}</h3>${navButton('查看基本资料','profile','secondary full')}`);break;
  case 'p-trend':sessionStorage.setItem('demo-trend-key',b.dataset.key);go('record-history');break;
  case 'p-report-filter':sessionStorage.setItem('demo-report-filter',b.dataset.type);patientRender();break;
  case 'p-mall-entry':{const url=usableExternalUrl(load().integrations?.mall?.url);if(!url){toast('当前暂无可用商城入口');break;}modal('前往商城',`<p>订单确认、支付和售后将在商城办理。</p><a class="btn primary full mt" href="${e(url)}" target="_blank" rel="noopener noreferrer">前往商城</a>`);break;}
  case 'p-mall-go':{const url=usableExternalUrl(load().integrations?.mall?.url);if(!url)throw Error('当前暂无可用商城入口');window.open(url,'_blank','noopener,noreferrer');break;}
  case 'p-capture':capture={kind:b.dataset.kind||'report',files:[],urls:[]};go('capture');break;
  case 'p-consent':mutate('consent',{pid,value:true},actor,'已确认资料用途');break;
  case 'p-sample-report':capture.files=[{name:'健康检测报告示例.svg',type:'image/svg+xml',sample:true}];capture.urls=['demo-report.svg'];patientRender();break;
  case 'p-retry':capture={...capture,files:[],urls:[]};patientRender();toast('请重新选择清晰的资料');break;
  case 'p-capture-next':if(!capture.files.length)throw Error('请先选择文件');modal('核对并保存资料',`${form('p-save-report',field('资料名称','name',capture.kind==='tongue'?'舌象采集资料':capture.files[0].sample?'健康检测报告（演示）':capture.files[0].name)+select('资料类别','type',capture.kind==='tongue'?['舌象图片']:['检验报告','影像报告','门诊资料','健康记录'],'检验报告')+field('资料日期','date',TODAY,'date',{required:true})+(capture.kind==='tongue'||!capture.files[0]?.sample?'':field('体重（Mock示例，可修改）','weight',72.5,'number',{required:true})+field('单位','unit','kg')),'保存资料')}`);break;
  case 'p-login':loginThen(()=>toast('已模拟登录'));break;
  case 'p-report':sessionStorage.setItem('demo-report-id',b.dataset.id);go('report');break;
  case 'p-report-help':loginThen(()=>{mutate('help',{pid,title:'请帮助核对报告'},actor,'请求已提交');go('help');});break;
  case 'p-metric':loginThen(()=>{const db=load(),names=relevantMetricNames(p),available=names.length?db.fields.filter(f=>names.includes(f.name)):db.fields.filter(f=>f.name==='体重');modal('记录一个指标',form('p-metric',select('要记录的指标','key',available.map(f=>[f.name,`${f.name}（${f.unit}）`]),b.dataset.key||available[0]?.name)+field('测量数值','value','','number',{required:true})+field('测量日期','date',TODAY,'date',{required:true})+select('测量来源','source',['手工记录','门诊检测资料','设备读数（手动抄录）'],'手工记录')+check('已核对数值、单位和测量日期','checked',false),'确认记录'));});break;
  case 'p-task-done':mutate('task',{pid,taskId:b.dataset.tid,status:'已完成'},actor,'已记录完成');break;
  case 'p-task-unable':modal('告诉我们哪里有困难',form('p-unable',`<input type="hidden" name="taskId" value="${b.dataset.tid}">`+field('原因','reason','','textarea',{required:true,placeholder:'管理师会按您的情况跟进'}),'记录并请人帮忙'));break;
  case 'p-confirm-plan':experienceAction('p-exp-intent',b,{p,loginThen,render:patientRender});break;
  case 'p-confirm-exit':case 'p-exit-yes':go('chat');toast('请告诉管家您的下一步意愿，结束本轮由真人管理师确认');break;
  case 'p-review':loginThen(()=>{mutate('request-review',{pid,reason:b.dataset.reason},actor,'复评申请已提交');go('help');});break;
  case 'p-revoke-sharing':mutate('share',{pid,value:false},actor,'已撤回院方授权');break;
  case 'p-service-detail':case 'p-service-go':{const product=load().products.find(s=>s.id===b.dataset.id);if(requiresHospital(product)){showTransferPrompt(product,load(),'purchase');break;}experienceAction('p-exp-product',b,{p,loginThen,render:patientRender});break;}
  case 'p-family-mode':if(!p.family.enabled)throw Error('请先获得家属授权');sessionStorage.setItem('demo-family-mode','1');patientRender();toast('已进入家属协助');break;
  case 'p-family-exit':sessionStorage.removeItem('demo-family-mode');patientRender();toast('已返回本人账户');break;
  case 'p-family-revoke':mutate('family',{pid,family:{enabled:false}},p.name,'已撤销家属协助');sessionStorage.removeItem('demo-family-mode');break;
  case 'p-reminder-settings':{const r=p.reminders.find(r=>r.id===b.dataset.id);modal('设置既有提醒',`<div class="note">仅记录已确认的既有安排。</div>${form('p-reminder',`<input type="hidden" name="reminderId" value="${r.id}">`+field('时间（多个时间用顿号分隔）','time',r.time,'text',{required:true})+select('提醒频次','frequency',['每天','每周一、三、五','按已有安排'],'每天')+check('允许保存这项提醒设置','enabled',r.enabled),'保存提醒')}`);break;}
  case 'p-reminder-done':mutate('reminder',{pid,reminderId:b.dataset.id,done:true},actor,'已记录您的本人反馈');break;
  case 'p-voice':{const Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Speech){modal('可以改用文字',`<p>当前浏览器未提供语音识别，请在输入框填写，也可联系真人。</p>${btn('继续输入文字','close-modal','primary full','style="margin-top:20px"')}`);break;}if(patientAction.recognition){patientAction.recognition.stop();patientAction.recognition=null;toast('语音已停止');break;}const rec=new Speech();rec.lang='zh-CN';rec.onresult=ev=>{const input=document.querySelector('input[name=question]');if(input)input.value=ev.results[0][0].transcript;toast('请核对文字后点击发送');};rec.onerror=()=>toast('无法识别，请改用文字');rec.onend=()=>patientAction.recognition=null;patientAction.recognition=rec;rec.start();toast('正在听，点同一按钮可停止');break;}
 }
}
export function patientForm(name,v){const p=currentPatient(),pid=p.id,actor=patientActor();
 if(sessionStorage.getItem('demo-family-mode')==='1')throw Error('家属当前仅查看父母资料，不能代填或确认');
 if(showcaseForm(name,v,{p,pid,actor,loginThen}))return;
 if(coreForm(name,v,{p,pid,actor,loginThen}))return;
 if(name==='p-focus-feedback'){const schema=DIRECTION_FIELDS[v.direction]||[];const fields=Object.fromEntries(schema.map(f=>[f.key,v[f.key]||(f.type==='select'?f.options[0]:'')]));mutate('focus-user-feedback',{pid,direction:v.direction,date:v.date,source:'本人日常反馈',fields},actor,'反馈已保存，管理师可核对');closeModal();return;}
 if(referenceForm(name,v,{p,pid,actor,loginThen}))return;
 if(extraForm(name,v,{p,pid,actor,loginThen}))return;
 switch(name){
  case 'p-login':if(!v.agree)throw Error('请确认本人保存资料');if(!/^1\d{10}$/.test(v.phone))throw Error('请输入11位手机号码（可使用演示号码）');mutate('login',{pid,phone:v.phone},p.name,'已模拟登录');closeModal();{const cb=pendingLogin;pendingLogin=null;cb?.();}break;
  case 'p-save-report':{const values=capture.kind==='tongue'||!capture.files[0]?.sample?[]:[{key:'体重',value:Number(v.weight),unit:v.unit||'kg'}];if(values.some(x=>!Number.isFinite(x.value)||x.value<=0))throw Error('请确认有效的示例数值');const report={name:v.name,type:v.type,date:v.date,source:capture.files[0]?.sample?'示例报告，第1页':`用户上传 ${capture.files.length}份资料，第1页`,values,fileName:capture.files.map(f=>f.name).join('、'),sample:!!capture.files[0]?.sample,attachments:capture.files.filter(f=>!f.sample).map((f,i)=>({name:f.name,type:f.type,data:capture.urls[i]}))};loginThen(()=>{const db=mutate('save-report',{pid,report},actor,'资料已保存，待管理师核对');const r=db.patients.find(x=>x.id===pid).reports[0];sessionStorage.setItem('demo-report-id',r.id);closeModal();go('report');});break;}
  case 'p-metric':if(!v.checked)throw Error('请确认数值与测量日期');{const unit=load().fields.find(f=>f.name===v.key)?.unit;mutate('record-metric',{pid,...v,unit},actor,'指标已记录');closeModal();}break;
  case 'p-basic':loginThen(()=>mutate('save-basic',{pid,...v},actor,'基本资料已保存'));break;
  case 'p-unable':mutate('task',{pid,taskId:v.taskId,status:'做不到',reason:v.reason},actor,'困难已记录，管理师可接手');closeModal();break;
  case 'p-help':loginThen(()=>mutate('help',{pid,reason:v.reason},actor,'求助已提交'));break;
  case 'p-followup':loginThen(()=>mutate('followup-user',{pid,text:`任务：${v.completion}；睡眠：${v.sleep}；补充：${v.reason||'无'}`},actor,'已提交，等待管理师核对'));break;
  case 'p-hospital':go('hospital');break;
  case 'p-accompany':loginThen(()=>{mutate('accompany',{pid,...v},actor,'陪诊需求已提交，待服务方确认');go('service-progress');});break;
  case 'p-family':mutate('family',{pid,family:{name:v.name,scope:v.scope,enabled:v.enabled}},p.name,'家属授权已保存');break;
  case 'p-reminder':mutate('reminder',{pid,...v},actor,'提醒设置已保存（模拟）');closeModal();break;
  case 'p-chat':experienceChat(v.question,{p,actor,loginThen});break;
 }
}
export async function patientFile(input){
 const files=[...input.files];
 if(files.some(f=>f.size>1024*1024)||files.reduce((n,f)=>n+f.size,0)>2*1024*1024)throw Error('本地演示单份文件限1MB，每次合计限2MB');
 if(files.length>10)throw Error('每次最多选择10份资料');
 if(files.some(f=>!f.type.startsWith('image/')&&f.type!=='application/pdf'))throw Error('请选择图片或PDF');
 const urls=await Promise.all(files.map(f=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('无法读取文件，请重新选择'));reader.readAsDataURL(f);})));capture={...capture,files,urls};patientRender();
}
