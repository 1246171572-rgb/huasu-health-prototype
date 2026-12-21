// Page capabilities belong to the host, independently of specialist tools.
export const WENKANG_ENTRIES=Object.freeze([
 {label:'创建健康报告',route:'health-report',icon:'description-o',description:'根据本人建档和基线问卷进度生成非医疗客户自测报告，保存后本人可直接查看。'},
 {label:'查看健康报告',route:'assessment-reports',icon:'description-o',requiresProfile:true,description:'查看本人客户自测报告及已确认的正式健康管理评估报告。'},
 {label:'基线问卷',route:'questionnaire',icon:'notes-o',requiresProfile:true,description:'打开本人健康病史。填写后点击保存病史，已入组时仅供查阅。'},
 {label:'对话建档',route:'intake',icon:'edit',description:'游客填写基本信息；已建档客户查看本人基本资料，不重复建档。'},
 {label:'上传报告',route:'capture',icon:'upgrade',requiresProfile:true,description:'选择本人已有报告的图片、PDF或Word，核对资料后保存。不代表已分析报告。'},
 {label:'智能检测',route:'devices',icon:'desktop-o',description:'浏览支持的设备和检测资料入口；仅显示本人实际绑定状态，打开目录不代表已连接设备或完成检测。'},
 {label:'我的方案',route:'plan',icon:'description-o',requiresProfile:true,description:'查看本人已有的已确认个人方案；没有个人方案时显示空状态。'},
 {label:'标准方案',route:'standard-plans',icon:'description-o',description:'浏览养护中的标准方案案例，不是本人已启用的个人方案，不代表已经入组。展示时先用一两句温和的话回应，具体名称由卡片呈现，不重复列出方案清单。'},
 {label:'凯瑞斯检测',route:'detection-menu',icon:'flower-o',description:'浏览已有癌筛、肠胃、心血管三个检测项目分类；医疗级服务仅衔接外部院方。'},
 {label:'管家能做什么',route:'catalog',icon:'apps-o',description:'客户询问你能做什么、有哪些功能或了解产品时，选择此入口。正文只用一两句自然温和的话回应，具体功能由卡片呈现，不重复列清单，不使用Markdown列表。本轮介绍功能，不启动填写或提交。'},
]);
export const WENKANG_SHORTCUTS=Object.freeze([
 ['intake','对话建档'],['devices','健康检测'],['capture','上传报告'],['questionnaire','基线问卷'],['standard-plans','标准方案'],['catalog','更多功能'],
].map(([route,label])=>({...WENKANG_ENTRIES.find(item=>item.route===route),label})));

export function resolveWenkangEntry(route,{profile,baseline,health_report}={}){
 if(route==='health-report'){
  if(!profile)return resolveWenkangEntry('intake');
  if(health_report?.status==='unavailable')return {route,available:false,label:'创建健康报告',description:'当前无法核对健康报告进度。请如实说明，继续自然对话，不宣称未建档或生成成功。'};
  if(!baseline?.current_complete)return {...resolveWenkangEntry('questionnaire',{profile,baseline}),description:'请先填写并保存本人健康病史，再生成健康管理评估报告。'};
  return {route,available:true,label:'生成综合分析',description:'本人基线已提交。打开生成页面，由用户点击按钮生成客户自测报告。保存后本人可直接查看。不重复填写问卷。'};
 }
 const item=WENKANG_ENTRIES.find(item=>item.route===route);
 if(!item)throw Error('当前功能入口不存在。');
 if(item.requiresProfile&&!profile)return {route:'intake',label:'开始建档',name:item.label,description:'先建立本人基本档案，再返回办理'+item.label+'。',action:'open_profile',available:true};
 return {route:item.route,label:item.route==='intake'?(profile?'查看基本资料':'开始建档'):item.route==='questionnaire'&&baseline?.has_draft?'继续填写':item.label,name:item.label,
  description:item.description,available:true,...(item.route==='intake'?{action:'open_profile'}:item.route==='questionnaire'?{action:'open_baseline'}:{})};
}
