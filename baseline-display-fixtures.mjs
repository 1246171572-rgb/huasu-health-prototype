import definition,{baselineRequestIndicator} from './baseline-form-definition.mjs';

// Fixed prototype customers only. New accounts never receive sample answers.
const sampleIds=new Set(['mobile-diabetes-preview','p1','p2','p3','p4','pc-hypertension-jzg',
 'pc-bp','pc-t2dm','pc-glucose','pc-lipids','pc-dyslipidemia','pc-uric','pc-hyperuricemia',
 'pc-hcy','pc-weight','pc-sleep','pc-pain','pc-constitution','pc-general']);
const samples={
 bp:{classification:'1级',values:{excel_0073adc15093:140,excel_c5cbe6480078:86,excel_a88432fbbf34:72,excel_1269ae5a3698:91,excel_d1213a40a7a8:7,excel_88501af7991f:90}},
 t2dm:{values:{excel_0074741e69b8:'是',excel_0881487c9c40:8.4,excel_c1b3c34e37a3:11.8,excel_1ae535d76bec:7.8,excel_2433a030a9f9:91,excel_0dbacfbabd14:0}},
 dyslipidemia:{classification:'中危',values:{excel_62abccf87807:5.6,excel_7af673ed3da8:1.8,excel_0ba15aa4a2e6:3.2,excel_84c074c9c5f7:1.1,excel_8e85fa4f5d13:'否'}},
 hyperuricemia:{classification:'痛风间歇期',values:{excel_3bd312ab6857:'2026-09-21：480；2026-09-28：465',excel_1ff9b935734a:'左足第一跖趾关节',excel_e1422c81b3cf:'2026-09-10',excel_4488c0bf22cf:['红','肿','痛'],excel_b406fa537c95:'是',excel_406c6098bd55:'否'}},
 hcy:{classification:'轻度',values:{excel_8909907a07fd:18.2}},
 weight:{values:{excel_d605b325eff2:28.3,excel_b1e35b284e13:91,excel_ce894be2b44a:'久坐较多，日常活动偏少'}},
 sleep:{values:{excel_1f4afb570e3d:6,excel_9ed09679b071:30,excel_ffe3abfac662:2,excel_850b93a5e17e:3,excel_3e2944001dfe:4}},
 pain:{values:{excel_9f3698efccad:'膝部',excel_b57bc4ce969a:4,excel_13526dd741b2:'上下楼梯',excel_b58fbe0becf2:3,excel_8bd7cc0dd845:2,excel_63e4ff006009:10,excel_8eb1db2a6bf1:3,excel_6cafc488af6c:1}},
 constitution:{classification:'气虚质',values:{excel_f0b68f8d0cb0:'TZ20260921001',excel_b2e9944e376d:'2026-09-21T09:00',excel_d9a84fc93f09:'陈晓敏',excel_10d1fb78ca00:'2026-09-21T10:00'}},
 general:{values:{excel_dfb98649c1cf:'睡眠',excel_51c8bffd1fea:30,excel_6c0e4b58deee:1,excel_710fad7f59e1:88,excel_20768810179e:'132/81'}},
};
// Explicit translations from the old sample measurements to the approved Excel fields.
const measurements={
 excel_140d0ff0a196:[['身高'],'cm'],excel_1c004f7a5f06:[['体重'],'kg'],
 excel_0073adc15093:[['收缩压'],'mmHg'],excel_c5cbe6480078:[['舒张压'],'mmHg'],
 excel_a88432fbbf34:[['心率','心率或脉搏'],'次/分'],
 excel_0881487c9c40:[['空腹血糖'],'mmol/L'],excel_c1b3c34e37a3:[['餐后血糖'],'mmol/L'],
 excel_1ae535d76bec:[['糖化血红蛋白','HbA1c'],'%'],
 excel_1269ae5a3698:[['腰围'],'cm'],excel_2433a030a9f9:[['腰围'],'cm'],excel_b1e35b284e13:[['腰围'],'cm'],excel_710fad7f59e1:[['腰围'],'cm'],
 excel_d605b325eff2:[['BMI'],'kg/m²'],excel_1f4afb570e3d:[['睡眠时长'],'小时'],excel_8909907a07fd:[['同型半胱氨酸','tHcy','HCY'],'μmol/L'],
};
const present=value=>value!==''&&value!==null&&value!==undefined;
export function completeBaselineSample(patient,state){
 if(!sampleIds.has(patient.id)||!state.selected.length)return state;
 const filled=structuredClone(state),rows=patient.baseline||[];
 const original=id=>{const binding=measurements[id];if(!binding)return undefined;return rows.find(row=>binding[0].includes(row.key)&&row.unit===binding[1])?.value;};
 const values={excel_f7a5315a2619:7,excel_3148f125352c:'近期作息不规律，日间容易疲倦',excel_140d0ff0a196:patient.height||160,excel_1c004f7a5f06:72.5};
 for(const id of state.selected)Object.assign(values,samples[id]?.values);
 for(const [id,value]of Object.entries(values))if(!present(filled.answers[id]))filled.answers[id]=original(id)??value;
 if(!present(filled.request))filled.request='希望改善'+state.selected.map(id=>definition.directions.find(direction=>direction.id===id)?.name).filter(Boolean).join('、')+'相关的日常生活习惯。';
 for(const id of state.selected)if(!present(filled.classification[id])&&samples[id]?.classification)filled.classification[id]=samples[id].classification;
 // Keep this sample's BMI consistent with its own height and weight.
 if(state.selected.includes('weight')&&!present(state.answers.excel_d605b325eff2))filled.answers.excel_d605b325eff2=original('excel_d605b325eff2')??Math.round(filled.answers.excel_1c004f7a5f06/(filled.answers.excel_140d0ff0a196/100)**2*10)/10;
 filled.exists=true;return filled;
}

export function showcaseBaselineView(patient,fields,values){
 const directions=definition.directions.filter(direction=>fields.some(field=>field.directionId===direction.id));
 const requestField=fields.find(field=>field.indicatorId===baselineRequestIndicator);
 const sample=completeBaselineSample(patient,{
  selected:directions.map(direction=>direction.id),request:values[requestField?.id]||'',answers:{},classification:{}
 });
 const compactFields=[definition.request,...definition.focus,...definition.common,...directions.flatMap(direction=>direction.fields)];
 const normalize=value=>String(value||'').replace(/[\s/／]/g,'');
 for(const item of compactFields){
  const original=fields.find(field=>[item.label,item.source?.field].some(label=>normalize(label)===normalize(field.label)));
  if(original&&present(values[original.id]))sample.answers[item.id]=values[original.id];
 }
 return {
  fields:[
   {...definition.request,indicatorId:baselineRequestIndicator},
   ...[...definition.focus,...definition.common].map(field=>({...field,group:'补充健康情况'})),
   ...directions.flatMap(direction=>direction.fields.map(field=>({...field,group:direction.name,directionId:direction.id})))
  ],
  values:{...sample.answers,[definition.request.id]:sample.answers[definition.request.id]||sample.request}
 };
}
