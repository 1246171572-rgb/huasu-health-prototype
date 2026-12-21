import {agentScheduleAction} from './pc-agent-schedule-prototype.mjs';
import {markBusinessFields} from './pc-business-field-contract.mjs';
import {PC_SYSTEM_CONFIG_FIELDS,systemConfigFields,ensureSystemConfig,saveWearableDeviceConfig,saveServiceAgentConfig} from './pc-system-config-model.mjs?v=20261028c';
import {load,save} from './store.mjs';
import {roleActive} from './workflows.mjs?v=20261028c';
import {e,btn,badge,field,select,form,modal,closeModal,toast} from './ui.mjs?v=20261028c';
export {PC_SYSTEM_CONFIG_FIELDS} from './pc-system-config-model.mjs?v=20261028c';

function access(role){if(role!=='admin'||!roleActive('admin'))throw Error('请先登录管理员账号');}
const meta={devices:{entity:'wearableDevice',collection:'devices',title:'可穿戴设备配置',listTitle:'设备列表',action:'device',form:'a-system-device'},agents:{entity:'serviceAgent',collection:'agents',title:'AI智能体配置',listTitle:'智能体列表',action:'agent',form:'a-system-agent'}};
const action=(label,type,id,cls='text-button')=>btn(label,'pc-system-'+type,cls,'data-id="'+e(id||'')+'"');
function display(value){return value===undefined||value===null||value===''?'—':e(value);}
function table(config,definition){
 const fields=systemConfigFields(definition.entity).filter(field=>!field.technical),rows=config[definition.collection];
 return '<div class="table-wrap"><table class="pc-standard-list" data-ui-list="system-'+definition.collection+'"><thead><tr>'+fields.map(field=>'<th'+(field.key==='status'?' data-ui-status':'')+'>'+e(field.label)+'</th>').join('')+'<th data-ui-operation>操作</th></tr></thead><tbody>'+(rows.length?rows.map(row=>'<tr data-row-key="'+e(row.id)+'">'+fields.map(field=>'<td'+(field.key==='status'?' data-ui-status':'')+'>'+(field.key==='status'?badge(row[field.key],row[field.key]==='已停用'?'gray':''):field.key==='name'?'<strong>'+display(row[field.key])+'</strong>':display(row[field.key]))+'</td>').join('')+'<td data-ui-operation>'+action('编辑',definition.action+'-edit',row.id)+(definition.action==='agent'?' '+agentScheduleAction(row.id):'')+'</td></tr>').join(''):'<tr><td colspan="'+(fields.length+1)+'" class="empty">暂无配置</td></tr>')+'</tbody></table></div>';
}
export function renderPcSystemConfig(route,role,db){
 const page=route.split('?')[0].split('/');if(page[0]!=='system'||!meta[page[1]])return null;
 access(role);const definition=meta[page[1]],config=ensureSystemConfig(db);
 return '<div class="pc-system-config"><div class="pc-title"><h1>'+e(definition.title)+'</h1></div><section class="card pc-list-section"><div class="pc-list-toolbar"><div class="pc-list-title"><h2>'+e(definition.listTitle)+'</h2><span class="pc-list-count">共'+config[definition.collection].length+'项</span></div>'+(page[1]==='devices'?action('新增设备','device-edit','','primary'):'')+'</div>'+table(config,definition)+'</section></div>';
}
function editConfiguration(kind,row){
 const definition=meta[kind];
 const controls=systemConfigFields(definition.entity).map(descriptor=>{
  const value=row?.[descriptor.key]||'';
  if(descriptor.technical)return '<input type="hidden" name="'+e(descriptor.key)+'" value="'+e(value)+'">';
  if(descriptor.type==='select')return select(descriptor.label,descriptor.key,descriptor.options,value||descriptor.options[0]);
  return field(descriptor.label,descriptor.key,value,descriptor.type==='textarea'?'textarea':'text',{required:!!descriptor.required});
 }).join('');
 modal((row?'编辑':'新增')+(kind==='devices'?'设备配置':'智能体配置'),form(definition.form,markBusinessFields(controls,'system.'+definition.entity,systemConfigFields(definition.entity),key=>({actualStore:'context.db.pcSystemConfig.'+definition.collection,sourceKind:'system-config-projection',valuePath:'config.'+definition.collection+'[].'+key})),'保存配置'));
}
export function pcSystemAction(act,b,role){
 if(!act.startsWith('pc-system-'))return false;
 access(role);const db=load(),config=ensureSystemConfig(db),id=b.dataset.id||'';
 if(act==='pc-system-device-edit'){
  const row=id?config.devices.find(row=>row.id===id):null;if(id&&!row)throw Error('未找到设备配置');editConfiguration('devices',row);return true;
 }
 if(act==='pc-system-agent-edit'){
  const row=config.agents.find(row=>row.id===id);if(!row)throw Error('未找到智能体配置');editConfiguration('agents',row);return true;
 }
 throw Error('未找到系统配置操作');
}
export function pcSystemForm(name,values,role){
 if(!name.startsWith('a-system-'))return false;
 access(role);const db=load();
 if(name==='a-system-device')saveWearableDeviceConfig(db,values);
 else if(name==='a-system-agent')saveServiceAgentConfig(db,values);
 else throw Error('未找到系统配置表单');
 save(db);closeModal();toast('配置已保存');return true;
}
