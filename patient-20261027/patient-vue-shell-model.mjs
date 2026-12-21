import {commonArchiveFields,archiveFieldOptions,getClientArchiveValue,setClientArchiveValue} from './pc-archive-fields.mjs?v=20261028c';
import {validCareDate} from './care-model.mjs?v=20261028c';
export const PATIENT_SESSION_KEY='huasuo-patient-session-vue-v1';
export const MOBILE_PROFILE_IDS=['acfld_1594f07940ca','acfld_56dda16ec3a6','acfld_c588af8f4a90'];
export const mobileProfileFields=()=>MOBILE_PROFILE_IDS.map(id=>commonArchiveFields().find(f=>f.id===id)).filter(Boolean);
export const profileValues=p=>Object.fromEntries(mobileProfileFields().map(f=>[f.id,getClientArchiveValue(p||{},f)]));
export function validateMobileProfile(values){
 const [name,gender,phone]=mobileProfileFields(),result={};
 for(const field of [name,gender,phone])result[field.id]=String(values[field.id]??'').trim();
 if(!result[name.id])throw Error('请填写姓名');
 if(!archiveFieldOptions(gender).includes(result[gender.id]))throw Error('请选择性别');
 if(!/^1\d{10}$/.test(result[phone.id]))throw Error('请核对本人电话');
 return result;
}
export function saveMobileProfile(db,p,values,date='2026-10-22'){
 if(!p||!db.patients.some(row=>row.id===p.id))throw Error('请先登录本人账号');
 const checked=validateMobileProfile(values);
 if(db.patients.some(row=>row.id!==p.id&&row.phone===checked[MOBILE_PROFILE_IDS[2]]))throw Error('此本人电话已有账号');
 for(const field of mobileProfileFields())setClientArchiveValue(p,field,checked[field.id]);
 return p;
}
export function registerMobileCustomer(db,values,date='2026-10-22',now=Date.now()){
 const checked=validateMobileProfile(values);
 if(db.patients.some(p=>p.phone===checked[MOBILE_PROFILE_IDS[2]]))throw Error('此本人电话已有账号，请登录');
 const id='mobile-customer-'+now;
 const p={id,name:'',phone:'',gender:'',logged:true,consent:false,infoVerified:false,sharing:false,manager:'待安排',focus:'待确认方向',managementDirections:[],archiveValues:{},archiveHistory:[],reports:[],baseline:[],metrics:[],tasks:[],followups:[],history:[],chat:[],services:[],directionRecords:[],directionBaseline:{},directionFollowups:[],directionAssessments:[],referrals:[],devices:[],diary:[],notifications:[],bookings:[],orders:[],reminders:[],initialAssessments:[],staffPublications:[],mobileArchiveDeliveries:[],assessment:null,referencePersonal:{calibrations:[],periods:[]},family:{enabled:false,name:'未绑定家属',scope:'仅查看报告'},membership:{status:'未开通',name:'',start:'',end:'',rights:[]},cycle:{id:'C-'+id,state:'待建档',start:'',end:'',review:'',version:0,goal:'待健管师制定',frequency:'待制定',domainContent:{}}};
 db.patients.push(p);saveMobileProfile(db,p,checked,date);return p;
}
export function addMobileReport(db,p,{name,date,fileName,content,originalText},today='2026-10-22',now=Date.now()){
 if(!p||!name?.trim()||!validCareDate(date)||date>today||!fileName)throw Error('请填写报告名称、日期并选择报告');
 if(!content?.startsWith('data:'))throw Error('报告尚未读取，请重新选择');
 const record={id:'mobile-report-'+now,name:name.trim(),date,fileName,type:'已有报告',source:'用户上传',sourceType:'user-upload',status:'待核对',values:[],attachments:[{name:fileName,type:content.slice(5,content.indexOf(';')),data:content}],mockText:originalText||'',enteredBy:p.name};
 p.reports??=[];p.reports.unshift(record);db.queue??=[];db.queue.unshift({id:'mobile-report-queue-'+now,patientId:p.id,kind:'资料核对',title:'报告待核对：'+record.name,status:'待接手',owner:p.manager,due:today,created:today});return record;
}
