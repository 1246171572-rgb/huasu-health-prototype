// Care navigation descriptions. Form fields and business rules remain in their existing modules.
export const CARE_ENTRIES=Object.freeze([
 {id:'plan',label:'个人方案',route:'plan/contents',icon:'description-o',title:'我的个人方案',description:'查看本人已有的确认版个人方案及完整目录。',intro:'本期的养护重点与具体安排，放在一份方案里，随时可以回来查看。',cta:'查看个人方案'},
 {id:'assessment',label:'健康评估',route:'assessment-reports',icon:'records-o',title:'我的健康评估',description:'查看本人已经确认的健康评估报告，不生成或审核报告。',intro:'一起看看您的评估报告，了解目前的健康管理情况。',cta:'查看评估报告'},
 {id:'execution',label:'执行计划',route:'plan/execution',icon:'todo-list-o',title:'知道什么时候做什么',description:'查看本人全周期执行计划、应做事项和实际记录，只读查看。',intro:'按日期查看每天与按周期安排的事项。实际记录仍在对应页面里完成。',cta:'查看执行计划'},
 {id:'followup',label:'随访计划',route:'plan/followup',icon:'calendar-o',title:'看看接下来的随访安排',description:'查看本人的随访时间、计划内容及已经发生的沟通记录。',intro:'查看约定的随访时间，以及已经发生的沟通记录。',cta:'查看随访计划'},
 {id:'metrics',label:'指标与目标',route:'trends',icon:'chart-trending-o',title:'把当前记录和目标放在一起看',description:'查看本人核心指标、已有目标及历史变化，不作诊断或调整目标。',intro:'查看核心指标的已有记录、目标及变化，具体内容以您的个人方案为准。',cta:'查看核心指标与目标'},
 {id:'contents',label:'干预安排',route:'care-interventions',icon:'flower-o',title:'按类别了解您的养护安排',description:'查看个人方案已有的生活、运动、心理支持、非医疗调理、用药提醒及健康教育。',intro:'生活、运动、心理支持等内容分类展开，不必一次读完全部方案。',cta:'查看干预安排'},
 {id:'review',label:'阶段回顾',route:'care-review',icon:'records-o',title:'一起回顾这段时间的情况',description:'查看本人真实随访记录及真人已确认的阶段报告，不生成或审核报告。',intro:'查看随访记录、阶段报告，以及健康管理师已经确认的意见。',cta:'查看随访与阶段回顾'},
 {id:'package',label:'服务权益',route:'care-rights',icon:'bag-o',title:'了解您已经购买的服务',description:'查看本人购买的非医疗服务包、有效期、剩余次数和使用记录。',intro:'查看服务包中的项目、次数和使用记录。',cta:'查看已购服务包'},
]);
export const careEntry=route=>CARE_ENTRIES.find(item=>item.route===route);
export const CARE_ASSESSMENT_ENTRY='health-report';
export const isCarePage=route=>route===CARE_ASSESSMENT_ENTRY||/^(?:plan(?:-versions)?(?:\/|$)|care-(?:package|service-records|interventions|review|rights|progress|standard)(?:\/|$)|trends(?:\/|$)|followup(?:\/|$)|(?:member\/)?assessment(?:\/|$)|member\/(?:archive\/history|constitution(?:\/[^/]+)*)$|assessment-reports(?:\/|$)|(?:health-reports|weekly-report|phase-report|service-voices?)(?:\/|$)|stage-reports?(?:\/|$)|checkin-(?:history|day|record)(?:\/|$))/.test(route);
export function resolveCareEntry(route){
 const item=careEntry(route);if(!item)throw Error('当前养护入口不存在。');
 return {route:item.route,label:item.label,name:item.label,available:true,
  description:item.description+'先用一两句自然温和的话回应，再提供下方卡片。没有本人资料时如实说明，不编造日期、数值、完成情况或方案。'};
}
