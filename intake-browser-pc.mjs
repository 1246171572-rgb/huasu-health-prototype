import {browserIntake} from './intake-browser-client.mjs';
import {e} from './ui.mjs';
import {browserIntakeMode} from './intake-browser-mode.mjs';
import {browserSupplementVisible} from './intake-browser-contract.mjs';
const type=f=>['date','time'].includes(f.type)?f.type:f.type==='datetime'?'datetime-local':f.type==='number'?'number':'text';
function control(f,answer,name=f.id){
  if(f.type==='select'||f.type==='multiselect')return '<select name="'+e(name)+'" '+(f.type==='multiselect'?'multiple':'')+'><option value="">请选择</option>'+f.options.map(o=>'<option '+((Array.isArray(answer)?answer.includes(o):answer===o)?'selected':'')+'>'+e(o)+'</option>').join('')+'</select>';
  if(f.type==='textarea')return '<textarea name="'+e(name)+'">'+e(answer)+'</textarea>';
  return '<input name="'+e(name)+'" type="'+type(f)+'" value="'+e(answer)+'" '+(f.type==='number'?'step="any"':'')+'>';
}
export function renderBrowserIntakePc(patient){
  if(!browserIntakeMode()||!patient.browserIntake)return '';
  const data=browserIntake.readBaseline(patient.id),status=browserIntake.status(patient.id).form_statuses.disease_baseline;
  const label={draft:'已暂存',completed:'已提交',needs_update:'需补充',not_submitted:'未提交'}[status.status];
  const fieldControl=(field,value,name=field.id)=>data.locked?'<div class="pc-form-content">'+e(Array.isArray(value)?value.join('、'):value??'')+'</div>':control(field,value,name);
  const fields=data.definition.fields.map(f=>{
    const answer=data.answers.find(a=>a.field_id===f.id)?.value??'';
    const parts=f.supplements.map(p=>'<label class="field" data-browser-part data-parent="'+e(f.id)+'" data-part="'+e(p.id)+'" '+(browserSupplementVisible(p,answer)?'':'hidden')+'><span>'+e(p.label)+(p.required?' *':'')+(p.unit?'（'+e(p.unit)+'）':'')+'</span>'+fieldControl(p,data.answers.find(a=>a.field_id===f.id)?.supplements?.find(x=>x.id===p.id)?.value??'',f.id+'::'+p.id)+'</label>').join('');
    return '<label class="field"><span>'+e(f.label)+(f.required?' *':'')+(f.unit?'（'+e(f.unit)+'）':'')+'</span>'+fieldControl(f,answer)+'</label>'+parts;
  }).join('');
  const baseline=data.locked?'<div data-browser-baseline-readonly>'+fields+'</div>':'<form data-browser-baseline data-pid="'+e(patient.id)+'" data-revision="'+data.revision+'" data-version="'+e(data.definition.version)+'">'+fields+'<p role="alert" data-browser-error></p><div class="form-actions"><button class="btn secondary" type="submit" name="operation" value="draft">暂存</button><button class="btn primary" type="submit" name="operation" value="submit">提交</button></div></form>';
  return '<section class="card pc-form-sheet" data-browser-intake-panel><h2>基本信息</h2><table class="pc-detail-table"><tbody>'+[['姓名',patient.name],['性别',patient.gender],['年龄',patient.age],['本人电话',patient.phone]].map(([k,v])=>'<tr><th>'+e(k)+'</th><td>'+e(v)+'</td></tr>').join('')+'</tbody></table><h2>病种基线档案 · '+(data.locked?'已锁定':label)+'</h2>'+baseline+'</section>';
}
const formValue=(form,f,name=f.id)=>f.type==='multiselect'?[...form.elements.namedItem(name).selectedOptions].map(o=>o.value).filter(Boolean):form.elements.namedItem(name).value;
if(typeof document!=='undefined')document.addEventListener('input',event=>{
  const form=event.target.closest('[data-browser-baseline]');if(!form)return;
  const f=browserIntake.readBaseline(form.dataset.pid).definition.fields.find(f=>f.id===event.target.name);if(!f)return;
  for(const node of form.querySelectorAll('[data-browser-part]'))if(node.dataset.parent===f.id)node.hidden=!browserSupplementVisible(f.supplements.find(p=>p.id===node.dataset.part),formValue(form,f));
});
if(typeof document!=='undefined')document.addEventListener('submit',event=>{
  const form=event.target.closest('[data-browser-baseline]');if(!form)return;
  event.preventDefault();event.stopImmediatePropagation();
  try{
    const data=browserIntake.readBaseline(form.dataset.pid);if(data.locked)throw Error('本次入组基线已锁定');
    const args={customerId:form.dataset.pid,revision:Number(form.dataset.revision),version:form.dataset.version,request_id:crypto.randomUUID(),draft:event.submitter?.value==='draft',
      answers:data.definition.fields.map(f=>({field_id:f.id,value:formValue(form,f),unit:f.unit||'',supplements:f.supplements.filter(p=>browserSupplementVisible(p,formValue(form,f))).map(p=>({id:p.id,value:formValue(form,p,f.id+'::'+p.id)}))}))};
    browserIntake.saveBaseline(args);window.dispatchEvent(new Event('demo-change'));
  }catch(error){form.querySelector('[data-browser-error]').textContent=error.message;}
},true);
