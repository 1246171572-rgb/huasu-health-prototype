// Current library selections use existing field IDs; schedules stay in standard templates.
export const MANAGEMENT_TASK_CATEGORIES=Object.freeze(["04","05","06","07","08","09"]);

// Each disease, subtype and intervention module contains at most three fields.
const coreFieldIds=Object.freeze({
 // 高血压
 bp:{
  "04":["iref_6b514648984b","iref_46433439a48e","iref_389d86a3d185"],
  "05":["iref_6aa175a8a386","iref_05acc2f683c9","iref_d9dbdd0ccebf"],
  "06":["iref_43aa2d041f8b","iref_11db391d6e4e"],
  "07":["iref_eb273a430341"],
  "08":["iref_e695e7bc292d","iref_7037378705f0"],
  "09":["iref_19621b60e80f"],
 },
 // 2型糖尿病
 t2dm:{
  "04":["iref_02049f3baafa","iref_64a2030ba62a","iref_61e28a1331c9"],
  "05":["iref_06f1aa8b5ed3","iref_da458baed303","iref_4ba80815d391"],
  "06":["iref_8eeb1bae644d","iref_072c30d733df"],
  "07":["iref_05201a69f542"],
  "08":["iref_0592d0258e86","iref_f3d26e2f6066"],
  "09":["iref_02d6bd45a30a"],
 },
 // 血脂异常
 dyslipidemia:{
  "04":["iref_b4a05e91b7fa","iref_43aab995421c","iref_52153cf9359c"],
  "05":["iref_077b586f8b3a","iref_0aa1e414da66","iref_fab2aa4a5bbd"],
  "06":["iref_9a3f6b162c3e","iref_1c87ba0629b7"],
  "07":["iref_33bcc980f3ef"],
  "08":["iref_78ba3fc62e48","iref_f6c416d47470"],
  "09":["iref_4787b3245c97"],
 },
 // 高尿酸与痛风
 hyperuricemia:{
  "04":["iref_b5165809d175","iref_5a0f03552bcf","iref_640b4a025b0d","iref_3d68ab0fafee","iref_dd3b7949694c"],
  "05":["iref_febe62763138","iref_9dc6f74e6e5b","iref_acfe6f800224","iref_12b56d277d9d"],
  "06":["iref_56e8d7287afd","iref_68f4188de33d"],
  "07":["iref_63af82fd1a2d"],
  "08":["iref_7735af03474e","iref_979bb5179b62"],
  "09":["iref_eaa3d045ed2f"],
 },
 // 同型半胱氨酸升高
 hcy:{
  "04":["iref_3944a3321c2a","iref_cf9adbe35050"],
  "05":["iref_30b55fb7bc80","iref_d7baac47f0e5"],
  "06":["iref_86f07078640a","iref_ec0c319a8c7b"],
  "07":["iref_831db48df667"],
  "08":["iref_489593c23b6b","iref_7a9b2aaca9f4"],
  "09":["iref_8d93887d7dff"],
 },
 // 疼痛管理
 pain:{
  "04":["iref_a54b4569ffea","iref_545f143b5eeb","iref_6b9b004421b2"],
  "05":["iref_650d73ae876f","iref_1a1bbafab4bc"],
  "06":["iref_6ae4466668eb","iref_44712c5b24af"],
  "07":["iref_a77802a37344"],
  "08":["iref_8cad768ed100","iref_57b1b5614da6"],
  "09":["iref_b6dcab66ba20"],
 },
 // 体重管理
 weight:{
  "04":["iref_4d9506246c59","iref_01ddf3e6270c","iref_52fa7f1e0c93"],
  "05":["iref_6f6d03443fb7","iref_16f10e19e7aa"],
  "06":["iref_63c9133500dd","iref_25969836dc3e"],
  "07":["iref_2a974dca95c3"],
  "08":["iref_5f7cba1b7c85","iref_17577900bd14"],
  "09":["iref_84b2aa0a5032"],
 },
 // 睡眠管理
 sleep:{
  "04":["iref_fa9eff66b90e","iref_ddf68f00e5a9","iref_0d4c15b0a1e2"],
  "05":["iref_904b5bc9671c","iref_e254c32f3647"],
  "06":["iref_bf2d0660486c","iref_de913f2849cf"],
  "07":["iref_1b18e0e9e4aa"],
  "08":["iref_c443eefe4853","iref_97228dc1bf3d"],
  "09":["iref_467fd91418c8"],
 },
 // 体质管理
 constitution:{
  "04":[
   "iref_a440b355c1b1","iref_ab34825748ad","iref_f92a5fdb7d02", // 平和质
   "iref_da2cd15f5ea4","iref_89e2a3114156","iref_b72e6503d7b6", // 气虚质
   "iref_72ffe5d91dd6","iref_113bc89a1f49","iref_43cad5deffae", // 阳虚质
   "iref_cf7b54958c2c","iref_c67c78c91c4a","iref_06c2be920f64", // 阴虚质
   "iref_dc492209e7d4","iref_c9e25f2b9246","iref_45c40236ee9e", // 痰湿质
   "iref_a39c14ab532a","iref_428e398b60cd","iref_6fe70d781026", // 湿热质
   "iref_fac23e786349","iref_c27309971f4f","iref_db232a2ead51", // 血瘀质
   "iref_57d221ca591f","iref_9480c5412b65","iref_424c7e927c38", // 气郁质
   "iref_3d08175ded6d","iref_164d12306272","iref_a20559cd4407", // 特禀质
  ],
  "05":["iref_32e6cc166329","iref_4dea998cea9b"],
  "06":["iref_22fb6a565200","iref_e07034711716"],
  "07":["iref_73af0aad8648"],
  "08":["iref_e5df27c4818b","iref_18860458853a"],
  "09":["iref_f6f6b92c9ff9"],
 },
 // 通用健康管理
 general:{
  "04":["iref_e130649639ea","iref_ea99670838dc","iref_35690af9a42c"],
  "05":["iref_5e3fad23dd98","iref_88cf54d96d18","iref_7320973750ff"],
  "06":["iref_689dfa8798b0"],
  "07":["iref_e6114cd43360"],
  "08":["iref_722c94357991","iref_307f7efda03f"],
  "09":["iref_5c8a56696474"],
 },
});

export function managementTaskFields(form){
 if(!MANAGEMENT_TASK_CATEGORIES.includes(form.categoryId))return form.fields;
 const ids=coreFieldIds[form.directionId]?.[form.categoryId]||[];
 return ids.map(id=>form.fields.find(field=>field.id===id)).filter(Boolean);
}
