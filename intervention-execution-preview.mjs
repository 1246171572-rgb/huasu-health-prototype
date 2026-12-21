import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';

export const INTERVENTION_TEMPLATE_ID=PATIENT_FULL_CASE.templateIds[0];
export const INTERVENTION_MEDICATION=Object.freeze({frequency:'daily',day:1,time:'08:00'});
const shanghaiDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Shanghai'});
export const interventionPreviewToday=()=>shanghaiDate.format(new Date());
export const isInterventionPreviewCase=patient=>patient.id===PATIENT_FULL_CASE.patientId&&patient.cycle?.id==='C-MOBILE-DIABETES-20261001';

// Relative dates and feedback entries for the one standard plan used in the PC and patient prototypes.
export const INTERVENTION_EXECUTION_ROWS=[
 {id:'diet',category:'04',type:'生活干预',title:'回顾饮食记录',day:7,frequency:'weekly',time:'20:00',formId:'acf_97a8f9c504db',content:'平时按方案规律进餐，记录食物份量。',requiredRecord:'每周回顾已有三餐记录和执行困难'},
 {id:'sleep',category:'04',type:'生活干预',title:'回顾睡眠与作息',day:7,frequency:'weekly',time:'20:00',formId:'acf_6f18d9f5be0b',content:'按个人方案安排作息，有记录时如实填写。',requiredRecord:'每周反馈就寝、起床及夜间睡眠时长'},
 {id:'tobacco-alcohol',category:'04',type:'生活干预',title:'回顾吸烟与饮酒',day:7,frequency:'weekly',time:'20:00',formId:'acf_77db46909fe4',content:'按个人方案执行已有吸烟与饮酒安排。',requiredRecord:'每周反馈实际吸烟与饮酒情况'},
 {id:'activity',category:'05',type:'运动干预',title:'一般身体活动',day:2,frequency:'weekly',time:'18:00',formId:'acf_b150cf04600c',content:'按个人方案已确认的项目和时长开展一般身体活动。',requiredRecord:'当天记录实际项目、时长和活动感受'},
 {id:'resistance',category:'05',type:'运动干预',title:'已有抗阻活动',day:5,frequency:'weekly',time:'18:00',formId:'acf_e423d1689d4b',content:'按个人方案已有的适宜抗阻活动安排执行。',requiredRecord:'当天记录实际项目、时长和活动感受'},
 {id:'support',category:'06',type:'心理支持',title:'回顾本人感受与社会支持',day:7,frequency:'weekly',time:'20:00',formId:'acf_c14038f7a887',content:'按个人意愿开展已约定的放松活动，并与家人朋友保持联系。',requiredRecord:'每周反馈本人感受及获得的支持'},
 {id:'nonmedical',category:'07',type:'非医疗调理',title:'回顾非医疗养生活动',day:7,frequency:'weekly',time:'20:00',formId:'acf_8ed9f1c6865e',content:'按个人方案参与已选非医疗养生活动。',requiredRecord:'每周反馈实际参与次数、时长及本人感受'},
 {id:'medication',category:'08',type:'用药提醒',title:'核对当天用药情况',...INTERVENTION_MEDICATION,formId:'acf_c47e5ce4caa6',content:'按已有用药安排执行。',requiredRecord:'当天确认是否实际服用'},
 {id:'education',category:'09',type:'健康教育',title:'学习本周健康教育',day:4,frequency:'weekly',time:'20:00',formId:'acf_d241ed55a0df',content:'学习个人方案安排的饮食记录与规律作息内容。',requiredRecord:'每周反馈参与情况及掌握的记录方法'}
];
