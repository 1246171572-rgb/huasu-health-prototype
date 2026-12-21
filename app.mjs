import {initializePackagedBrowserDefaults} from './packaged-browser-defaults.mjs';
await initializePackagedBrowserDefaults();
import {presentProduct} from './product-presentation.mjs';
import {archiveInput,archiveChange} from './pc-archive-config.mjs?v=20261110-form-followup-items';
import {pcClientArchiveInput} from './pc-client-archive.mjs?v=20261106-client-clean1';
import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {uricConditionalFields} from './pc-uric-ui.mjs?v=20261028c';
import {templateCallable} from './configuration-model.mjs?v=20261028c';
import {diseaseFilter} from './disease-pages.mjs?v=20261028c';
import {readTemplateFile} from './template-ui.mjs?v=20261028c';
import {load,save,reset,TODAY,STORE_KEY} from './store.mjs';
import {e,icon,logo,badge,btn,link,modal,closeModal,toast,formValues} from './ui.mjs?v=20261028c';
import {pcRender,pcAction,pcForm,pcFilter,pcRole,handlePcClientAction,handlePcClientForm} from './pc.mjs?v=20261110-shop-display2';
import {isPcCoreRoute,refreshPcIntake} from './pc-core-api.mjs';
import {workflowAction,workflowForm} from './workflows.mjs?v=20261028c';
const app=document.body.dataset.app;
const {patientRender,patientAction,patientForm,patientFile,capture}=app==='pc'?{}:await import('./patient.mjs?v=20261028c');
const {professionalRender,professionalAction,professionalForm,staffRole}=app==='pc'?{}:await import('./professional.mjs?v=20261028c');
let features=[];
const role=()=>app==='pc'?pcRole():staffRole();
let rendering=false;
function render(){if(rendering)return;rendering=true;try{if(app==='patient')patientRender();else if(app==='professional')professionalRender();else if(app==='pc')pcRender();else if(app==='partner')partnerRender();else portalRender();presentProduct(document.querySelector('#app'));if(app==='pc')enhancePcUi(document.querySelector('#app'));}finally{rendering=false;}}
function featureHref(f){
 const mapping={'M-001':'chat','M-002':'capture','M-003':'capture','M-004':'mine','M-005':'baseline','M-006':'today','M-007':'records','M-008':'plan','M-009':'today','M-010':'reminders','M-011':'followup','M-012':'assessment','M-013':'assessment','M-014':'help','M-015':'hospital','M-016':'emergency','M-017':'services','M-018':'accompany','M-019':'settings','M-020':'settings'};
 if(f.terminal==='patient')return `patient.html${f.id==='M-002'?'?capture=tongue':''}#${mapping[f.id]}`;
 if(f.terminal==='professional')return `professional.html?role=${Number(f.id.slice(2))>=27?'doctor':'manager'}#${Number(f.id.slice(2))>=27?'work':'clients'}`;
 const id=Number(f.id.slice(3));return id>=10?`workbench.html?role=admin#${id===10?'accounts':id===13?'products':id===12?'config/knowledge':'config'}`:`workbench.html?role=${id>=8?'doctor':'manager'}#${id===1||id===8?'work':id===2||id===3||id===9?'clients':'plan'}`;
}
function portalRender(){
 const ends=[['患者移动端','patient.html#home'],['健管师移动端','professional.html#work'],['PC 工作台','workbench.html#work']];
 document.querySelector('#app').innerHTML=`<div class="portal"><a class="logo" href="index.html">${logo()}</a><div class="portal-links">${ends.map(([t,u])=>`<a class="portal-link" href="${u}">${t}<span aria-hidden="true">→</span></a>`).join('')}</div></div>`;
}
function partnerRender(){const q=new URLSearchParams(location.search),hospital=q.get('type')==='hospital';document.querySelector('#app').innerHTML=`<div class="partner-shell"><a class="logo" href="index.html">${logo()}</a>${badge('外部入口模拟','orange')}<h1>${hospital?'合作互联网医院':'华溯健康商城'}</h1><p>这是外部服务跳转的占位页，展示离开健康管理平台后的承接方向。</p><section class="card"><h3>${hospital?'由院方承接':'由华溯健康承接'}</h3><p class="mt">${hospital?'院方核验服务范围和线上适用性，真人医生接诊；诊疗、处方、收费与支付在院方完成。':'商品、服务选择、下单、支付和售后，由华溯健康平台完成。'}</p><div class="note">当前仅演示入口；没有真实账号、订单、支付或医疗服务。跳转记录不会自动变成成交记录。</div>${hospital?'<p class="small">共享授权在用户端单独确认，可撤回。</p>':`<p class="small">选择的服务：${e(q.get('service')||'可选服务')}</p>`}${link('返回用户端',`patient.html#${hospital?'hospital':'services'}`,'btn primary full mt')}${link('返回演示入口','index.html','btn secondary full mt')}</section></div>`;}
document.addEventListener('click',async ev=>{const b=ev.target.closest('[data-act]');if(!b)return;const act=b.dataset.act;ev.preventDefault();try{
 if(act==='close-modal'){closeModal();return;}
 if(act==='portal-scenario'){modal('切换演示场景',`<p>会重置当前本地演示档案、任务与配置。确认后进入“${{new:'首次使用',active:'管理中',exit:'出组后复评'}[b.dataset.scenario]}”场景。</p>${btn('确认切换','portal-confirm-reset','primary full',`data-scenario="${b.dataset.scenario}" style="margin-top:20px"`)}`);return;}
 if(act==='portal-reset'){modal('恢复初始数据',`<p>会清除当前演示的修改，恢复四位虚构客户和预置配置。</p>${btn('确认恢复','portal-confirm-reset','primary full','data-scenario="active" style="margin-top:20px"')}`);return;}
 if(act==='portal-confirm-reset'){reset(b.dataset.scenario);closeModal();toast('演示数据已重置');return;}
 if(act.startsWith('p-'))await patientAction(act,b);
 else if(act.startsWith('m-'))professionalAction(act,b);
 else if(act.startsWith('pc-')||act.startsWith('a-'))pcAction(act,b);
 else if(act.startsWith('w-')){if(app==='pc'){if(!handlePcClientAction(act,b))throw Error('请从健管档案配置对应表单操作');return;}workflowAction(act,b,{role:role(),app});}
 }catch(err){toast(err.message||'操作未完成');}});
document.addEventListener('submit',ev=>{const f=ev.target.closest('[data-form]');if(!f)return;ev.preventDefault();try{const name=f.dataset.form,v=formValues(f);if(name.startsWith('p-'))patientForm(name,v);else if(name.startsWith('m-')&&app==='professional')professionalForm(name,v);else if(name.startsWith('w-')){if(app==='pc'){if(!handlePcClientForm(name,v))throw Error('此旧版表单已停用，请使用健管档案配置对应表单');return;}workflowForm(name,v,{role:role(),app});}else if(name.startsWith('a-'))pcForm(name,v,f);}catch(err){toast(err.message||'请检查输入');}});
document.addEventListener('change',async ev=>{try{
 if(app==='pc')archiveChange(ev);
 if(app==='pc'&&ev.target.tagName==='SELECT'&&ev.target.closest('[data-form=w-pc-followup-search]'))ev.target.closest('form').requestSubmit();
 if(app==='pc'&&ev.target.id==='work-filter')pcFilter();
 if(app==='pc'&&ev.target.id==='pc-plan-kind-filter'){const q=new URLSearchParams();if(ev.target.dataset.status)q.set('status',ev.target.dataset.status);if(ev.target.value)q.set('management',ev.target.value);location.hash='care/plan'+(q.size?'?'+q:'');}
 if(app==='pc'&&ev.target.name==='joint'&&ev.target.closest('[data-form=w-uric-followup]'))uricConditionalFields(ev.target.closest('form'));
 if(ev.target.id==='template-file'){if(app==='pc')throw Error('此旧版模板导入已停用，请使用健管档案配置');if(role()!=='admin')throw Error('仅管理员可上传模板');await readTemplateFile(ev.target);}
 if(ev.target.id==='capture-file')await patientFile(ev.target);
 if(ev.target.id==='client-filter')pcFilter();
 if(app!=='pc'&&ev.target.name==='care-template'){const f=ev.target.closest('form');workflowAction('w-care-plan',{dataset:{pid:f.elements.pid.value,direction:f.elements.direction.value,templateid:ev.target.value}},{role:role(),app});}
 if(app!=='pc'&&ev.target.name==='pc-report-direction'&&ev.target.closest('[data-form=w-pc-report]'))workflowAction('w-pc-report-add',{dataset:{pid:ev.target.closest('form').elements.pid.value,direction:ev.target.value}},{role:role(),app});
 if(app!=='pc'&&ev.target.name==='focus-direction'&&ev.target.closest('[data-form=w-focus-record]'))workflowAction('w-focus-record',{dataset:{pid:ev.target.closest('form').elements.pid.value,direction:ev.target.value}},{role:role(),app});
 if(ev.target.id==='plan-client'){sessionStorage.setItem('demo-pc-client',ev.target.value);pcRender();}
 if(ev.target.name==='metric-trend'){sessionStorage.setItem('demo-trend-key',ev.target.value);patientRender();}
 if(app!=='pc'&&ev.target.name==='template'&&ev.target.closest('[data-form=w-plan]')){const t=load().templates.find(t=>t.name===ev.target.value&&templateCallable(t)),f=ev.target.closest('form');if(t){f.elements.goal.value=t.goal;f.elements.frequency.value=t.frequency;const end=new Date(TODAY+'T12:00:00');end.setDate(end.getDate()+Number(t.period));f.elements.end.value=f.elements.review.value=end.toISOString().slice(0,10);}}
 }catch(err){toast(err.message||'无法读取文件');}});
document.addEventListener('input',ev=>{if(app==='pc'){archiveInput(ev);pcClientArchiveInput(ev);}if(ev.target.id==='disease-client-search')diseaseFilter();if(ev.target.id==='client-search'||ev.target.id==='work-search')pcFilter();});
document.addEventListener('toggle',ev=>{if(ev.target.matches?.('[data-archive-navigation]'))sessionStorage.setItem('huasuo-archive-menu-open',String(ev.target.open));},true);
window.addEventListener('hashchange',()=>{if(app==='pc'&&isPcCoreRoute(location.hash))void refreshPcIntake(sessionStorage.getItem('demo-account-pc'));render();document.querySelector('.phone-main')?.scrollTo(0,0);if(app==='pc')window.scrollTo(0,0);});
window.addEventListener('storage',ev=>{if(ev.key===STORE_KEY)render();});
window.addEventListener('demo-change',render);
if(!localStorage.getItem(STORE_KEY))save(load());
if(app==='pc')void refreshPcIntake(sessionStorage.getItem('demo-account-pc'));
if(app==='patient'&&new URLSearchParams(location.search).get('capture')==='tongue')capture.kind='tongue';
render();

