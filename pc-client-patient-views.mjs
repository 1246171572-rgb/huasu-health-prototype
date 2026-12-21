import {patientCheckinContentCategory} from './patient-checkin-categories.mjs';
import {e,modal,closeModal,field,trend} from './ui.mjs?v=20261028c';
import {businessTable} from './pc-business-list-pages.mjs';
import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {readExperience,PATIENT_CASE_ID} from './service-experience-data.mjs';
import {readCompletion} from './service-completion-data.mjs';
import {NV1_CASES} from './nv1-prototype.mjs';
import {indicatorsForPatient,confirmedAssessmentScore} from './patient-preview-indicators.mjs';
import {temporaryNotifications} from './pc-current-requirements-ui.mjs';
import {readOperationsPrototypeRows} from './pc-prototype-operations.mjs';
const array=value=>Array.isArray(value)?value:[];
const display=value=>value===null||value===undefined||value===''?'—':Array.isArray(value)?value.map(display).join('、'):typeof value==='object'?'—':String(value);
const titles={history:'历史方案与入组周期',reports:'个人健康报告',health:'健康评分与指标趋势',services:'服务记录',messages:'通知记录',preferences:'陪伴偏好与重要日期'};
const preferences=new Map(),mounts=new WeakMap();
export const clientRelatedAction=(p,kind,label=titles[kind])=>`<button type="button" class="btn secondary" data-client-related="${kind}" data-pid="${e(p.id)}">${e(label)}</button>`;
const detail=pairs=>'<table class="pc-detail-table" data-ui-detail><tbody>'+pairs.map(([label,value])=>'<tr><th>'+e(label)+'</th><td>'+e(display(value))+'</td></tr>').join('')+'</tbody></table>';
const safeUrl=value=>/^(?:assets\/[\w./%-]+|https?:\/\/|blob:)/.test(value||'')?value:'';
const controls=(p,kind)=>'<div class="form-actions">'+clientRelatedAction(p,kind,'返回列表')+'<button type="button" class="btn secondary" data-related-close>关闭</button></div>';
function scope(p){const c=NV1_CASES.find(item=>item.patientId===p.id);return {caseId:c?.id,experience:readExperience(),completion:readCompletion(),primary:c?.id===PATIENT_CASE_ID};}
export function clientRelatedRows(p,kind){
 const {caseId,experience:x,completion:c,primary}=scope(p),own=list=>caseId?array(list).filter(row=>row.caseId===caseId):[];
 if(kind==='history')return [...array(p.history).map((row,i)=>({id:row.id||'history-'+i,name:row.plan?.name||row.plan?.title||row.title||'历史个人方案',date:row.cycle?.start||row.date,period:[row.cycle?.start,row.cycle?.end].filter(Boolean).join(' 至 '),status:row.cycle?.state||row.status,content:row.plan?.content||row.content,version:row.plan?.version||row.version})),...(primary?array(x.planHistory).map(row=>({...row,name:row.title})):[])];
 if(kind==='reports')return [...own(x.reports).map(row=>({...row,type:row.type==='weekly'?'周报':row.type==='monthly'?'月报':'阶段报告'})),...own(c.stageReports).map(row=>({...row,type:'阶段报告'}))].map(row=>({...row,name:row.title,date:row.confirmedAt||row.date||row.end,period:[row.start,row.end].filter(Boolean).join(' 至 ')}));
 if(kind==='services')return [...own(c.meals).map(row=>({...row,type:'餐照点评',name:row.name,content:row.text,comment:row.comment})),...own(c.voices).map(row=>({...row,type:'语音陪伴',name:row.title,content:row.transcript})),...own(c.deliveryTasks).map(row=>({...row,type:'报告交付',name:row.title,date:row.deliveredAt||row.due,content:row.note}))];
 if(kind==='messages')return [...(primary?array(x.messages).map(row=>({...row,name:row.title,type:row.category,status:row.read?'已读':'未读',content:row.text})):[]),...array(p.notifications).map(row=>({...row,name:row.title||row.topic,content:row.content||row.text})),...temporaryNotifications.filter(row=>row.patientId===p.id).map(row=>({...row,name:row.topic,type:'临时通知',date:row.deadline}))];
 if(kind==='preferences'){const saved=preferences.get(p.id);return saved?[saved]:own(c.care);}
 return [];
}
export function clientActivityRows(p,context,signins=[]){
 const project=(row,kind)=>({...row,patientId:p.id,sourceRecordId:row.id,pcSourceKind:'activity',occurredAt:row.date+(row.date?.length===10&&row.time?'T'+row.time:''),submittedAt:row.date+(row.date?.length===10&&row.time?'T'+row.time:''),taskId:kind==='signins'?'signin':kind==='redemption'?'redeem':kind==='lottery-records'?'draw':row.taskId,behaviorCategory:{signins:'每日签到',redemption:'积分换购','lottery-records':'积分抽奖'}[kind]||row.kind||'内容互动',contentCategory:patientCheckinContentCategory(row)||({signins:'每日签到',redemption:'积分换购','lottery-records':'积分抽奖'}[kind])||row.contentCategory||'内容互动',name:row.name||row.product||({signins:'每日签到','lottery-records':'健康好礼抽奖'}[kind]),value:row.result||row.delivery||row.status,status:kind==='lottery-records'?'已参与':row.status});
 const operation=['participation','redemption','lottery-records'].flatMap(kind=>readOperationsPrototypeRows(kind,context).filter(row=>row.customerId===p.id&&row.date).map(row=>project(row,kind)));
 return [...signins.filter(row=>row.date).map(row=>project(row,'signins')),...operation];
}
function healthBody(p){
 const score=confirmedAssessmentScore(p);
 const metrics=indicatorsForPatient(p),scores=score?.status==='confirmed'?[score]:[];
 
 const records=metrics.flatMap(metric=>array(metric.records).map(([date,value],i)=>({id:metric.id+':'+i,filters:{indicator:metric.id},cells:[e(metric.label),e(display(date)),e(display(value)),e(display(metric.unit))]})));
 const charts=metrics.filter(metric=>metric.records?.length).map(metric=>'<details class="card"><summary>'+e(metric.label)+'趋势</summary>'+trend({metrics:metric.records.map(([date,value])=>({key:metric.label,date,value,unit:metric.unit,source:'本人指标记录'}))},metric.label)+'</details>').join('');
 return charts+detail([['健康评分',scores[0]?.value??scores[0]?.score],['上次评分',scores[0]?.previousValue],['确认人',scores[0]?.confirmedBy||scores[0]?.author],['确认时间',scores[0]?.confirmedAt||scores[0]?.date]])+businessTable('指标历史',['指标项','采集时间','指标值','单位'],records,'client-related-indicators-'+p.id,'暂无指标历史',[{key:'indicator',label:'指标',options:[['','全部'],...metrics.map(row=>[row.id,row.label])]}],{statusFilter:false});
}
function openList(p,kind){
 if(kind==='health'){modal(titles[kind],healthBody(p)+'<div class="form-actions"><button type="button" class="btn secondary" data-related-close>关闭</button></div>');enhancePcUi(document.querySelector('#modal-root'));return;}
 const rows=clientRelatedRows(p,kind);
 if(kind==='preferences'){
  const row=rows[0]||{},labels=[['likes','喜好'],['avoid','不愿讨论的事项'],['preferredTime','方便联系时段'],['contactMode','联系偏好'],['birthday','生日'],['anniversary','纪念日期'],['anniversaryName','纪念事项']];
  modal(titles[kind],detail(labels.map(([key,label])=>[label,row[key]]))+'<div class="form-actions"><button type="button" class="btn secondary" data-related-edit-preferences data-pid="'+e(p.id)+'">编辑</button><button type="button" class="btn secondary" data-related-close>关闭</button></div>');enhancePcUi(document.querySelector('#modal-root'));return;
 }
 const headers=kind==='history'?['方案名称','确认日期','版本','管理周期','状态','操作']:kind==='reports'?['报告名称','报告类型','报告周期','确认／记录时间','状态','操作']:kind==='messages'?['通知标题','类别','时间','状态','操作']:['事项名称','服务类型','记录时间','负责人','状态','操作'];
 const records=rows.map((row,i)=>{const base=kind==='history'?[row.name,row.date,row.version,row.period,row.status]:kind==='reports'?[row.name,row.type,row.period,row.date,row.status]:kind==='messages'?[row.name,row.type,row.date,row.status]:[row.name,row.type,row.date,row.owner,row.status];return {id:row.id||kind+i,filters:{recordType:row.type||'',recordStatus:row.status||''},cells:[...base.map(value=>e(display(value))),`<button type="button" class="text-button" data-related-detail="${kind}" data-pid="${e(p.id)}" data-index="${i}">详情</button>`]};});
 const filters=[{key:'recordType',label:'类别',options:[['','全部'],...[...new Set(rows.map(row=>row.type).filter(Boolean))].map(value=>[value,value])]}];
 modal(titles[kind],businessTable(titles[kind],headers,records,'client-related-'+kind+'-'+p.id,'暂无记录',kind==='history'?[]:filters,{statusFilter:true})+'<div class="form-actions"><button type="button" class="btn secondary" data-related-close>关闭</button></div>');enhancePcUi(document.querySelector('#modal-root'));
}
function openDetail(p,kind,index){
 const row=clientRelatedRows(p,kind)[index];if(!row)return;
 let pairs=kind==='history'?[['方案名称',row.name],['确认日期',row.date],['方案版本',row.version],['管理周期',row.period],['状态',row.status],['当时的安排',row.content]]:kind==='reports'?[['报告名称',row.name],['报告类型',row.type],['报告周期',row.period],['状态',row.status],['确认人',row.confirmedBy],['确认时间',row.confirmedAt],['报告内容',row.summary],['本期回顾',row.highlights],['健康管家点评',row.comment],['后续约定',row.nextActions],['交付情况',row.delivery],['交付时间',row.deliveredAt],['本人阅读时间',row.readAt],['本人反馈',row.feedback],['下次联系时间',row.nextContact],['各项参与记录',array(row.participation).map(item=>[item.label,item.value,item.note].filter(Boolean).join('：'))],['指标记录',array(row.indicators).map(item=>item.label+'（'+display(item.unit)+'）：'+array(item.records).map(pair=>pair.join(' ')).join('；'))]]:kind==='messages'?[['通知标题',row.name],['通知类别',row.type],['通知时间',row.date],['状态',row.status],['通知内容',row.content]]:[['事项名称',row.name],['服务类型',row.type],['记录时间',row.date],['负责人',row.owner],['状态',row.status],['原内容',row.content],['点评',row.comment],['点评时间',row.updatedAt],['交付时间',row.deliveredAt],['接收对象',row.recipient],['交付渠道',row.channel]];
 let media='';if(kind==='services'&&safeUrl(row.photo))media+='<img style="max-width:100%;max-height:360px" src="'+e(row.photo)+'" alt="餐照">';
 if(safeUrl(row.audio))media+='<audio controls src="'+e(row.audio)+'"></audio>';
 if(kind==='reports'&&safeUrl(row.pdf))media+='<iframe title="报告" style="width:100%;height:60vh;border:0" src="'+e(row.pdf)+'#toolbar=0"></iframe>';
 if(kind==='reports'&&array(row.comparison).length)pairs.push(...row.comparison.map(item=>[item.name,display(item.before)+' → '+display(item.after)]));
 modal(kind==='history'?'历史方案预览':kind==='reports'?'个人报告预览':'记录详情',detail(pairs)+media+controls(p,kind));enhancePcUi(document.querySelector('#modal-root'));
}
export function mountClientRelatedViews(root,context){
 if(mounts.has(root)){mounts.get(root).context=context;return;}const state={context};mounts.set(root,state);
 const handle=event=>{
  const target=event.target.closest('[data-client-related],[data-related-close],[data-related-detail],[data-related-edit-preferences]');if(!target)return;event.preventDefault();
  if(target.hasAttribute('data-related-close')){closeModal();return;}
  const p=state.context.patients.find(row=>row.id===target.dataset.pid);if(!p)return;
  if(target.dataset.clientRelated){openList(p,target.dataset.clientRelated);return;}
  if(target.dataset.relatedDetail){openDetail(p,target.dataset.relatedDetail,Number(target.dataset.index));return;}
  const row=clientRelatedRows(p,'preferences')[0]||{},fields=[['likes','喜好'],['avoid','不愿讨论的事项'],['preferredTime','方便联系时段'],['contactMode','联系偏好'],['birthday','生日'],['anniversary','纪念日期'],['anniversaryName','纪念事项']];
  modal('编辑陪伴偏好',`<form data-related-preferences="${e(p.id)}"><div class="grid2">${fields.map(([key,label])=>field(label,key,row[key]||'',['likes','avoid'].includes(key)?'textarea':'text')).join('')}</div><div class="form-actions"><button type="button" class="btn secondary" data-client-related="preferences" data-pid="${e(p.id)}">取消</button><button type="submit" class="btn primary">保存</button></div></form>`);enhancePcUi(document.querySelector('#modal-root'));
 };
 root.addEventListener('click',handle);
 const dialog=document.querySelector('#modal-root');if(!dialog?.dataset.relatedClientEvents){if(dialog){dialog.dataset.relatedClientEvents='1';dialog.addEventListener('click',handle);dialog.addEventListener('submit',event=>{const form=event.target.closest('[data-related-preferences]');if(!form)return;event.preventDefault();const p=state.context.patients.find(p=>p.id===form.dataset.relatedPreferences);if(!p)return;preferences.set(p.id,{...clientRelatedRows(p,'preferences')[0],...Object.fromEntries(new FormData(form))});openList(p,'preferences');});}}
}
