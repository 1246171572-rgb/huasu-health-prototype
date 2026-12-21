import baselineDefinition from './baseline-form-definition.mjs';

const riskFields=new Set(['风险等级','已有高血压外部风险等级','已有ASCVD风险档位','已有血脂异常风险评估']);
const recorded=value=>typeof value==='string'&&value.trim()&&!/^(?:[-—]+|无(?:原记录|已有结论)?|未(?:记录|填写|评估|提供|检测|知)|不详|待确认)$/.test(value.trim())?value.trim():'';
const display=values=>[...new Set(values.filter(Boolean))].join('、');

export function pcPlanRiskFromForms(forms,readValue){
 return display(forms.flatMap(form=>form.fields.filter(field=>riskFields.has(field.label)).map(field=>recorded(readValue(field)))));
}

export function pcPlanRiskFromBaseline(state,definition=baselineDefinition){
 if(!state?.exists)return '';
 return display(definition.directions.filter(direction=>state.selected.includes(direction.id)).flatMap(direction=>[
  riskFields.has(direction.classification?.label)?recorded(state.classification[direction.id]):'',
  ...direction.fields.filter(field=>riskFields.has(field.label)).map(field=>recorded(state.answers[field.id]))
 ].filter(Boolean).map(value=>direction.name+' '+value)));
}

export function pcTemplateRisk(variant){
 return /^(低|中|高|极高|超高)(风险|危)$/.test(variant)?variant:'';
}
