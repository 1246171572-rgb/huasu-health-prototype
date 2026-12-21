export const templateCallable=t=>t?.status==='已审核'||(t?.demo===true&&t.status==='Demo可调用');
// Runtime configuration is attached without duplicating it into every client record.
export const customConditions=ctx=>ctx?.conditions||ctx?._conditions||[];
export const configuredFields=ctx=>ctx?.fields||ctx?._fields||[];
const lines=v=>String(v||'').split(/[\n,，]/).map(s=>s.trim()).filter(Boolean);
export function conditionValues(db,v){
 const name=String(v.name||'').trim();if(!name||!v.source?.trim())throw Error('请填写病症名称和配置依据');
 const old=db.conditions.find(d=>d.id===v.id);if(db.conditions.some(d=>d.name===name&&d.id!==v.id)||db.templates.some(t=>t.direction===name&&!old))throw Error('此管理方向已存在');
 if(old&&old.name!==name&&db.patients.some(p=>p.managementDirections.includes(old.name)))throw Error('已有客户使用该名称，请保留名称，调整内容或停用');
 const metricLines=String(v.metricsText||'').split('\n').map(s=>s.trim()).filter(Boolean),fields=[];
 for(const [i,line] of metricLines.entries()){const parts=line.split(/[|｜]/).map(s=>s.trim());if(parts.length!==2||!parts[0]||!parts[1])throw Error('数值指标按“名称 | 单位”逐行填写');const existing=db.fields.find(f=>f.name===parts[0]);if(existing&&existing.unit!==parts[1])throw Error('已存在指标单位不同，请先核对');fields.push({key:'custom_'+i,label:parts[0],type:'number',unit:parts[1]});}
 const observations=lines(v.observations);observations.forEach((label,i)=>fields.push({key:'note_'+i,label,type:'textarea'}));
 if(!fields.length)throw Error('至少配置一个数值指标或观察项目');if(new Set(fields.map(f=>f.label)).size!==fields.length)throw Error('监测项目不能重复');
 if(old&&db.patients.some(p=>p.directionRecords.some(r=>r.direction===old.name))&&JSON.stringify(old.fields)!==JSON.stringify(fields))throw Error('已有专项记录，字段结构须保留；本期可新增另一方向，不覆写历史结构');
 return {name,metrics:fields.filter(f=>f.type==='number').map(f=>f.label),watch:observations,items:fields.map(f=>f.label),fields,questions:lines(v.questions),source:v.source.trim(),enabled:v.enabled!==false};
}
export function templateValues(db,v){
 if(!v.name?.trim()||!v.direction?.trim()||!v.goal?.trim()||!v.frequency?.trim()||!v.source?.trim())throw Error('请填写模板名称、关联病症、目标、随访频次及来源');
 if(db.templates.some(t=>t.name===v.name.trim()&&t.id!==v.id))throw Error('模板名称已存在，请使用不同名称');
 const period=Number(v.period);if(!Number.isInteger(period)||period<1||period>366)throw Error('请填写1至366天的管理周期');
 if(!['待审核','已审核','已撤回',...(db.templates.find(t=>t.id===v.id)?.demo?['Demo可调用']:[])].includes(v.status))throw Error('请选择有效审核状态');
 const knowledgeIds=Array.isArray(v.knowledgeIds)?v.knowledgeIds:lines(v.knowledgeIds);
 if(knowledgeIds.some(id=>!db.knowledge.some(k=>k.id===id&&k.status==='已审核')))throw Error('仅可关联已审核知识条目');
 return {...v,name:v.name.trim(),period,knowledgeIds,version:Math.max(1,Number(db.templates.find(t=>t.id===v.id)?.version||0)+1),monitorItems:lines(v.monitorItems),questions:String(v.questions||'').trim(),interventions:String(v.interventions||'').trim(),assessmentCriteria:String(v.assessmentCriteria||'').trim(),source:v.source.trim()};
}
export function parseTemplateImport(text,filename){
 if(text.length>400000)throw Error('模板文本过大，请控制在400KB内');
 if(/\.json$/i.test(filename)){let v;try{v=JSON.parse(text);}catch{throw Error('JSON格式不正确');}if(!v||Array.isArray(v)||typeof v!=='object')throw Error('需上传一份模板对象');return {name:String(v.name||filename.replace(/\.json$/i,'')),direction:String(v.direction||''),goal:String(v.goal||''),frequency:String(v.frequency||''),period:v.period||28,recordFrequency:String(v.recordFrequency||''),monitorItems:Array.isArray(v.monitorItems)?v.monitorItems.join('\n'):String(v.monitorItems||''),questions:String(v.questions||''),interventions:String(v.interventions||''),assessmentCriteria:String(v.assessmentCriteria||''),source:String(v.source||filename),status:'待审核',knowledgeIds:[],importedFile:{name:filename,text}};}
 if(!/\.(txt|md)$/i.test(filename))throw Error('本期支持JSON结构模板或TXT/MD原文模板；其他格式先转为文本');
 return {name:filename.replace(/\.(txt|md)$/i,''),interventions:text,source:'上传模板原文：'+filename,status:'待审核',knowledgeIds:[],importedFile:{name:filename,text}};
}
