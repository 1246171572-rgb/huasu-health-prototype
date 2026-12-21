export const MINE_ENTRIES=Object.freeze([
 {id:'profile',label:'个人资料',title:'自己的基本资料，随时查看',description:'查看姓名、联系方式和当前服务人员，按需修改基本资料。',icon:'user-o',route:'profile',cta:'查看个人资料'},
 {id:'score',label:'评分与指标',title:'回看本人已经确认的健康记录',description:'评分可以直接进入评估报告，指标按本人已有记录查看。',icon:'chart-trending-o',route:'assessment-reports/latest',cta:'查看评估报告'},
 {id:'family',label:'我的家庭',title:'把陪伴放进日常',description:'查看家庭共同安排、简报与相册。各自的个人资料单独查看。',icon:'friends-o',route:'family-center',cta:'进入我的家庭'},
 {id:'services',label:'订单与服务',title:'看看已经购买和约定的服务',description:'查看本人订单、服务权益、已有预约与售后入口。',icon:'gift-o',route:'membership',cta:'查看服务权益'},
 {id:'archive',label:'我的档案',title:'自己的档案，放在一起查看',description:'查看基本资料、已确认方案与报告记录。',icon:'records-o',route:'archive',cta:'查看我的档案'},
 {id:'reports',label:'我的报告',title:'回看已送达的健康报告',description:'查看最新报告，也可以打开健康周报和阶段回顾。',icon:'description-o',route:'health-reports',cta:'查看健康报告'},
 {id:'messages',label:'消息与关怀',title:'看看服务团队留下的消息',description:'查看消息、沟通回复和已有暖心关怀。',icon:'chat-o',route:'message-center',cta:'查看我的消息'},
 {id:'support',label:'联系与设置',title:'有事可联系，资料可了解',description:'联系健康管家，查看服务团队与隐私说明。',icon:'shield-o',route:'help',cta:'联系健康管家'},
]);
export const MINE_ACTIONS=[...MINE_ENTRIES,{id:'orders',label:'我的订单',route:'shop-orders',icon:'orders-o',description:'查看本人已有订单及状态。',cta:'查看我的订单'},{id:'settings',label:'设置',route:'settings',icon:'setting-o',description:'查看隐私与授权、退出当前账号。',cta:'查看设置'}];
export const MEMBER_ACTIONS = [
 {label:'个人建档',route:'member/archive',icon:'contact-o'},
 {label:'上传报告',route:'member/reports',icon:'records-o'},
 {label:'指标检测',route:'member/metrics',icon:'chart-trending-o'},
 {label:'体质问卷',route:'member/constitution',icon:'description-o'},
 {label:'健康评估',route:'member/assessment',icon:'bar-chart-o'},
 {label:'养护方案',route:'management',icon:'todo-list-o'},
 {label:'用药提醒',route:'member/medication',icon:'clock-o'},
 {label:'调理方案',route:'member/conditioning',icon:'flower-o'},
];
export const mineEntry=route=>MINE_ACTIONS.find(item=>item.route===route);
export function resolveMineEntry(route){const item=mineEntry(route);if(!item)throw Error('当前个人中心入口不存在。');return {route:item.route,label:item.label,name:item.label,available:true,description:item.description+'先用自然温和的话回应，再提供入口卡片。只查看本人已有资料，不编造评分、报告、消息、订单或操作结果。'};}
