// Presentation only: requirements are supplied by the shared SQLite schema projection.
const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export const isAutomaticArchiveField=field=>field?.requirement?.inputMode==='automatic';
export function renderFieldRequirement(field,{showCondition=true}={}){
 const rule=field?.requirement,status=field?.requirementStatus||rule?.label||'待确认';
 const kind=rule?.kind||'pending',condition=rule?.condition||'';
 return `<div class="pc-field-requirement" data-requirement-kind="${escape(kind)}"${rule?.stage?` data-requirement-stage="${escape(rule.stage)}"`:''}><span class="pc-requirement-status"${condition?` title="${escape(condition)}"`:''}>${escape(status)}</span>${showCondition&&condition?`<small class="pc-requirement-condition">${escape(condition)}</small>`:''}</div>`;
}
