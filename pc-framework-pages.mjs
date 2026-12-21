import {businessTable,executionTable} from './pc-business-list-pages.mjs';
import {renderPcClientDeviceBindings} from './pc-device-pages.mjs';
import {renderPcClientWorkspaceHeader,renderPcClientWorkspaceTabs} from './pc-client-workspace.mjs';
// PC layout placeholders. These views do not create or update business records.
const e=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const pathOf=route=>String(route||'').replace(/^#/,'').split('?')[0].replace(/\/+$/,'');
const clientHref=(id,tab='overview')=>'#client/'+encodeURIComponent(id)+'/'+tab;
const gap=(id,label,source,detail,route)=>({id,label,source,detail,route,status:'missing'});

export const PC_FRAMEWORK_RESPONSIBILITIES=[
 gap('conversation','完整对话／通话文字','五模块共用AI健康管家／我的服务团队','待实现按本人查询同一对话中的完整文字及语音通话转写，保留时间与来源。','client/:id/framework/team'),
 gap('patient_execution','患者执行记录','打卡／今日待办','待实现按客户、个人方案和本次管理周期查询患者提交结果及实际完成记录。','execution/patients'),
 gap('daily_link','每日执行关联','养护／本人个人方案、打卡／今日待办','待实现将本人方案中的采集要求、提交时间和频次关联到每日待办及执行记录。','care/plan'),
 gap('medical_reminder','复查到院提醒与完成','养护／用药提醒','待实现记录外部真人医生已有的明确复查及到院安排和实际完成情况。已查看提醒不等于实际完成。','client/:id/plan'),
 gap('score_history','本人评分历史与状态','我的／健康总览、晒晒我的进步','待实现按客户和管理周期查询已有评分历史、采用版本、确认状态及更新时间，供总览与分享引用。','assessments'),
 gap('rights_time','逐次使用时间','养护／已购包与权益、我的／订单与服务','待实现查询每项非医疗权益的逐次实际服务时间，与已有总次数、已用及剩余次数对应。','client/:id/orders'),
 gap('prize_rights','中奖权益归属','打卡／本人抽奖结果、我的／订单与服务','待实现查询中奖券或权益对应的客户、奖项和来源；中奖发券不生成购买订单。','client/:id/orders'),
 gap('rights_appointment','权益与预约关联','养护／已购服务安排、我的／订单与服务','待实现将同一项非医疗权益关联本人预约及实际使用记录，不因查询扣次。','client/:id/appointments'),
 gap('next_service','下次服务安排','养护／个人方案与方案进度','待实现查看真人健管师安排的下次非医疗服务时间，并与权益及预约共用同一条记录。','client/:id/appointments'),
 gap('patient_account','患者账号关联','我的／顶部个人资料及注册、登录、退出','待实现患者账号列表、本人基本资料与客户档案关联。工作人员账号仍在系统配置管理。','client-admin/accounts'),
 gap('family_admin','家庭人数与名单','我的／我的家庭','待实现由真人健管师维护家庭人数、名单及所属客户关系；患者端只查看。','client-admin/families'),
 gap('binding_admin','客户设备绑定','我的／绑定设备、问康／智能检测','待实现从平台合作目录选择设备，按客户维护编号、型号和绑定关系；检测结果归本人档案。','client-admin/devices'),
 gap('sign_admin','签到历史查询','打卡／历史打卡','待实现按客户、年、月或时间范围查询签到日期及天数；签到状态与方案待办完成状态分开。','operations/signins'),
 gap('points_admin','积分账户与流水','我的／我的积分、打卡／总积分','待实现按客户查询积分账户及时间、数量、来源明细；积分不作普通商城支付。','operations/points'),
 gap('lottery_admin','累计与逐次抽奖结果','打卡／幸运抽奖、我的／积分与权益','待实现按客户查询累计抽奖次数、逐次结果及积分、实物、体验券或权益去向。','operations/lottery-records'),
 gap('reading_admin','阅读观看与收藏查询','养护／健康教育、我的／记录与收藏','待实现按客户与内容查询阅读、观看状态及历史、本人收藏，与教育和福利共用内容记录。','operations/content'),
 gap('authorization','授权发起与结果','我的／隐私与授权','待实现向本人发起授权请求并查询本人完成结果；后台不得代本人同意。','client-admin/authorizations'),
 gap('extraction','指标提取关联','问康／上传报告、我的／我的报告','待实现将报告原件关联已配置且适用的指标提取结果，不自动新增健康字段。','reports'),
 gap('result_history','历次结果查询','问康／检测结果历史、我的／重点指标趋势','待实现按客户、日期和来源查询历次检测结果，保留原始基线及已有记录。','reports'),
 gap('third_values','第三方数值与版本','问康／体质检测、中医舌诊','待实现查询第三方报告对应数值、检测时间、来源和当时版本；未确认对应的项目独立保留。','reports'),
 gap('partner_stop','合作停用留史','问康／第三方检测报告与结果历史','待实现第三方合作停用后停止接收新增数据，保留既有报告、字段含义、数值及来源版本。','reports'),
 gap('record_class','执行／随访分类查询','打卡／患者执行记录、养护／随访','待实现区分患者提交与健康管家／健管师主动随访，按同一客户、个人方案及管理周期关联查询。','followups'),
 gap('progress_admin','方案进度','养护／我的方案进度','待实现查询本人方案周期、起止日期、上次与下次随访及实际完成事项，不新增依从性评分。','care/plan'),
 gap('service_schedule','逐次服务安排','养护／本人个人方案与已购包','待实现按非医疗权益逐次安排服务时间，并关联实际服务记录。医疗级服务仅衔接外部院方。','care/plan'),
 gap('rec_admin','三类推荐与已购排除','问康／主推产品与服务','待实现有健康资料未购、无资料通用及已有购买客户的推荐管理，并排除已购项目；沿用已确认的非医疗商品规则。','commerce/products'),
 gap('kairuisi_admin','凯瑞斯图文商品关联','问康／凯瑞斯检测','待实现检测项目图文与对应试剂盒商品关联，复用商城已有单品，不把项目介绍展示为检测报告。','commerce/products'),
 gap('all_devices','完整合作设备目录','问康／智能检测、我的／绑定设备','待实现完整合作设备类型、厂商型号、接口及接收指标配置，按合作项目管理启停；供智能检测、商品关联及客户绑定共用。检测结果复用本人统一指标，不按设备重复定义指标。','device-management/config'),
 gap('benefit_config','福利与教育内容配置','打卡／日常福利、养护／健康教育','待实现五类福利的项目数量、图文、视频、小游戏和问卷等内容配置及上架；教育共用素材。测一测细则待明确。','operations/content'),
 gap('push_config','教育内容推送','养护／健康教育','待实现按本人已有教育安排推送图文或视频，查询推送状态及历史，不新增学习考核或课程运营。','operations/education-push'),
 gap('reward_rules','积分奖励消耗规则','打卡／签到、日常福利、幸运抽奖','待实现已讨论活动的积分奖励条件、数量及消耗配置；正式计算和发放细则仍待确认。','operations/point-rules'),
 gap('redeem_owner','积分换购归属','商城／积分换购、我的／我的积分','待实现鸡蛋、粮油米面等生活用品换购项目和记录管理，明确积分消耗与领取归属；积分不支付普通商城商品。','operations/redemption'),
 gap('lottery_config','抽奖配置','打卡／幸运抽奖','待实现积分消耗、可抽次数及奖项配置。券和单品权益引用商城配置，不在此另定义券，不生成中奖购买订单。','operations/lottery'),
 {id:'request_unknown',label:'真人请求流转',source:'五模块共用AI健康管家／联系真人管家',detail:'待核实新按钮请求是否对应本人真人管家及实际流转状态；保留现有联系意愿，不将请求已发送表述为真人已接通。',route:'work/contacts',status:'unknown'},
 {id:'accompany_unknown',label:'非医疗陪诊次数关联',source:'商城／陪诊、我的／陪诊入口',detail:'待明确具体服务性质及既有购买次数、预约和逐次使用的对应关系。医疗级陪诊仍由外部院方下单和履约。',route:'commerce/orders',status:'unknown'},
 {id:'beans_unknown',label:'外部健康豆来源',source:'商城／健康豆余额、我的／顶部健康豆',detail:'待核实外部商城余额来源及本人对应关系；仅展示已核实的外部余额，不建立本地健康豆账本。',route:'commerce/products',status:'unknown'}
];
const byId=id=>PC_FRAMEWORK_RESPONSIBILITIES.find(item=>item.id===id);
const definitions=[
 ['client-admin/accounts','患者账号管理','我的／顶部个人资料及注册、登录、退出','患者账号与客户本人资料关联',['patient_account']],
 ['client-admin/families','家庭成员管理','我的／我的家庭','家庭人数、名单及客户关系维护',['family_admin']],
 ['client-admin/devices','客户设备绑定','我的／绑定设备、问康／智能检测','客户设备编号、型号及绑定管理',['binding_admin']],
 ['client-admin/authorizations','授权管理','我的／隐私与授权','授权发起及本人完成结果查询',['authorization']],
 ['execution/patients','患者执行情况','打卡／今日待办、养护／方案进度','患者提交结果及实际执行情况查询',['patient_execution','daily_link','record_class']],
 ['commerce/coupons','权益券管理','打卡／中奖体验券、我的／订单与服务','非医疗权益券、领用券及领用使用记录管理',[]],
 ['operations/content','内容管理','打卡／日常福利、养护／健康教育、我的／记录与收藏','福利教育素材配置及阅读收藏查询',['benefit_config','reading_admin']],
 ['operations/education-push','教育内容推送','养护／健康教育','本人教育内容推送及历史查询',['push_config']],
 ['operations/signins','签到记录','打卡／历史打卡','客户签到日期及天数查询',['sign_admin']],
 ['operations/points','积分变动记录','我的／我的积分','客户积分账户及流水查询',['points_admin']],
 ['operations/point-rules','积分规则','打卡／签到与日常福利、幸运抽奖','积分奖励与消耗规则配置',['reward_rules']],
 ['operations/redemption','积分换购记录','商城／积分换购、我的／我的积分','生活用品换购项目及记录管理',['redeem_owner']],
 ['operations/lottery','抽奖配置','打卡／幸运抽奖','积分消耗、次数与奖项配置',['lottery_config']],
 ['operations/lottery-records','抽奖记录','打卡／本人抽奖结果、我的／积分与权益','累计及逐次抽奖结果查询',['lottery_admin','prize_rights']]
];
export const PC_FRAMEWORK_PAGES=definitions.map(([route,title,source,feature,ids])=>({route,title,source,feature,ids}));

function notice(item){
 const pending=item.status==='unknown';
 return '<section class="card pc-framework-notice '+(pending?'pc-framework-pending':'pc-framework-gap')+'" data-preserve-source data-framework-gap="'+e(item.id)+'" data-ui-detail style="color:'+(pending?'#946200':'#c45656')+'"><h3>'+(pending?e(item.label)+'：待核实／待明确':'待实现：'+e(item.label))+'</h3><p>承接患者端'+e(item.source)+'。</p><p>'+e(item.detail)+'</p></section>';
}
const notices=ids=>ids.map(id=>notice(byId(id))).join('');

function inlineNotices(ids){
 const items=ids.map(byId).filter(Boolean);
 return '<div class="table-wrap pc-inline-pending"><table data-ui-detail><thead><tr>'+items.map(item=>'<th data-framework-gap="'+e(item.id)+'" class="'+(item.status==='unknown'?'pc-unverified':'pc-pending')+'">'+e(item.label)+'</th>').join('')+'</tr></thead><tbody><tr>'+items.map(item=>'<td class="'+(item.status==='unknown'?'pc-unverified':'pc-pending')+'">'+(item.status==='unknown'?'待核':'待实现')+'</td>').join('')+'</tr></tbody></table></div>';
}
function clientAccountDetails(p){
 return businessTable('本人账号与授权',['客户编号','已有本人电话',{label:'患者账号关联',gap:'patient_account'},'原资料授权标记',{label:'授权请求与结果',gap:'authorization'}],[{id:p.id+'-account-reference',cells:[e(p.id),e(p.phone||'—'),'<span class="pc-pending">待实现</span>',p.consent===true?'原记录：有':p.consent===false?'原记录：无':'—','<span class="pc-pending">待实现</span>']}],'client-account-reference-'+p.id);
}
const title=text=>'<div class="pc-title"><h1>'+e(text)+'</h1></div>';
function placeholder(definition,showTitle=true){
 const extra=definition.route==='commerce/coupons'?'<p>待实现非医疗单品或服务关联、次数、有效期、领用及使用记录。积分抽奖只引用此处配置的券；不扩展优惠营销。医疗级券及核销由外部院方承载。</p>':'';
 return '<div class="pc-framework-page" data-preserve-source data-framework-page="'+e(definition.route)+'">'+(showTitle?title(definition.title):'')+'<section class="card pc-framework-gap" data-ui-detail style="color:#c45656"><h2>'+e(definition.title)+'</h2><p>此页面承接患者端'+e(definition.source)+'页面的'+e(definition.feature)+'功能，待开发。</p>'+extra+'</section>'+notices(definition.ids)+'</div>';
}
function contactPage(patients){
 const rows=patients.flatMap(p=>(p.serviceMessages||[]).map(message=>({p,message}))).sort((a,b)=>String(b.message.date||'').localeCompare(String(a.message.date||'')));
 return '<div class="pc-framework-page" data-preserve-source>'+title('真人联系请求')+'<section class="card pc-list-section"><div class="pc-list-toolbar"><h2>已有患者联系意愿</h2><span class="small">现有记录 · 不表示真人已接通</span></div><div class="table-wrap"><table class="pc-standard-list" data-ui-list="framework-contacts"><thead><tr><th>客户</th><th>本人原话</th><th>记录日期</th><th>已有状态</th><th data-ui-operation>操作</th></tr></thead><tbody>'+(rows.length?rows.map(({p,message},index)=>'<tr data-row-key="'+e(p.id+'-'+(message.id||index))+'"><td>'+e(p.name||p.id)+'</td><td>'+e(message.text||'—')+'</td><td>'+e(message.date||'—')+'</td><td>'+e(message.status||'—')+'</td><td data-ui-operation><a class="text-button" href="'+clientHref(p.id)+'">查看客户档案</a></td></tr>').join(''):'<tr><td colspan="5" class="empty">暂无已有联系意愿记录</td></tr>')+'</tbody></table></div></section>'+notice(byId('request_unknown'))+'</div>';
}
const detailDefinitions={
 reports:{title:'报告附件',source:'问康／上传报告和检测结果、我的／我的报告',feature:'本人报告、提取关联及历次结果查询',ids:['extraction','result_history','third_values','partner_stop']},
 execution:{title:'打卡与执行记录',source:'打卡／历史打卡及今日待办、我的／记录与收藏',feature:'本人签到、患者执行及阅读收藏记录查询',ids:['sign_admin','patient_execution','reading_admin']},
 devices:{title:'设备与检测',source:'问康／智能检测、我的／绑定设备及重点指标趋势',feature:'本人绑定设备、检测记录、指标趋势和第三方资料查询',ids:['binding_admin','result_history','third_values','partner_stop']},
 points:{title:'积分',source:'我的／我的积分、商城／积分换购、打卡／幸运抽奖',feature:'本人积分流水、换购及累计逐次抽奖结果查询',ids:['points_admin','redeem_owner','lottery_admin','prize_rights']},
 family:{title:'家庭',source:'我的／我的家庭',feature:'本人家庭人数及名单查询',ids:['family_admin']},
 team:{title:'服务团队',source:'我的／服务团队和五模块共用AI健康管家',feature:'本人非医疗服务团队、联系入口及完整对话文字查询',ids:['conversation']}
};
function clientContents(id,tab='details'){return renderPcClientWorkspaceTabs(id,tab);}
function clientSectionLinks(){return '';}
function existingClientContent(p,section){
 if(section==='reports'){
  const rows=(p.reports||[]).map((report,index)=>'<tr data-row-key="'+e(report.id||index)+'"><td>'+e(report.name||'—')+'</td><td>'+e(report.date||'—')+'</td><td>'+e(report.source||'来源待核对')+'</td><td>'+e(report.status||'—')+'</td><td data-ui-operation><button type="button" class="text-button" data-act="pc-client-original" data-pid="'+e(p.id)+'" data-id="'+e(report.id)+'">查看原件</button></td></tr>').join('');
  return '<section class="card pc-list-section"><div class="pc-list-toolbar"><h2>本人已有报告</h2></div><div class="table-wrap"><table class="pc-standard-list" data-ui-list="client-framework-reports"><thead><tr><th>报告名称</th><th>资料日期</th><th>来源</th><th>已有状态</th><th data-ui-operation>操作</th></tr></thead><tbody>'+(rows||'<tr><td class="empty" colspan="5">暂无已有报告</td></tr>')+'</tbody></table></div></section>'+inlineNotices(detailDefinitions.reports.ids);
 }
 if(section==='execution')return executionTable([p],false)+inlineNotices(['sign_admin','reading_admin']);
 if(section==='points')return businessTable('本人积分流水',['流水编号','时间','获得／消耗','积分数量','来源','关联事项'],[],'client-points-'+p.id,'暂无已关联的本人积分流水')+inlineNotices(detailDefinitions.points.ids);
 if(section==='family')return (p.family?businessTable('原家属访问设置',['原姓名资料','原访问开关','原访问范围'],[{id:p.id+'-family-setting',cells:[e(p.family.name||'—'),p.family.enabled===true?'开启':p.family.enabled===false?'关闭':'—',e(p.family.scope||'—')]}],'client-family-setting-'+p.id):'')+businessTable('家庭成员名单',['成员编号','成员姓名','与客户关系','维护来源','记录日期',{label:'家庭人数与名单',gap:'family_admin'}],[],'client-family-members-'+p.id,'暂无已保存的家庭成员关系；不把家属访问设置当作成员名单');
 if(section==='team')return '<section class="card" data-ui-detail><h2>本人已有服务联系</h2><p>真人健康管理师：'+e(p.manager||'未记录')+'</p><p>真人日常联系沿用企业微信服务沟通入口。</p><button type="button" class="btn secondary" data-act="pc-client-support" data-pid="'+e(p.id)+'">查看已有联系意愿</button></section>'+inlineNotices(['conversation','request_unknown']);
 return null;
}
export function renderPcFrameworkPage(route,role,db,patients=[]){
 const path=pathOf(route);
 if(path==='work/contacts')return contactPage(patients);
 const definition=PC_FRAMEWORK_PAGES.find(item=>item.route===path);
 if(definition)return placeholder(definition)+(path==='client-admin/devices'?renderPcClientDeviceBindings(patients,db,{role}):'');
 const parts=path.split('/');
 if(parts[0]==='client'&&parts[2]==='framework'){
  const p=patients.find(item=>item.id===decodeURIComponent(parts[1]||'')),def=detailDefinitions[parts[3]];
  if(!p)return '<section class="card empty">客户不在当前服务范围</section>';
  if(!def)return null;
  return '<div class="pc-client-archive pc-framework-page pc-client-workspace" data-preserve-source>'+renderPcClientWorkspaceHeader(p,'framework/'+parts[3])+'<div class="pc-client-workspace-body">'+(parts[3]==='devices'?renderPcClientDeviceBindings(patients,db,{patientId:p.id,role})+inlineNotices(def.ids):existingClientContent(p,parts[3])||inlineNotices(def.ids))+'</div></div>';
 }
 return null;
}
function appendAfter(host,ids){
 const content=host.closest('.pc-content'),selected=ids.filter(id=>!content?.querySelector('[data-framework-gap="'+id+'"]'));
 if(!selected.length)return;
 const table=content?.querySelector('.pc-standard-list:not([data-ui-detail])');
 if(table?.tHead?.rows[0]){
  const operationIndex=[...table.tHead.rows[0].cells].findIndex(cell=>cell.textContent.trim()==='操作');if(operationIndex>=0){table.tHead.rows[0].cells[operationIndex].setAttribute('data-ui-operation','');for(const row of table.tBodies[0]?.rows||[])if(row.cells.length>operationIndex)row.cells[operationIndex].setAttribute('data-ui-operation','');}
  for(const id of selected){const item=byId(id),th=document.createElement('th');th.dataset.frameworkGap=id;th.style.width='260px';th.className=item.status==='unknown'?'pc-unverified':'pc-pending';th.textContent=item.label+'（'+(item.status==='unknown'?'待核':'待实现')+'）';table.tHead.rows[0].insertBefore(th,table.tHead.rows[0].querySelector('[data-ui-operation]'));for(const row of table.tBodies[0]?.rows||[]){if(row.cells.length===1&&row.cells[0].colSpan>1){row.cells[0].colSpan++;continue;}const td=document.createElement('td');td.className=th.className;td.textContent=item.status==='unknown'?'待核':'待实现';row.insertBefore(td,row.querySelector('[data-ui-operation]'));}}
  table.style.minWidth=Math.max(parseFloat(table.style.minWidth)||720,(table.tHead.rows[0].cells.length-selected.length)*150+selected.length*260)+'px';
 }else host.insertAdjacentHTML('afterend',inlineNotices(selected));
}
export function enhancePcFrameworkModules(root,route,patients=[]){
 const content=root?.querySelector?.('.pc-content');if(!content)return;
 // Customer navigation is rendered once by the shared workspace component.
 if(pathOf(route).startsWith('client/'))return;
}
