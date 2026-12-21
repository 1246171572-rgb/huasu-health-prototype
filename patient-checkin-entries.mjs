// Page destinations only. Existing business pages own fields, validation and saving.
export const CHECKIN_ENTRIES=Object.freeze([
 {id:'today',label:'今日待办',route:'checkin-today',icon:'todo-list-o',title:'一起完成今天的健康小事',description:'按个人已有方案查看今天的任务。',cta:'查看今日待办'},
 {id:'measure',label:'测一测',route:'checkin-detail/glucose',icon:'notes-o',title:'留下本次实际记录',description:'查看本人已有测量任务，在表单中填写并核对。',cta:'填写并确认记录'},
 {id:'history',label:'打卡记录',route:'checkin-history',icon:'records-o',title:'回看每天做过的事',description:'按日期查看本人签到与实际记录。',cta:'查看打卡记录'},
 {id:'points',label:'积分明细',route:'points-history',icon:'points',title:'看看积分从哪里来',description:'查看本人签到、任务和换购产生的积分明细。',cta:'查看积分明细'},
 {id:'welfare',label:'日常福利',route:'checkin-welfare',icon:'gift-o',title:'方便时，做一点健康小事',description:'看一看、读一读、玩一玩、答一答、测一测。',cta:'查看日常福利'},
 {id:'gifts',label:'积分换购',route:'points-mall/gifts',icon:'bag-o',title:'用已有积分换生活用品',description:'查看物品、规格及所需积分，再确认换购。',cta:'查看积分换购'},
 {id:'lottery',label:'幸运抽奖',route:'checkin-lottery',icon:'gift-o',title:'试试今天的手气',description:'查看现有抽奖页面和规则。',cta:'查看幸运抽奖'},
]);
const taskEntries=[['glucose','血糖记录','notes-o'],['medication','用药提醒','clock-o'],['food','饮食记录','flower-o'],['feeling','近况记录','smile-o'],['activity','活动记录','guide-o'],['education','本周学习','newspaper-o']].map(([id,label,icon])=>({id,label,icon,route:'checkin-detail/'+id,title:label,description:'按本人已有安排查看或填写本次记录。',cta:['medication','education'].includes(id)?'查看已有安排':'填写并确认记录'}));
const contentEntries=[['learning-list','看一看','play-circle-o'],['learn','读一读','description-o'],['game-list','玩一玩','smile-o'],['checkin-questionnaire','答一答','todo-list-o']].map(([route,label,icon])=>({id:route,route,label,icon,title:label,description:'打开现有健康内容与记录页面。',cta:'打开'+label}));
export const CHECKIN_ACTIONS=[...new Map([...CHECKIN_ENTRIES,...taskEntries,...contentEntries].map(item=>[item.route,item])).values()];
export const checkinEntry=route=>CHECKIN_ACTIONS.find(item=>item.route===route);
export const isCheckinPage=route=>/^(?:checkin-(?:today|welfare|lottery|detail|plan|questionnaire|answer|history|day|record)|points-history|points-mall|redeem-(?:detail|confirm|result)|redemption-records?|member|learning-(?:list|content)|learn|lesson|game-list|game|plan)(?:\/|$)/.test(route);
export function resolveCheckinEntry(route){const item=checkinEntry(route);if(!item)throw Error('当前打卡入口不存在。');return {...item,available:true,description:item.description+'先用一两句温和的话回应，再提供卡片。以当前本人任务及已保存结果为准，不在聊天中填写、保存或编造完成状态。'};}
