import {catalogue,getTemplates,getForm,resolveTemplateField} from './archive-config-model.mjs?v=20261028c';

const clone=value=>JSON.parse(JSON.stringify(value));
const own=(value,key)=>!!value&&Object.hasOwn(value,key);
const text=value=>value===undefined||value===null?'':typeof value==='string'?value:typeof value==='object'?JSON.stringify(value):String(value);
const fieldIndex=new Map(catalogue.forms.flatMap(form=>form.fields.map(field=>[field.id,{field,form}])));
const aliases={
 bp:['pressure','blood-pressure','高血压','血压记录'],
 t2dm:['glucose','diabetes','高血糖','二型糖尿病','2型糖尿病'],
 dyslipidemia:['lipid','lipids','高血脂','血脂异常'],
 hyperuricemia:['uric','uric-acid','高尿酸','高尿酸血症','高尿酸与痛风','痛风'],
 hcy:['高同型半胱氨酸血症','同型半胱氨酸升高','高同型半胱氨酸'],
 pain:['疼痛管理','疼痛'],weight:['体重管理','体重'],sleep:['睡眠管理','睡眠'],
 constitution:['体质管理','体质'],general:['通用健康管理','通用管理','亚健康管理']
};

export function pcArchiveDirections(){return catalogue.directions.map(direction=>({...clone(direction),aliases:[direction.id,...aliases[direction.id]]}));}
export function pcArchiveDirection(value){
 const token=typeof value==='object'?(value?.directionId||value?.direction||value?.id||value?.name):value;
 return pcArchiveDirections().find(direction=>direction.id===token||direction.name===token||direction.aliases.includes(token));
}

function patientDirections(patient={}){
 const inputs=patient.managementDirections?.length?patient.managementDirections:patient.focus?[patient.focus]:[];
 return [...new Set(inputs.map(value=>pcArchiveDirection(value)?.id).filter(Boolean))];
}
function existingVariant(patient,direction){
 const declared=patient.archiveVariants?.[direction.id]??patient.archiveVariants?.[direction.name];
 if(direction.variants.includes(declared))return declared;
 // Only a previously recorded classification is read; measurements never assign a classification.
 return direction.variants.includes(patient.stratum)?patient.stratum:undefined;
}

export function clientArchiveTemplates(patient={},storage=globalThis.localStorage){
 const templates=getTemplates(storage);
 if(Array.isArray(patient.archiveTemplateIds))return [...new Set(patient.archiveTemplateIds)].flatMap(id=>{
  const template=templates.find(row=>row.id===id);
  return template?[{...template,selectionStatus:'已选择',selectionSource:'客户已选标准模板'}]:[];
 });
 return patientDirections(patient).flatMap(id=>{
  const direction=pcArchiveDirection(id),variant=existingVariant(patient,direction);
  const candidates=templates.filter(template=>template.directionId===id);
  const selected=candidates.find(template=>template.variant===(variant??''))||candidates[0];
  return selected?[{...selected,selectionStatus:direction.variants.length&&variant===undefined?'待确认':'已有分类',selectionSource:direction.variants.length&&variant===undefined?'待人工选择标准模板':'已有管理分类'}]:[];
 });
}

export function commonArchiveForm(){return clone(catalogue.forms.find(form=>form.id==='acf_8557226989d1'));}
export const commonArchiveFields=()=>commonArchiveForm().fields;

// An edited filling rule is authoritative. Old option metadata cannot outlive that rule.
export function archiveFieldOptions(field){
 const original=fieldIndex.get(field?.id)?.field;if(!original)return [];
 const raw=typeof field.raw==='string'?field.raw:original.raw;
 if(raw===original.raw)return clone(original.options||[]);
 const clean=value=>value.trim().replace(/^[、,，/／\s]+|[、,，/／。\s]+$/g,'').replace(/[_＿]+$/,'').trim();
 const unique=values=>[...new Set(values)];
 const checked=[...raw.matchAll(/[□☐]([^□☐\r\n]+)/g)].map(match=>clean(match[1].split(/[；;。]/)[0].trim().split(/\s+/)[0])).filter(value=>value&&value.length<=30);
 if(checked.length)return unique(checked);
 const known=new Set([...(original.options||[]),'无','有','未知','未说明','不详','其他','男','女','完成','未完成','部分完成','已完成','已掌握','未掌握','需再教','未确认']);
 for(const clause of raw.split(/[；;。\r\n]/)){
  const explicit=clause.match(/(?:选项|可选项?|选择范围|枚举)(?:为|包括)?[：:]\s*(.+)$/);
  const tail=explicit?.[1]??clause.split(/[：:]/).slice(1).join('：');
  if(!tail||!/[／/]/.test(tail)||/(?:mmol|mol|mg|g|μg|μmol|mL|kg|次|分钟|小时|天|克)\s*[／/]\s*(?:L|dL|m|日|天|周|月|年)/i.test(tail))continue;
  const values=tail.split(/[／/]/).map(clean);
  if(values.length<2||values.some(value=>!value||value.length>30||/[，,：:]/.test(value)))continue;
  if(explicit||values.every(value=>known.has(value)))return unique(values);
 }
 return [];
}

export function clientArchiveForms(patient={},categoryIds,directionId,storage=globalThis.localStorage){
 const selected=categoryIds===undefined||categoryIds===null?null:new Set((Array.isArray(categoryIds)?categoryIds:[categoryIds]).map(id=>String(id).padStart(2,'0')));
 const direction=directionId?pcArchiveDirection(directionId):null;
 if(directionId&&!direction)return [];
 const allTemplates=clientArchiveTemplates(patient,storage);
 const primary=allTemplates.find(template=>template.id===patient.archivePrimaryTemplateId)||[...allTemplates].sort((left,right)=>left.id.localeCompare(right.id))[0];
 const templates=allTemplates.filter(template=>!direction||template.directionId===direction.id);
 const rows=new Map();
 if(primary&&(!selected||selected.has('01'))){
  const common=getForm('acf_8557226989d1');
  if(primary.formIds.includes(common.id))rows.set(common.id,{...clone(common),templateId:primary.id,templateIds:[primary.id],variant:primary.variant,selectionStatus:primary.selectionStatus,fields:common.fields.map(field=>({...resolveTemplateField(primary,field),formId:common.id,templateId:primary.id,categoryId:common.categoryId,directionId:common.directionId}))});
 }
 for(const template of templates)for(const id of template.formIds){
  const original=getForm(id);if(!original||selected&&!selected.has(original.categoryId))continue;
  if(original.directionId==='common')continue;
  if(rows.has(id)){rows.get(id).templateIds.push(template.id);continue;}
  rows.set(id,{...clone(original),templateId:template.id,templateIds:[template.id],variant:template.variant,selectionStatus:template.selectionStatus,fields:original.fields.map(field=>({...resolveTemplateField(template,field),formId:id,templateId:template.id,categoryId:original.categoryId,directionId:original.directionId}))});
 }
 if((!selected||selected.has('01'))&&!rows.has('acf_8557226989d1')){
  const form=commonArchiveForm();rows.set(form.id,{...form,templateId:'',templateIds:[],variant:'',selectionStatus:'共用基本档案',fields:form.fields.map(field=>({...field,formId:form.id,templateId:'',categoryId:form.categoryId,directionId:form.directionId}))});
 }
 const order=new Map(catalogue.categories.map(category=>[category.id,category.order]));
 return [...rows.values()].sort((left,right)=>order.get(left.categoryId)-order.get(right.categoryId));
}

// Explicit stable IDs bind only known existing Mock values. Composite record items remain intact.
const PERSON_BINDINGS={
 acfld_1594f07940ca:['name'],acfld_56dda16ec3a6:['gender','sex'],acfld_59ffe9a27554:['birthDate','birthday'],
 acfld_f7df74d4626e:['age'],acfld_7718934ac3ff:['idCard'],acfld_ed3bdfb41f13:['employer'],
 acfld_c588af8f4a90:['phone'],acfld_a7abda4d16e4:['contactName'],acfld_bacbdf9d841c:['contactPhone'],
 acfld_7b5a417b0ea3:['address'],acfld_46225de0e442:['registeredAddress'],acfld_1c7dd2a2c783:['residenceType'],
 acfld_fc1dbe138bdd:['ethnicity'],acfld_6443dcb662d1:['education'],acfld_512c97bdb4af:['occupation'],
 acfld_dca538666049:['maritalStatus'],acfld_6feec0db2349:['aboBloodType'],acfld_4365a14eaa81:['rhBloodType'],
 acfld_16bf2b8d2dcc:['paymentMethods'],acfld_882acd8e60a6:['drugAllergyHistory'],acfld_c4873029eb54:['allergyDrugNames'],
 acfld_ea79874f1b43:['otherAllergyHistory'],acfld_902274e4d4c8:['allergenNames'],acfld_3116f448c32b:['exposureHistory'],
 acfld_b43b17dd500b:['existingDiseases'],acfld_59ac9bb6a26b:['diagnosedMonth'],acfld_556e19500af4:['surgeryHistory'],
 acfld_ae61cfa0f893:['surgeryNames'],acfld_081583c34d30:['surgeryDates'],acfld_d060d0dd6d69:['injuryHistory'],
 acfld_307bf4ebe890:['injuryNames'],acfld_e456f5fd4d24:['injuryDates'],acfld_b00d8f00cce6:['transfusionHistory'],
 acfld_73fa72a4f5e4:['transfusionReasons'],acfld_bd1f8113bf95:['transfusionDates'],acfld_4c0fe5d4f52a:['fatherFamilyHistory'],
 acfld_0c02d2f0946c:['motherFamilyHistory'],acfld_e28ef0cffb41:['siblingFamilyHistory'],acfld_f63ef6c22eff:['childFamilyHistory'],
 acfld_2acd2868bc6d:['geneticHistory'],acfld_3774fb2bab0a:['geneticDiseaseNames'],acfld_108d396780c9:['disability'],
 acfld_ce4d83bb5774:['archiveDate']
};

const COMPOSITE_BINDINGS={
 acfld_e74437b1a800:{kind:'bloodPressure',directionId:'bp'},
 acfld_1a21d8aad864:{kind:'bloodPressure',directionId:'t2dm'},
 acfld_843fb569d81d:{kind:'bloodPressure',directionId:'general'},
 acfld_36264d13ef2a:{kind:'sidedBloodPressure',directionId:'constitution'},
 acfld_88a6de1fbc53:{kind:'sidedBloodPressure',directionId:'pain'},
 acfld_3b383ec0a5f4:{kind:'sidedBloodPressure',directionId:'sleep'},
 acfld_e0a70f10055d:{kind:'heightWeight',directionId:'constitution'},
 acfld_c0e96572b88b:{kind:'heightWeight',directionId:'pain'},
 acfld_5742dcfdf3b4:{kind:'heightWeight',directionId:'sleep'},
 acfld_e92d338933c0:{kind:'bmiWaist',directionId:'constitution'},
 acfld_e24d18a996ce:{kind:'bmiWaist',directionId:'pain'},
 acfld_28e6adad2d44:{kind:'bmiWaist',directionId:'sleep'},
 acfld_38652b62b93a:{kind:'directionValue',directionId:'pain',keys:['part']},
 acfld_96d1a559c613:{kind:'directionValue',directionId:'pain',keys:['duration']},
 acfld_3ce2c6d54cb4:{kind:'directionValue',directionId:'pain',keys:['intensity']},
 acfld_926cf2d12ea4:{kind:'directionValue',directionId:'pain',keys:['feeling']},
 acfld_c792a99efb5e:{kind:'directionValue',directionId:'pain',keys:['impact']},
 acfld_45bc247a2add:{kind:'directionValue',directionId:'sleep',keys:['impact']},
 acfld_3064bb035196:{kind:'directionValue',directionId:'sleep',keys:['feeling']}
};

const METRIC_BINDINGS={
 acfld_52a75917ab2a:{"directionId":"t2dm","keys":["身高"]},
 acfld_46fe44282a55:{"directionId":"t2dm","keys":["体重"]},
 acfld_b0b22182c8b0:{"directionId":"t2dm","keys":["BMI"]},
 acfld_b99db85d025c:{"directionId":"t2dm","keys":["腰围"]},
 acfld_1be9bfe26dd4:{"directionId":"t2dm","keys":["心率","脉搏"]},
 acfld_b35643ed4b47:{"directionId":"t2dm","keys":["空腹血糖"]},
 acfld_d4d82e476c05:{"directionId":"t2dm","keys":["餐后血糖","餐后2小时血糖"]},
 acfld_7bb9e39a2621:{"directionId":"t2dm","keys":["糖化血红蛋白","HbA1c"]},
 acfld_3d0d1aabe23f:{"directionId":"t2dm","keys":["总胆固醇","TC"]},
 acfld_10f1d1656d0e:{"directionId":"t2dm","keys":["甘油三酯","TG"]},
 acfld_f3fd5a73af46:{"directionId":"t2dm","keys":["低密度脂蛋白胆固醇","LDL-C"]},
 acfld_34fd86a2788e:{"directionId":"t2dm","keys":["高密度脂蛋白胆固醇","HDL-C"]},
 acfld_e1fc96346114:{"directionId":"t2dm","keys":["血清肌酐"]},
 acfld_7cd6b6084ed9:{"directionId":"weight","keys":["身高"]},
 acfld_81bb932cf865:{"directionId":"weight","keys":["体重"]},
 acfld_bd2d5a7a029e:{"directionId":"weight","keys":["BMI"]},
 acfld_499959dff6c3:{"directionId":"weight","keys":["腰围"]},
 acfld_48bd695d9f91:{"directionId":"weight","keys":["体温"]},
 acfld_ac56fdd585cf:{"directionId":"weight","keys":["脉搏","心率"]},
 acfld_def15354988d:{"directionId":"weight","keys":["呼吸频率"]},
 acfld_ec0d1b20c983:{"directionId":"weight","keys":["总胆固醇","TC"]},
 acfld_0430cfda7841:{"directionId":"weight","keys":["甘油三酯","TG"]},
 acfld_eec4a743912e:{"directionId":"weight","keys":["低密度脂蛋白胆固醇","LDL-C"]},
 acfld_e06b245c697c:{"directionId":"weight","keys":["高密度脂蛋白胆固醇","HDL-C"]},
 acfld_cf8fb0149487:{"directionId":"weight","keys":["空腹血糖"]},
 acfld_2fb230b1d0e6:{"directionId":"weight","keys":["糖化血红蛋白","HbA1c"]},
 acfld_33d7f3b3d86c:{"directionId":"weight","keys":["血红蛋白"]},
 acfld_ff38f9391d10:{"directionId":"weight","keys":["白细胞"]},
 acfld_0260e6b1a475:{"directionId":"weight","keys":["血小板"]},
 acfld_765726a02ccb:{"directionId":"weight","keys":["血清肌酐"]},
 acfld_90d0a080f44d:{"directionId":"weight","keys":["血尿素"]},
 acfld_b05d4edbe504:{"directionId":"weight","keys":["血钾"]},
 acfld_b2f9bc5b5e78:{"directionId":"weight","keys":["血钠"]},
 acfld_f53c16131f3a:{"directionId":"weight","keys":["ALT","谷丙转氨酶"]},
 acfld_3e564c309067:{"directionId":"weight","keys":["AST","谷草转氨酶"]},
 acfld_c62d053834fe:{"directionId":"weight","keys":["白蛋白"]},
 acfld_0cd7a6eeaf0c:{"directionId":"weight","keys":["总胆红素"]},
 acfld_c6b83d31ec41:{"directionId":"weight","keys":["结合胆红素"]},
 acfld_d9c90fe96d81:{"directionId":"weight","keys":["尿酸","血尿酸","SUA"]},
 acfld_6d2c7ec229f8:{"directionId":"hcy","keys":["身高"]},
 acfld_76e6d6960b74:{"directionId":"hcy","keys":["体重"]},
 acfld_0a3317d54be0:{"directionId":"hcy","keys":["BMI"]},
 acfld_42a5b74a1350:{"directionId":"hcy","keys":["腰围"]},
 acfld_0184277cb53b:{"directionId":"hcy","keys":["体温"]},
 acfld_dd874c184ac9:{"directionId":"hcy","keys":["脉搏","心率"]},
 acfld_334687734868:{"directionId":"hcy","keys":["呼吸频率"]},
 acfld_6507926316af:{"directionId":"hcy","keys":["同型半胱氨酸","Hcy","tHcy"]},
 acfld_a56e3855a8db:{"directionId":"hcy","keys":["叶酸"]},
 acfld_eac84701f668:{"directionId":"hcy","keys":["维生素B12"]},
 acfld_d2fa9c6d51d9:{"directionId":"hcy","keys":["总胆固醇","TC"]},
 acfld_ff91517c85d8:{"directionId":"hcy","keys":["甘油三酯","TG"]},
 acfld_c7059a670ea5:{"directionId":"hcy","keys":["低密度脂蛋白胆固醇","LDL-C"]},
 acfld_f5b29e40aabd:{"directionId":"hcy","keys":["高密度脂蛋白胆固醇","HDL-C"]},
 acfld_f69f8485f2e6:{"directionId":"hcy","keys":["空腹血糖"]},
 acfld_e356fd9075a2:{"directionId":"hcy","keys":["糖化血红蛋白","HbA1c"]},
 acfld_203a62364794:{"directionId":"hcy","keys":["血红蛋白"]},
 acfld_e578477181a2:{"directionId":"hcy","keys":["白细胞"]},
 acfld_2cb5153f7f30:{"directionId":"hcy","keys":["血小板"]},
 acfld_3b33b68899ac:{"directionId":"hcy","keys":["血清肌酐"]},
 acfld_9401d1d099bc:{"directionId":"hcy","keys":["血尿素"]},
 acfld_3b984cd5a746:{"directionId":"hcy","keys":["血钾"]},
 acfld_c40bb58c5c75:{"directionId":"hcy","keys":["血钠"]},
 acfld_31b93a32bd8f:{"directionId":"hcy","keys":["ALT","谷丙转氨酶"]},
 acfld_0f697568455d:{"directionId":"hcy","keys":["AST","谷草转氨酶"]},
 acfld_b783bd1fcd0c:{"directionId":"hcy","keys":["白蛋白"]},
 acfld_d1052a724ca7:{"directionId":"hcy","keys":["总胆红素"]},
 acfld_8e0d1e89b9dd:{"directionId":"hcy","keys":["结合胆红素"]},
 acfld_74426d63e555:{"directionId":"hcy","keys":["维生素B6"]},
 acfld_78e3099c935e:{"directionId":"dyslipidemia","keys":["身高"]},
 acfld_b91883376ae2:{"directionId":"dyslipidemia","keys":["体重"]},
 acfld_321870c4d164:{"directionId":"dyslipidemia","keys":["BMI"]},
 acfld_bb1a340165bf:{"directionId":"dyslipidemia","keys":["腰围"]},
 acfld_088605d865c1:{"directionId":"dyslipidemia","keys":["体温"]},
 acfld_aeb205714c9d:{"directionId":"dyslipidemia","keys":["脉搏","心率"]},
 acfld_61426017d524:{"directionId":"dyslipidemia","keys":["呼吸频率"]},
 acfld_568ef8d504a6:{"directionId":"dyslipidemia","keys":["总胆固醇","TC"]},
 acfld_31b23e21ce4b:{"directionId":"dyslipidemia","keys":["甘油三酯","TG"]},
 acfld_fa20c1fae9ab:{"directionId":"dyslipidemia","keys":["低密度脂蛋白胆固醇","LDL-C"]},
 acfld_cd1e1f0012c9:{"directionId":"dyslipidemia","keys":["高密度脂蛋白胆固醇","HDL-C"]},
 acfld_7d262d7e4f4d:{"directionId":"dyslipidemia","keys":["空腹血糖"]},
 acfld_7fb85ff6d3b2:{"directionId":"dyslipidemia","keys":["糖化血红蛋白","HbA1c"]},
 acfld_a4c94d0d2d7d:{"directionId":"dyslipidemia","keys":["血红蛋白"]},
 acfld_89e2a8838113:{"directionId":"dyslipidemia","keys":["白细胞"]},
 acfld_589648091b17:{"directionId":"dyslipidemia","keys":["血小板"]},
 acfld_964ebb702625:{"directionId":"dyslipidemia","keys":["血清肌酐"]},
 acfld_8478a5b913b3:{"directionId":"dyslipidemia","keys":["血尿素"]},
 acfld_24bf21336340:{"directionId":"dyslipidemia","keys":["血钾"]},
 acfld_29db1f31d795:{"directionId":"dyslipidemia","keys":["血钠"]},
 acfld_48b428b79cdc:{"directionId":"dyslipidemia","keys":["ALT","谷丙转氨酶"]},
 acfld_cd517067704c:{"directionId":"dyslipidemia","keys":["AST","谷草转氨酶"]},
 acfld_6b11f852be33:{"directionId":"dyslipidemia","keys":["白蛋白"]},
 acfld_0570a08fa858:{"directionId":"dyslipidemia","keys":["总胆红素"]},
 acfld_614687dc7b2d:{"directionId":"dyslipidemia","keys":["结合胆红素"]},
 acfld_afaa9f8d91b6:{"directionId":"general","keys":["身高"]},
 acfld_324b0879ed74:{"directionId":"general","keys":["体重"]},
 acfld_cb6f03364389:{"directionId":"general","keys":["BMI"]},
 acfld_61bbac74846b:{"directionId":"general","keys":["腰围"]},
 acfld_29ce75e54147:{"directionId":"general","keys":["心率","脉搏"]},
 acfld_3fae7d11b3ef:{"directionId":"general","keys":["空腹血糖"]},
 acfld_27aafae26a0f:{"directionId":"general","keys":["尿酸","血尿酸"]},
 acfld_fe0b5eeb3b05:{"directionId":"hyperuricemia","keys":["身高"]},
 acfld_a9c8a70f7ff2:{"directionId":"hyperuricemia","keys":["体重"]},
 acfld_f12f01aff313:{"directionId":"hyperuricemia","keys":["BMI"]},
 acfld_3e9ddf0803b8:{"directionId":"hyperuricemia","keys":["腰围"]},
 acfld_c58afec381e7:{"directionId":"hyperuricemia","keys":["体温"]},
 acfld_411b85fbe9bb:{"directionId":"hyperuricemia","keys":["脉搏","心率"]},
 acfld_aa35df873677:{"directionId":"hyperuricemia","keys":["呼吸频率"]},
 acfld_3d603bbd7771:{"directionId":"hyperuricemia","keys":["尿酸","血尿酸","SUA"]},
 acfld_14308ed33e69:{"directionId":"hyperuricemia","keys":["总胆固醇","TC"]},
 acfld_6ebe8b6f1ccb:{"directionId":"hyperuricemia","keys":["甘油三酯","TG"]},
 acfld_2364649d0e52:{"directionId":"hyperuricemia","keys":["低密度脂蛋白胆固醇","LDL-C"]},
 acfld_ebfea7e990fb:{"directionId":"hyperuricemia","keys":["高密度脂蛋白胆固醇","HDL-C"]},
 acfld_bc6687dbc6b1:{"directionId":"hyperuricemia","keys":["空腹血糖"]},
 acfld_4f1cfa6b3b54:{"directionId":"hyperuricemia","keys":["糖化血红蛋白","HbA1c"]},
 acfld_2298920a5c5c:{"directionId":"hyperuricemia","keys":["血红蛋白"]},
 acfld_32de0e579025:{"directionId":"hyperuricemia","keys":["白细胞"]},
 acfld_9073206b50ad:{"directionId":"hyperuricemia","keys":["血小板"]},
 acfld_209a614ebf2f:{"directionId":"hyperuricemia","keys":["血清肌酐"]},
 acfld_0def773b3f8c:{"directionId":"hyperuricemia","keys":["血尿素"]},
 acfld_5ccfc9792243:{"directionId":"hyperuricemia","keys":["血钾"]},
 acfld_bc815732184a:{"directionId":"hyperuricemia","keys":["血钠"]},
 acfld_4dd263f5b79a:{"directionId":"hyperuricemia","keys":["ALT","谷丙转氨酶"]},
 acfld_dc3939620c96:{"directionId":"hyperuricemia","keys":["AST","谷草转氨酶"]},
 acfld_7cbe1ec88d8e:{"directionId":"hyperuricemia","keys":["白蛋白"]},
 acfld_ca983ae263eb:{"directionId":"hyperuricemia","keys":["总胆红素"]},
 acfld_968453b1006c:{"directionId":"hyperuricemia","keys":["结合胆红素"]},
 acfld_bdaf22d12307:{"directionId":"bp","keys":["心率"]},
 acfld_6e73c4432575:{"directionId":"bp","keys":["身高"]},
 acfld_4904fc843bbe:{"directionId":"bp","keys":["体重"]},
 acfld_d93946bcd901:{"directionId":"bp","keys":["BMI"]},
 acfld_808fbf02ec25:{"directionId":"bp","keys":["腰围"]},
 acfld_6713094e2289:{"directionId":"bp","keys":["臀围"]},
 acfld_d916a8776f87:{"directionId":"bp","keys":["总胆固醇","TC"]},
 acfld_bc6e8003e217:{"directionId":"bp","keys":["甘油三酯","TG"]},
 acfld_fba0dba964d9:{"directionId":"bp","keys":["低密度脂蛋白胆固醇","LDL-C"]},
 acfld_a187182fe65c:{"directionId":"bp","keys":["高密度脂蛋白胆固醇","HDL-C"]},
 acfld_e92bc45d2c03:{"directionId":"bp","keys":["空腹血糖"]},
 acfld_63ff924f3aec:{"directionId":"bp","keys":["血清肌酐"]},
 acfld_6872884c3a1a:{"directionId":"bp","keys":["血尿素"]},
 acfld_0a031261f610:{"directionId":"bp","keys":["血钾"]},
 acfld_86a30bf77474:{"directionId":"bp","keys":["血钠"]},
 acfld_735cce10219d:{"directionId":"bp","keys":["血红蛋白"]},
 acfld_9127ef19acf7:{"directionId":"bp","keys":["白细胞"]},
 acfld_c4f6f39d838f:{"directionId":"bp","keys":["血小板"]},
 acfld_e5daf5da377b:{"directionId":"bp","keys":["ALT","谷丙转氨酶"]},
 acfld_bf5fa6067140:{"directionId":"bp","keys":["AST","谷草转氨酶"]},
 acfld_41eafd52dd6f:{"directionId":"bp","keys":["白蛋白"]},
 acfld_ea34e92d0ac2:{"directionId":"bp","keys":["总胆红素"]},
 acfld_b2bfb483ae36:{"directionId":"bp","keys":["结合胆红素"]},
 acfld_a609f620dcf1:{"directionId":"bp","keys":["糖化血红蛋白","HbA1c"]},
 acfld_abd76b7734c0:{"directionId":"bp","keys":["尿酸","血尿酸"]},
 acfld_7898cc76d434:{"directionId":"bp","keys":["同型半胱氨酸","Hcy"]}
};

const present=value=>value!==undefined&&value!==null&&value!=='';
function basicValue(patient,keys){
 for(const key of keys){if(present(patient.baseInfo?.[key]))return patient.baseInfo[key];if(present(patient[key]))return patient[key];}
 return '';
}
function directionSource(patient,directionId){
 const matches=name=>pcArchiveDirection(name)?.id===directionId;
 const recorded=Object.entries({...patient.directionBaseline,...patient.cycle?.directionBaseline}).find(([name])=>matches(name))?.[1];
 return recorded||patient.directionRecords?.filter(record=>matches(record.direction)).sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')))[0]||{};
}
function directionRecord(patient,directionId){const source=directionSource(patient,directionId);return source.fields||source;}
const measurement=row=>({value:row.value,unit:typeof row.unit==='string'?row.unit:'',unitKnown:own(row,'unit')&&typeof row.unit==='string'});
function directionMeasurement(source,key){
 const fields=source.fields||source,unit=source.fieldUnits?.[key]??source.units?.[key]??fields[key+'Unit'];
 return {value:fields[key],unit:typeof unit==='string'?unit:'',unitKnown:typeof unit==='string'};
}
function originalMetric(patient,keys,directionId){
 const records=[...(patient.baseline||[]),...(patient.cycle?.baseline||[])];
 const baseline=records.find(record=>keys.includes(record.key)&&present(record.value));if(baseline)return measurement(baseline);
 const source=directionSource(patient,directionId),direction=source.fields||source;
 const internal={身高:'height',体重:'weight',BMI:'bmi',腰围:'waist',收缩压:'sbp',舒张压:'dbp',空腹血糖:'fasting',餐后血糖:'postmeal',糖化血红蛋白:'hba1c',总胆固醇:'tc',甘油三酯:'tg',低密度脂蛋白胆固醇:'ldl',高密度脂蛋白胆固醇:'hdl',尿酸:'uric',同型半胱氨酸:'hcy'};
 for(const key of keys)if(internal[key]&&present(direction[internal[key]]))return directionMeasurement(source,internal[key]);
 if(keys.includes('身高')&&present(patient.height))return measurement({value:patient.height,...(own(patient,'heightUnit')?{unit:patient.heightUnit}:{})});
 const metric=(patient.metrics||[]).filter(record=>keys.includes(record.key)&&present(record.value)).sort((a,b)=>String(a.measuredAt||a.date||'').localeCompare(String(b.measuredAt||b.date||'')))[0];
 if(metric)return measurement(metric);
 for(const report of [...(patient.reports||[])].sort((a,b)=>String(a.date||'').localeCompare(String(b.date||'')))){
  const row=report.values?.find(record=>keys.includes(record.key)&&present(record.value));if(row)return measurement(row);
 }
 return {value:'',unit:'',unitKnown:false};
}
const normalUnit=unit=>String(unit||'').replace(/\s/g,'');
function sameUnit(source,unit){
 if(!source.unitKnown)return false;
 const actual=normalUnit(source.unit),expected=normalUnit(unit);
 if(!actual||!expected)return actual===expected;
 return expected.split(/[、，,；;]/).filter(candidate=>!/(?:原报告单位|原单位)/.test(candidate)).includes(actual);
}
function compositeValue(patient,binding){
 const record=directionRecord(patient,binding.directionId);
 if(binding.kind==='directionValue')return binding.keys.map(key=>record[key]).find(present)??'';
 if(binding.kind==='sidedBloodPressure')return ''; // An unsided old reading cannot fill a left/right record.
 if(binding.kind==='bloodPressure'){
  const source=directionSource(patient,binding.directionId),sbp=directionMeasurement(source,'sbp'),dbp=directionMeasurement(source,'dbp');
  if(present(record.sbp)&&present(record.dbp)&&sbp.unitKnown&&dbp.unitKnown&&sbp.unit&&dbp.unit)return `收缩压 ${record.sbp} ${sbp.unit}；舒张压 ${record.dbp} ${dbp.unit}`;
  const rows=patient.baseline||[];const high=rows.find(row=>row.key==='收缩压'),low=rows.find(row=>row.key==='舒张压'&&(!high?.date||row.date===high.date)&&(!high?.source||row.source===high.source));
  return high?.unit&&low?.unit?`收缩压 ${high.value} ${high.unit}；舒张压 ${low.value} ${low.unit}`:'';
 }
 const parts=binding.kind==='heightWeight'?['身高','体重']:['BMI','腰围'];
 return parts.map(key=>({key,...originalMetric(patient,[key],binding.directionId)})).filter(row=>present(row.value)&&row.unitKnown&&row.unit).map(row=>`${row.key} ${row.value} ${row.unit}`).join('；');
}

function valueField(fieldOrId){return typeof fieldOrId==='object'?fieldOrId:fieldIndex.get(fieldOrId)?.field;}
function originalUnit(patient,field){
 const saved=patient.archiveValueSchemas?.[field.id];
 return typeof saved?.unit==='string'?saved.unit:fieldIndex.get(field.id)?.field.unit||'';
}
export function archiveValueUnitMismatch(patient={},fieldOrId){
 const field=valueField(fieldOrId);if(!field||!own(patient.archiveValues,field.id)||!present(patient.archiveValues[field.id]))return null;
 const unit=originalUnit(patient,field);
 return normalUnit(unit)===normalUnit(field.unit)?null:{value:text(patient.archiveValues[field.id]),unit};
}
function valueSchema(field){
 return {id:field.id,label:field.label,unit:field.unit||'',type:field.type,raw:field.raw,options:archiveFieldOptions(field),storageKey:field.storageKey,...(field.formId?{formId:field.formId}:{}),...(field.templateId?{templateId:field.templateId}:{})};
}

export function getClientArchiveValue(patient={},fieldOrId){
 const id=typeof fieldOrId==='string'?fieldOrId:fieldOrId?.id;
 if(!fieldIndex.has(id))return '';
 const field=valueField(fieldOrId),sameOriginalUnit=normalUnit(field?.unit)===normalUnit(fieldIndex.get(id).field.unit);
 if(own(patient.archiveValues,id))return archiveValueUnitMismatch(patient,field)?'':text(patient.archiveValues[id]);
 if(own(patient.baseInfo,id))return sameOriginalUnit?text(patient.baseInfo[id]):'';
 const person=PERSON_BINDINGS[id];
 if(person)return sameOriginalUnit?text(basicValue(patient,person)):'';
 if(COMPOSITE_BINDINGS[id])return text(compositeValue(patient,COMPOSITE_BINDINGS[id]));
 const metric=METRIC_BINDINGS[id];
 if(metric){const source=originalMetric(patient,metric.keys,metric.directionId),field=typeof fieldOrId==='object'?fieldOrId:fieldIndex.get(id).field;return sameUnit(source,field?.unit??fieldIndex.get(id).field.unit)?text(source.value):'';}
 return '';
}

export function setClientArchiveValue(patient,fieldOrId,value){
 const id=typeof fieldOrId==='string'?fieldOrId:fieldOrId?.id;
 if(!patient||typeof patient!=='object'||!fieldIndex.has(id))throw Error('未找到健管档案配置中的记录项');
 const next=text(value),field=valueField(fieldOrId);patient.archiveValues??={};patient.archiveValues[id]=next;
 patient.archiveValueSchemas??={};patient.archiveValueSchemas[id]=valueSchema(field);
 // Identity compatibility is explicit. No health measurements are written into unrelated old fields.
 const person=PERSON_BINDINGS[id];
 if(person){patient.baseInfo??={};patient.baseInfo[person[0]]=next;if(['name','phone','address','age','gender'].includes(person[0]))patient[person[0]]=person[0]==='age'&&next!==''&&Number.isFinite(Number(next))?Number(next):next;}
 return next;
}

export function archiveFieldBindings(){
 return catalogue.forms.flatMap(form=>form.fields.map(field=>({
  fieldId:field.id,formId:form.id,categoryId:form.categoryId,directionId:form.directionId,
  storageKey:field.storageKey,browserMockPath:'patient.archiveValues.'+field.id,
  legacyBindings:PERSON_BINDINGS[field.id]?[{kind:'person',paths:PERSON_BINDINGS[field.id].flatMap(key=>['patient.baseInfo.'+key,'patient.'+key])}]:COMPOSITE_BINDINGS[field.id]?[clone(COMPOSITE_BINDINGS[field.id])]:METRIC_BINDINGS[field.id]?[{kind:'metric',...clone(METRIC_BINDINGS[field.id])}]:[]
 })));
}
