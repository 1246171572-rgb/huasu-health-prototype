// Navigation and today-card state are independent of the presentation.
export function patientTab(route){
 if(route==='hospital-services')return 'services';
 if(['data-intake','core-baseline','tongue-intake','constitution-intake','device-data'].includes(route))return 'home';
 if(['daily-record','followup','constitution','medication-reminders','management-directions'].includes(route))return 'management';
 if(['device-binding','cycle-status'].includes(route))return 'mine';
 if(['service-team','platform-chat','wecom','core-records','hospital-results'].includes(route))return 'mine';
 if(['services','orders','shop-goods','shop-services','product-detail','checkout','order-detail'].includes(route))return 'services';
 if(['education','lesson'].includes(route))return 'education';
 if(['mine','history','records','record-history','indicator-records','profile','settings','devices','membership','booking','accompany','service-progress','privacy','units','health-settings','condition-service'].includes(route))return 'mine';
 if(['management','today','evaluation','standard-plan','care-tools','followup','plan','assessment','domains','diary','renewal'].includes(route))return 'management';
 return 'home';
}
export function todaySummary(p){
 const state=p.cycle.state;
 if(p.experience?.paused)return {detail:'等待与管理师沟通后续安排',status:'任务已暂停',progress:null};
 if(state==='管理中'){
  const done=p.tasks.filter(t=>t.status==='已完成').length,total=p.tasks.length;
  const next=p.tasks.find(t=>t.status==='待完成');
  return {detail:next?next.name:p.tasks.some(t=>t.status==='做不到')?'有事项需要管理师跟进':total?'今天的事项已完成':'今天暂无安排',status:total?`已完成 ${done}/${total} 项`:'等待管理师安排',progress:total?Math.round(done/total*100):0};
 }
 if(state==='待用户确认')return {detail:'查看管理师准备的计划',status:'待管理师确认',progress:null};
 if(state==='待确认出组')return {detail:'查看阶段情况与后续安排',status:'评估待确认',progress:null};
 if(state==='已出组')return {detail:p.assessment?.due?`下次复评：${p.assessment.due}`:'按约复评，或按需要申请',status:'本轮已结束',progress:null};
 return {detail:'先拍舌头或上传报告',status:state==='待建档'?'从一份资料开始':'等待管理师核对资料',progress:null};
}
