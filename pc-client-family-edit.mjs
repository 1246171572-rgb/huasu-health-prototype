import {e,field,modal,closeModal,toast} from './ui.mjs?v=20261028c';
import {readCompletion,saveCompletion} from './service-completion-data.mjs';
import {readExperience,saveExperience,PATIENT_CASE_ID} from './service-experience-data.mjs';
import {NV1_CASES} from './nv1-prototype.mjs';

const rows=v=>Array.isArray(v)?v:[];
const specs={
 members:{title:'家庭成员',list:true,fields:[['name','成员称呼'],['relation','家庭关系'],['role','家庭角色'],['scope','可见范围']]},
 brief:{title:'家庭联合简报',fields:[['period','简报周期'],['title','简报标题'],['text','公共摘要','textarea'],['participations','共同参与次数','number'],['activities','家庭活动数量','number']]},
 arrangements:{title:'共同安排',list:true,fields:[['title','共同事项'],['time','安排时间'],['content','安排内容','textarea']]},
 relay:{title:'鼓励接龙',list:true,fields:[['name','成员称呼'],['text','接龙内容','textarea'],['date','日期','date']]},
 album:{title:'温暖相册',list:true,property:'photos',fields:[['title','照片标题'],['date','日期','date'],['url','照片文件地址']]},
 referral:{title:'家属体验券',fields:[['coupon','体验券名称'],['benefit','体验内容'],['validUntil','有效期至','date'],['status','权益状态'],['followup','跟进记录','textarea'],['next','下次跟进','date']]},
 invitations:{title:'家庭邀请',list:true,property:'members',fields:[['name','家人称呼'],['relation','家庭关系'],['invitationCode','邀请编号']]},
 sharing:{title:'分享范围',fields:[['recipient','接收对象'],['scope','选择范围（用顿号分隔）','textarea']]}
};
function context(p,key){
 const state=readCompletion(),c=NV1_CASES.find(c=>c.patientId===p.id),caseId=c?.id||'pc-family:'+p.id;
 const family=state.families.find(f=>f.customerId===p.id||f.caseId===caseId)||{id:'family-'+p.id,caseId,customerId:p.id,name:(p.name||'客户')+'的家庭',members:[],arrangements:[],relay:[],photos:[]};
 const referral=state.referrals.find(r=>r.caseId===caseId||r.customerId===p.id)||{id:'referral-'+p.id,caseId,customerId:p.id,invites:[]};
 const exp=key==='sharing'&&caseId===PATIENT_CASE_ID?readExperience():null;
 const value=key==='sharing'?(exp?.family||family.sharing||p.family||{}):key==='referral'?referral:family[specs[key].property||key];
 return {state,family,referral,caseId,exp,value};
}
function update(p,key,change){
 const ctx=context(p,key),spec=specs[key];
 const value=change(spec.list?rows(ctx.value):ctx.value||{});
 if(key==='sharing'){
  if(ctx.exp){ctx.exp.family={...ctx.exp.family,...value,enabled:ctx.exp.family.enabled};saveExperience(ctx.exp);}
  else{ctx.family.sharing={...ctx.value,...value,enabled:ctx.value?.enabled};if(!ctx.state.families.includes(ctx.family))ctx.state.families.push(ctx.family);saveCompletion(ctx.state);}
 }else if(key==='referral'){
  ctx.state.referrals=ctx.state.referrals.filter(r=>r!==ctx.referral);if(value)ctx.state.referrals.push({...ctx.referral,...value});saveCompletion(ctx.state);
 }else{
  ctx.family[spec.property||key]=value;if(!ctx.state.families.includes(ctx.family))ctx.state.families.push(ctx.family);saveCompletion(ctx.state);
 }
 window.dispatchEvent(new Event('demo-change'));
}
function editor(p,key,index=''){
 const spec=specs[key],ctx=context(p,key),record=spec.list?rows(ctx.value)[Number(index)]||{}:ctx.value||{};
 const body=spec.fields.map(([name,label,type])=>field(label,name,Array.isArray(record[name])?record[name].join('、'):record[name]??'',type||'text',{required:name===spec.fields[0][0]})).join('');
 const protectedFields=['members','invitations'].includes(key)?'<p class="pc-life-note">参与状态：'+e(record.consent||'待本人确认')+'（由本人确认）</p>':key==='sharing'?'<p class="pc-life-note">分享开关：'+(record.enabled?'已开启':'未开启')+'（由本人控制）</p>':key==='album'?'<p class="pc-life-note">分享授权：'+(record.consent?'已确认':'待本人确认')+'</p>':'';
 modal((index===''&&spec.list?'新增':'编辑')+spec.title,'<form data-family-edit><div class="grid2">'+body+'</div>'+protectedFields+(key==='album'?'<label class="field"><span>上传照片</span><input type="file" name="photo" accept="image/png,image/jpeg,image/webp"></label>':'')+'<div class="form-actions"><button type="button" class="btn secondary" data-family-editor-cancel>取消</button><button class="btn primary" type="submit">保存</button></div></form>');
 document.querySelector('[data-family-editor-cancel]').onclick=()=>openFamilyMaintenance(p,key);
 document.querySelector('[data-family-edit]').onsubmit=async event=>{
  event.preventDefault();const form=event.currentTarget,data=Object.fromEntries(new FormData(form));delete data.photo;
  for(const [name,,type] of spec.fields)if(type==='number'&&data[name]!=='')data[name]=Number(data[name]);
  if(key==='sharing')data.scope=String(data.scope||'').split(/[、,，\n]/).map(v=>v.trim()).filter(Boolean);
  const file=form.querySelector('[name=photo]')?.files[0];if(file){try{data.url=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(file);});}catch{toast('照片读取失败，请重试');return;}}
  try{update(p,key,value=>{
   if(!spec.list)return {...value,...data};
   const list=[...value],old=index!==''?list[Number(index)]:null;
   const saved={...(old||{}),...data,id:old?.id||'family-'+Date.now().toString(36)};
   if(['members','invitations'].includes(key))saved.consent=old?.consent||'待本人确认';
   if(key==='album'){saved.consent=old?.consent===true;saved.visibility=old?.visibility||'家庭成员';}
   if(index==='')list.push(saved);else list[Number(index)]=saved;return list;
  });}catch{toast('未保存，请保留当前输入并重试');return;}
  openFamilyMaintenance(p,key);toast('已保存');
 };
}
export function openFamilyMaintenance(p,key){
 const spec=specs[key];if(!spec)return;
 const ctx=context(p,key),list=spec.list?rows(ctx.value):ctx.value?[ctx.value]:[];
 modal('维护'+spec.title,'<div data-family-maintenance><div class="inline-actions mb"><button type="button" class="btn primary" data-family-new>'+(spec.list?'新增':'编辑')+'</button></div><div class="table-wrap"><table class="pc-standard-list" data-ui-list="family-maintenance-'+e(key)+'"><thead><tr><th>内容</th><th data-ui-operation>操作</th></tr></thead><tbody>'+list.map((r,i)=>'<tr data-row-key="'+e(r.id||i)+'"><td>'+e(spec.fields.map(([name])=>Array.isArray(r[name])?r[name].join('、'):r[name]??'').filter(v=>v!=='').slice(0,3).join(' · ')||'未填写')+'</td><td data-ui-operation><button type="button" class="text-button" data-family-record-edit="'+i+'">编辑</button><button type="button" class="text-button" data-family-record-delete="'+i+'">删除</button></td></tr>').join('')+'</tbody></table></div></div>');
 const host=document.querySelector('[data-family-maintenance]');host.querySelector('[data-family-new]').onclick=()=>editor(p,key);
 host.addEventListener('click',event=>{
  const edit=event.target.closest('[data-family-record-edit]');if(edit){editor(p,key,spec.list?edit.dataset.familyRecordEdit:'0');return;}
  const del=event.target.closest('[data-family-record-delete]');if(!del)return;
  const index=Number(del.dataset.familyRecordDelete);
  modal('删除'+spec.title,'<p>确认删除这条记录？</p><div class="form-actions"><button type="button" class="btn secondary" data-family-delete-cancel>取消</button><button type="button" class="btn primary" data-family-delete-confirm>删除</button></div>');
  document.querySelector('[data-family-delete-cancel]').onclick=()=>openFamilyMaintenance(p,key);
  document.querySelector('[data-family-delete-confirm]').onclick=()=>{try{update(p,key,value=>spec.list?value.filter((_,i)=>i!==index):key==='sharing'?{...value,recipient:'',scope:[]}:null);openFamilyMaintenance(p,key);toast('已删除');}catch{toast('删除失败，请重试');}};
 });
}
