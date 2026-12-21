import {e,modal,closeModal,field,select,toast} from './ui.mjs?v=20261028c';
import {businessTable} from './pc-business-list-pages.mjs';
import {enhancePcUi} from './pc-ui.mjs?v=20261028c';
import {NV1_CASES} from './nv1-prototype.mjs';
import {readExperience,patientAppointmentMatches} from './service-experience-data.mjs';
import {packagesFor} from './plan-service-packages.mjs';
import {ACCOMPANY_HOSPITALS,accompanyPersonnelForHospital,patientAccompanyRights,submitAccompanyAppointment} from './patient-accompany-data.mjs';
import {isMedicalEntitlement} from './pc-entitlements.mjs?v=20261028c';
import {familyReportMembers,familyReportsFor} from './patient-family-report-data.mjs';
import {detectionReportPreview} from './pc-client-detections.mjs';

const rows=v=>Array.isArray(v)?v:[];
const text=v=>e(v===undefined||v===null||v===''?'—':String(v));
const time=v=>String(v||'').replace('T',' ');
const own=(r,p)=>(!r.customerId||r.customerId===p.id)&&(!r.patientId||r.patientId===p.id);
const detail=pairs=>'<table class="pc-detail-table" data-ui-detail><tbody>'+pairs.map(([label,value])=>'<tr><th>'+e(label)+'</th><td>'+text(value)+'</td></tr>').join('')+'</tbody></table>';
const empty=label=>'<p class="pc-life-empty">'+e(label)+'</p>';

function clientFamilyMembers(patient){
 const members=rows(patient.familyMembers).filter(member=>{
  const owner=member.ownerCustomerId??member.owner_customer_id;
  return member.id&&(owner==null||String(owner)===String(patient.sourcePatientId??patient.id));
 });
 if(members.length)return members.map(member=>({...member,name:member.name??member.member_name,
  relation:member.relation??member.relationship_text,memberCustomerId:member.memberCustomerId??member.member_customer_id}));
 return familyReportMembers(patient.id).map(member=>({...member,
  ...(member.id==='self'?{name:patient.name,memberCustomerId:patient.id}:{reports:familyReportsFor(member)})}));
}

export function renderClientFamily(patient,{patients=[patient],allowPcRoute=()=>true}={}){
 const members=clientFamilyMembers(patient).map(member=>{
  const customerId=String(member.memberCustomerId??'');
  const linked=customerId&&patients.find(person=>String(person.id)===customerId||person.sourcePatientId===customerId);
  const profile=linked?'client/'+encodeURIComponent(linked.id)+'/basic-info':'';
  const action=customerId?
   (profile&&allowPcRoute(profile)?'<a class="text-button" href="#'+e(profile)+'">详细信息</a>':
    '<button type="button" class="text-button" disabled>详细信息</button>'):
   '<button type="button" class="text-button" data-family-member="'+e(member.id)+'">详细信息</button>';
  return {id:member.id,cells:[text(member.name),text(member.relation),customerId?'会员':'非会员',action]};
 });
 return businessTable('家庭成员',['成员姓名','与客户关系','会员状态','操作'],members,'client-family-'+patient.id,
  '暂无已关联的家庭成员',[],{customerScoped:true,statusFilter:false,minWidth:560});
}

function openFamilyReports(patient,memberId){
 const member=clientFamilyMembers(patient).find(item=>String(item.id)===memberId);
 if(!member||member.memberCustomerId)return;
 const reports=rows(member.reports).filter(report=>report.id&&report.title);
 const preview=report=>detectionReportPreview({name:report.title,raw:{
  pages:report.image?[report.image]:[],previewUrl:report.previewUrl
 }});
 const showList=()=>{
  const list=reports.length?'<div class="table-wrap"><table class="pc-detail-table" data-ui-detail>'+
   '<thead><tr><th scope="col">报告名称</th><th scope="col">报告日期</th></tr></thead><tbody>'+
   reports.map(report=>'<tr><td><button type="button" class="text-button" data-family-report="'+e(report.id)+'">'+e(report.title)+'</button></td><td>'+text(report.date)+'</td></tr>').join('')+
   '</tbody></table></div>':empty('暂无报告');
  modal((member.name||member.relation||'家庭成员')+'的报告',list+
   '<div class="form-actions"><button type="button" class="btn secondary" data-family-back>返回</button></div>');
  document.querySelector('[data-family-back]').onclick=closeModal;
  for(const button of document.querySelectorAll('[data-family-report]'))button.onclick=()=>{
   const report=reports.find(item=>String(item.id)===button.dataset.familyReport);
   modal(report.title,(preview(report)||empty('暂无可预览的报告'))+
    '<div class="form-actions"><button type="button" class="btn secondary" data-family-back>返回</button></div>');
   document.querySelector('[data-family-back]').onclick=showList;
  };
 };
 showList();
}

export function isAccompanyAppointment(row){
 return row.kind==='accompany'||row.recordType==='陪诊'||/陪诊/.test(row.service||row.productName||row.name||'');
}

export const pcAccompanyBookingButton='<button type="button" class="btn secondary" data-pc-accompany-booking>预约陪诊</button>';
export function openPcAccompanyBooking(patients){
 const current=patients.length===1?patients[0]:null;
 const customers=patients.map(patient=>[patient.id,patient.name]);
 modal('预约陪诊','<form data-accompany-booking-form><div class="grid2">'+
  (current?field('客户姓名','customerName',current.name,'text',{readonly:true}):select('客户','customerId',[['','请选择客户'],...customers],'').replace('<select ','<select required '))+
  select('医院','place',ACCOMPANY_HOSPITALS,ACCOMPANY_HOSPITALS[0])+
  field('日期','date','','date',{required:true})+select('时段','time',['上午','下午'],'上午')+
  '<label class="field"><span>陪诊人员</span><select name="staffId" data-native-select required></select></label>'+
  field('补充说明','note','','textarea')+'</div><div class="form-actions">'+
  '<button type="button" class="btn secondary" data-accompany-cancel>取消</button><button type="submit" class="btn primary">提交预约</button></div></form>');
 const form=document.querySelector('[data-accompany-booking-form]');
 const list=()=>accompanyPersonnelForHospital(form.elements.place.value);
 const updateStaff=()=>{
  const staff=form.elements.staffId,selected=staff.value,{affiliated,independent}=list();
  staff.innerHTML='<option value="">请选择陪诊人员</option>'+[['本院挂靠',affiliated],['自由陪诊人员',independent]]
   .filter(([,people])=>people.length).map(([label,people])=>'<optgroup label="'+e(label)+'">'+
    people.map(person=>'<option value="'+e(person.id)+'">'+e(person.name)+'</option>').join('')+'</optgroup>').join('');
  if([...affiliated,...independent].some(person=>person.id===selected))staff.value=selected;
  form.querySelector('[type="submit"]').disabled=!affiliated.length&&!independent.length;
 };
 form.elements.place.addEventListener('change',updateStaff);
 updateStaff();
 form.querySelector('[data-accompany-cancel]').onclick=closeModal;
 form.onsubmit=event=>{
  event.preventDefault();
  const values=Object.fromEntries(new FormData(form));
  const patient=current||patients.find(item=>item.id===values.customerId);
  const {affiliated,independent}=list();
  const person=[...affiliated,...independent].find(item=>item.id===values.staffId);
  if(!patient||!person){toast('请核对客户和陪诊人员');return;}
  const {place,date,time,note}=values;
  try{
   submitAccompanyAppointment(patient.id,{place,date,time,note,name:patient.name,phone:patient.phone,
    staffId:person.id,owner:person.name,provider:person.provider,useEntitlement:false});
  }catch(error){toast(error.message);return;}
  closeModal();
  window.dispatchEvent(new Event('demo-change'));
  toast('预约已提交');
 };
}

// Read-only projection: booking, attendance and redemption remain distinct events.
export function clientOfflineRows(p,{appointments=[],usages=[],experience=readExperience(),packages=packagesFor(p.id),accompany=patientAccompanyRights(p.id),includeOverrides=true,includePatientSubmissions=true}={}){
 const c=NV1_CASES.find(c=>c.patientId===p.id),result=[],keys=new Set();
 const push=(kind,r,source,values={})=>{
  if(!own(r,p)||kind!=='到医院'&&isMedicalEntitlement({...r,name:r.name||r.service||r.productName,grade:r.grade||r.serviceLevel}))return;
  const key=source+':'+kind+':'+String(r.id||result.length);if(keys.has(key))return;keys.add(key);
  result.push({id:key,kind,source,raw:r,name:r.service||r.productName||r.name||r.title||'—',planned:time(r.plannedStart||r.appointmentAt||r.date),actual:time(r.arrivedAt||r.actualStart||r.redeemedAt),location:r.location||r.place||r.provider||r.institution||'—',owner:r.staff||r.owner||r.author||'—',status:r.status||'—',...values});
 };
 const bookings=rows(experience.appointments).filter(r=>patientAppointmentMatches(r,p.id,c?.id)&&!appointments.some(a=>[a.id,a.sourceBookingId,a.sourceAppointmentId].includes(r.id)));
 const addBooking=r=>push('预约',r,'患者端预约',{planned:[r.date,r.time].filter(Boolean).join(' ')});
 const sort=items=>items.sort((a,b)=>(b.actual||b.planned).localeCompare(a.actual||a.planned));
 if(includeOverrides)try{
  const saved=JSON.parse(globalThis.localStorage?.getItem('pc-prototype-clients-20261107')||'{}'),key=p.id+'::offline';
  if(Object.hasOwn(saved,key)){
   const maintained=rows(saved[key]).filter(r=>own(r,p)).map(r=>({id:r.id,kind:r.recordType||'预约',name:r.service||'—',planned:time(r.plannedStart),actual:time(r.actualStart),location:r.location||'—',owner:r.staff||'—',status:r.status||'—',source:r.source||'人工维护',raw:r}));
   if(includePatientSubmissions)for(const r of bookings.filter(r=>r.submittedAt&&!maintained.some(item=>item.id==='患者端预约:预约:'+r.id)))addBooking(r);
   return sort([...maintained,...result]);
  }
 }catch{}
 for(const r of rows(appointments))push(isAccompanyAppointment(r)?'陪诊':'预约',r,'客户预约');
 for(const r of bookings.filter(r=>includePatientSubmissions||!r.submittedAt))addBooking(r);
 for(const r of rows(usages).filter(r=>!(/企业微信|电话|视频|线上/.test(r.location||r.place||''))))push('到店核销',r,'权益使用',{planned:time(r.plannedStart),actual:time(r.redeemedAt||r.actualStart||r.date),status:r.redeemedAt?'已核销':r.status||'使用已记录'});
 for(const pack of rows(packages).filter(pack=>pack.customerId===p.id&&pack.grade!=='医疗级'))for(const item of rows(pack.items))for(const r of rows(item.records).filter(r=>r.customerId===p.id&&!/企业微信|电话|视频|线上/.test(r.place||'')))push('到店核销',r,'服务包权益',{name:item.name,planned:[r.plannedDate,r.plannedStart].filter(Boolean).join(' '),actual:r.redeemedAt||[r.date,r.start].filter(Boolean).join(' '),status:r.redeemedAt?'已核销':r.status||'—'});
 for(const r of rows(p.accompanyRecords))push('陪诊',r,'非医疗陪诊');
 for(const r of rows(accompany?.records).filter(r=>!rows(p.accompanyRecords).some(a=>a.id===r.id)))push('陪诊',r,'患者端陪诊权益',{name:accompany.name,planned:'',actual:[r.date,r.start].filter(Boolean).join(' ')});
 for(const r of rows(p.referrals))push('到医院',r,'外部就医衔接',{name:r.name||'外部就医衔接',planned:time(r.appointmentAt||r.appointment),actual:time(r.visitedAt||r.arrivedAt)});
 return sort(result);
}
export function renderClientOffline(p,data){
 const records=clientOfflineRows(p,data),types=['预约','到店核销','陪诊','到医院'];
 return businessTable('预约核销',['记录类型','服务／事项','计划／预约时间','实际到达／服务时间','地点／机构','负责人员','状态','操作'],records.map(r=>({id:r.id,patientId:p.id,filters:{offlineType:r.kind},cells:[text(r.kind),text(r.name),text(r.planned),text(r.actual),text(r.location),text(r.owner),text(r.status),'<button type="button" class="text-button" data-offline-view="'+e(r.id)+'">详情</button> '+(data.recordActions?.(r)||'')]})),'client-offline-'+p.id,'暂无线下服务记录',[{key:'offlineType',label:'记录类型',options:[['','全部'],...types.map(t=>[t,t])]}],{customerScoped:true,statusFilter:true,actions:pcAccompanyBookingButton+(data.addAction||''),beforeTable:'<p class="pc-life-note">预约、到店核销、非医疗陪诊及外部到院记录统一查看；查看记录不扣次。</p>'});
}
let lastAppointmentRoute='';
export function mountClientLife(root,route,context,getData){
 const openFromReminder=route!==lastAppointmentRoute;lastAppointmentRoute=route;
 const match=String(route).match(/^client\/([^/]+)\/(?:framework\/(?:family|offline)|appointments)(?:\?|$)/);if(!match)return;
 const p=context.patients.find(p=>p.id===decodeURIComponent(match[1]));if(!p)return;
 const body=root.querySelector('.pc-client-workspace-body');if(!body)return;
 const pinned=root.querySelector('[data-client-pinned]');
 body.style.setProperty('--pc-life-scroll-offset',((pinned?.getBoundingClientRect().height||0)+80)+'px');
 const openRecord=row=>{
  if(!row)return;
  const r=row.raw;
  const accompany=row.kind==='陪诊'||isAccompanyAppointment(r);
  const appointment=row.kind==='预约';
  const bookingFields=accompany&&appointment?[
   ['服务对象',r.name],['联系电话',r.phone],['需要的帮助',rows(r.needs).join('、')],
   ['使用1次已有陪诊权益',r.useEntitlement===true?'是':r.useEntitlement===false?'否':'']
  ]:[];
  const fields=[['记录类型',row.kind],['服务／事项',row.name],[accompany?'预约时间':'计划／预约时间',row.planned],
   ['实际到达／服务时间',row.actual],['到店时间',time(r.arrivedAt)],[appointment?'离店时间':'离店／结束时间',time(r.leftAt||r.actualEnd||r.end)],
   [accompany&&appointment?'医院':'地点／机构',row.location],[accompany?'陪诊人员':appointment?'服务人员':'负责人员',row.owner],...bookingFields,
   ['状态',row.status],['核销时间',row.kind==='到医院'?'由院方管理':time(r.redeemedAt)],['核销人员',row.kind==='到医院'?'由院方管理':r.redeemedBy],
   ['本次使用次数',r.quantity],['记录时间',time(r.submittedAt||r.createdAt||r.date)],['记录来源',r.source||row.source],
   [appointment?'预约说明':'备注／反馈',r.note||r.remark||r.content||r.reason||r.result]];
  modal(row.kind+'记录详情',detail(fields)+(row.kind==='到医院'?'<p class="pc-life-note">此处仅记录外部就医衔接，诊疗及院方核销由医疗机构处理。</p>':'')+'<div class="form-actions"><button type="button" class="btn secondary" data-life-close>关闭</button></div>');
  document.querySelector('[data-life-close]')?.addEventListener('click',closeModal);enhancePcUi(document.querySelector('#modal-root'));
 };
 body.addEventListener('click',event=>{
  const member=event.target.closest('[data-family-member]');if(member){openFamilyReports(p,member.dataset.familyMember);return;}
  if(event.target.closest('[data-pc-accompany-booking]')){openPcAccompanyBooking([p]);return;}
  const button=event.target.closest('[data-offline-view]');if(!button)return;
  openRecord(clientOfflineRows(p,getData(p)).find(row=>row.id===button.dataset.offlineView));
 });
 const target=new URLSearchParams(route.split('?')[1]||'').get('record');
 if(openFromReminder&&target&&route.split('?')[0].endsWith('/offline'))openRecord(clientOfflineRows(p,getData(p)).find(row=>row.kind==='预约'&&row.raw.id===target));
}
