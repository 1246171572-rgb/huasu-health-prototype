// Navigation destinations and bottom-only product notes. No business writes.
import {getTemplate} from './archive-indicator-config-model.mjs';
import {getPcOperationRequirement,pcOperationRequirementParent,pcOperationRequirementLinks} from './pc-operation-requirements.mjs';

const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const pathOf=route=>String(route||'').split('?')[0];
const note=(title,paragraphs,links=[])=>'<section class="card pc-framework-gap pc-requirement-notes" data-pc-requirement-note><h2>待实现：'+escape(title)+'</h2>'+paragraphs.map(text=>'<p>'+escape(text)+'</p>').join('')+(links.length?'<div class="inline-actions">'+links.map(([label,href])=>'<a class="text-button" href="#'+escape(href)+'">'+escape(label)+'</a>').join('')+'</div>':'')+'</section>';
const templateContext=route=>{
 route=pcOperationRequirementParent(route)||route;
 const [path,query='']=route.split('?'),parts=path.split('/');
 const id=new URLSearchParams(query).get('template')||(parts[0]==='archive-config'&&parts[1]==='templates'?parts[2]:'');
 const template=id?getTemplate(id):null;
 return {id:template?.id||'',template};
};
const templateLinks=route=>{
 const {id}=templateContext(route),query=id?'?template='+encodeURIComponent(id):'';
 return [['默认执行与随访计划需求','archive-config/services/plans'+query],['默认服务流程需求','archive-config/services/flows'+query]];
};
const standardRule='两类默认计划必须属于具体标准方案和版本。个人方案沿用默认安排或经健康管家微调后，都须真人健管师确认才执行；个人调整不改变共用标准，也不影响其他客户。';

export const PC_REQUIREMENT_PAGES={
 'archive-config/services/tiers':{
  title:'服务档位',paragraphs:[
   '有配置权限的工作人员维护服务档位名称、对客名称、说明、顺序和启停状态，供标准方案选用。服务档位与病种分型分别管理。',
   '需要提供新增、编辑、排序和启停；保存后供适用的标准方案及个人安排引用。当前缺少档位维护和引用功能。'
  ]},
 'archive-config/services/stages':{
  title:'管理阶段',paragraphs:[
   '有配置权限的工作人员维护阶段名称、顺序、持续时间、服务重点和启停状态，供标准方案安排执行与随访。具体时间沿已确认资料，不固定套用旧示例。',
   '需要新增、编辑并将阶段用于具体标准方案。个人管理周期采用确认后的安排；当前缺少阶段配置与计划的关联。'
  ]},
 'archive-config/services/plans':{
  title:'执行与随访安排',paragraphs:[
   '配置人员先选择具体标准方案及版本，分别维护默认执行计划和默认随访计划。显示适用病种、服务档位、阶段、记录项、内容、时间、频次、方式和负责人。',
   '需要按该标准方案新增、调整及保存两类默认计划，并查看此前版本；已有服务包在标准方案内关联。不能只留一项频次，也不能建成与标准方案无关的另一套计划。',
   standardRule,
   '当前只提供此需求页面；默认计划编辑、个人继承、微调、确认及任务生成均待实现。'
  ],templateBound:true},
 'archive-config/services/flows':{
  title:'服务流程',paragraphs:[
   '配置人员为具体标准方案组织默认执行和随访节点。查看节点名称、阶段、适用档位、相对日期或已有触发条件、时间、内容、接收对象、可见范围和负责人。',
   '需要新增、调整、复制及停用节点，并与该标准方案的执行计划、随访计划关联。客户采用后形成本人及本次周期的安排，实际完成另记。',
   standardRule,
   '当前缺少节点维护及两类计划的关联，不把默认节点显示为已经完成的服务。'
  ],templateBound:true},
 'archive-config/services/team':{
  title:'服务团队',paragraphs:[
   '工作人员维护真人非医疗服务成员的姓名、岗位、职责、服务时间、联系渠道和对客展示范围，供标准方案安排责任岗位、个人方案确定实际人员。',
   '需要编辑成员、分配服务责任并查看当前负责客户。医生仅衔接外部院方真人，不配置我方诊疗岗位。当前缺少成员维护及计划责任人的关联。'
  ]},
 'archive-config/services/reports':{
  title:'报告交付规则',paragraphs:[
   '配置人员在标准方案中设置周报、阶段报告的内容范围、交付节点、渠道、负责人及文字或语音讲解安排。',
   '生成内容先作为待审核稿，由真人健管师点评并确认后交付。实际交付记录在客户本次周期的评估详情查看；当前缺少规则编辑与实际报告的关联。'
  ],templateBound:true},
 'archive-config/services/external':{
  title:'外部健康服务入口',paragraphs:[
   '工作人员维护外部健康服务的提供方、入口名称、地址、启停状态、服务说明和适用范围，供患者按需要前往。',
   '需要新增、编辑、检查可用性及停用入口。医学判断只能转到院方自己的系统，由外部真人医生接手；缺少真实入口时如实提示，不显示已经转接或接手。',
   '当前缺少入口配置维护；合作关系不代表可以直接传送客户健康资料。'
  ]},
 'operations/games':{
  title:'互动游戏配置',paragraphs:[
   '运营人员维护已有小游戏的名称、介绍、内容、适用入口、显示或隐藏状态及关联的已有活动规则。',
   '需要编辑、预览及启停游戏，让患者进入对应互动内容。实际参与结果在“阅读与互动记录”查看，积分奖励沿已确认规则；当前缺少配置和操作。'
  ]},
 'operations/sharing':{
  title:'分享素材',paragraphs:[
   '运营人员维护公共分享图文、封面、适用入口、内容版本和展示状态，复用已有内容素材，不另建重复内容库。',
   '需要编辑、预览及启停。个人进步卡只引用本人选择公开的内容与确认版本；公开范围和访问期限沿已确认规则。当前缺少素材维护及公开内容预览。'
  ]},
 'operations/participation':{
  title:'阅读与互动记录',paragraphs:[
   '运营人员按客户、内容和日期查询阅读、观看、收藏、游戏参与、实际结果及内容反馈，显示时间、来源和对应内容版本。',
   '需要打开当次记录并处理内容反馈。查看、完成及奖励分别表达；执行困难或计划改期交“方案执行”办理。当前缺少记录查询和反馈处理。'
  ]}
};

export function renderPcRequirementPage(route){
 const operation=getPcOperationRequirement(route),page=operation||PC_REQUIREMENT_PAGES[pathOf(route)];if(!page)return null;
 const {id,template}=templateContext(route);
 const context=page.templateBound||operation&&template?[template?'当前查看的标准方案：'+template.name+'，版本：'+(template.version||'待核对')+'。':'需要从标准模板选择具体方案和版本后，维护与其对应的安排。']:[];
 const links=operation?[['返回所属业务页面',pcOperationRequirementParent(route)]]:[...pcOperationRequirementLinks(route),...(page.templateBound?[['查看对应标准模板',id?'archive-config/templates/'+encodeURIComponent(id):'archive-config/templates']]:[])];
 return '<div class="pc-requirement-page"><div class="pc-title"><h1>'+escape(page.title)+'</h1></div>'+note(page.title,[...context,...page.paragraphs],links)+'</div>';
}

const personalPlan=[
 '完整个人方案由按病种归集的方案内容、个人执行计划和个人随访计划组成，两类计划均属于本人及本次管理周期。',
 '执行与随访计划采用标准方案的默认安排。无需调整时沿用；需要调整时，由健康管家只微调此人的内容、时间或频次，均须真人健管师确认后执行。',
 '需要查看标准来源、默认安排、个人微调、确认人、确认时间和历史版本；患者执行与健管师随访使用同一确认结果。个人调整不回写共用标准，实际记录分别保留。',
 '逐次非医疗服务排期需关联本人计划、已购权益和实际服务。当前缺少两类个人计划的完整呈现与办理，不表示现有确认按钮已经完成这些功能。'
];

const operationNotes={
 'operations/education-push':['教育内容推送与历史',['按客户及本次方案查看教育内容、版本、推送时间和实际状态；需要选用已有素材并查看推送结果。当前缺少实际推送及本人推送历史的办理。']],
 'operations/signins':['签到历史查询',['按客户和日期查询签到日期、时间、来源及对应积分变动，打开记录查看当次事实。当前缺少实际签到历史的查询，签到不代表方案任务完成。']],
 'operations/points':['积分变动流水查询',['按客户查看获得或消耗积分的时间、数量、活动来源和对应事项，打开来源记录核对。当前缺少本人真实积分流水的关联与查询，不作为现金商城支付记录。']],
 'operations/point-rules':['积分规则维护',['查看适用活动、已有条件、奖励或消耗数量、生效时间、版本及状态，并维护已经确认的规则。当前缺少规则编辑及生效办理，具体分值与条件不能由示例推定。']],
 'operations/redemption':['积分换购记录与交付',['查看本人的换购项目、数量、消耗积分、对应流水、领取或交付结果，打开同一次换购核对进展。当前缺少实际换购及交付记录的完整查询，不能用现金订单替代。']],
 'operations/redemption-config':['积分换购项目配置',['查看已有换购商品及规格、数量、所需积分、有效期和状态，并维护已确认的换购项目。当前缺少配置编辑与启用办理，不自行指定积分价格。']],
 'operations/lottery':['抽奖配置维护',['查看积分消耗、已有次数条件、奖项、关联商城券或权益、数量、有效期及版本，并维护已确认的活动。当前缺少配置办理；奖项机会与消耗规则仍沿确认依据，不从示例补造。']],
 'operations/lottery-records':['抽奖结果与奖品去向',['按客户查看逐次抽奖时间、消耗积分、实际结果、奖品和券或权益去向，并打开对应发放记录。当前缺少逐次记录与实际发放结果的关联，中奖不生成购买订单。']]
};

export function appendPcRequirementNotes(root,route){
 const host=root?.querySelector?.('.pc-content');if(!host||host.querySelector('[data-pc-requirement-note]'))return;
 const path=pathOf(route),parts=path.split('/'),items=[];
 const add=(title,paragraphs,links=[])=>items.push(note(title,paragraphs,links));
 if(path==='clients')add('客户服务安排与个人资料承接',[
  '客户服务档位、阶段、负责健管师、家庭及已有问答在单个客户详情维护或查询。患者账号姓名、性别、本人电话在该客户的基本信息内维护，与专业档案分开；不另设患者账号菜单。'
 ]);
 if(parts[0]==='client'&&parts[2]==='details')add('账号基本资料与本人授权',[
  '在本人的基本信息中查看并维护账号姓名、性别、本人电话及账号关联，专业档案仍沿现有表单维护；当前缺少账号基本资料的独立编辑能力。',
  '授权请求在患者本人授权入口送达并由本人确认，工作人员查看实际结果，不能代替本人同意。'
 ]);
 if(parts[0]==='client'&&(!parts[2]||parts[2]==='overview'))add('个人服务档位、阶段和责任人',[
  '查看此人的服务档位、当前阶段、负责健管师和本次周期，按权限调整并保留记录。持续管理的入组、出组均由真人健管师后台确认；购买或完成一次服务不自动入组。当前缺少完整的分配及周期办理。'
 ]);
 if(parts[0]==='client'&&parts[2]==='framework'){
  if(parts[3]==='family')add('家庭人数与名单维护',['真人健管师维护此人的家庭人数和成员名单，患者只查看已确认的本人家庭信息。当前缺少名单维护；不增加家庭活动、相册、邀请或其他成员健康资料展示。']);
  if(parts[3]==='team')add('本人服务团队与已有问答',['查看本人对应的真人团队及已有AI健康管家问答，按时间回看原文、语音转写及来源。当前缺少完整问答记录的查询，不把旧记录展示说成已能开展新的真人或AI通话。']);
  if(parts[3]==='devices')add('指标长期记录与来源趋势',['选择本人已有指标，查看历次值、单位、实际日期、设备或报告来源及趋势，保留原始基线。当前缺少完整的逐指标历史与趋势查看，不能拿当前值补历史。']);
  if(parts[3]==='reports')add('原报告录入、分类与核对',['需要按机器人、舌诊及其他已有资料分类，按日期查询原件、来源及本轮基线汇总。工作人员录入报告名称、日期、来源和原文，核对适用的提取值；当前缺少完整办理，不能用普通基线填写或只读原件替代。']);
 }
 if(parts[0]==='client'&&parts[2]==='conditions')add('指标历史与来源趋势',['查看本人已有指标的历次值、实际日期、单位和资料来源，并按时间看趋势。当前缺少完整历史展示，仍沿原指标定义，不另加健康指标。']);
 if(path==='reports')add('报告资料处理',['这里只承接待核对、需补充或需处理的资料提醒，不作为全部报告目录。需要进入原报告办理录入与核对，再按真实结果结束或保留提醒；全部原件和历次结果在该客户报告详情查询。']);
 if(path==='work/contacts')add('真人联系请求承接',['AI健康管家先接待，需要真人时将请求优先交给此人已有的真人健康管家。工作人员记录接手、实际联系和后续安排，患者查看同一请求结果；当前缺少完整流转，已发送或已答应不等于已接通。']);
 if(path==='operations/content')add('内容与教育素材维护',['运营人员编辑图文、视频及教育素材，选用适用内容并预览、发布或停用，保留内容版本。公共素材在此复用；个人餐照或执行记录的点评回到本人任务或随访，不混入公共内容。当前缺少编辑与发布办理。']);
 if(operationNotes[path])add(...operationNotes[path]);
 if(path==='execution/patients')add('个人执行计划与实际完成',['按客户及本次周期查看已确认的个人执行计划、应做事项、实际提交、完成情况和困难反馈。需要打开当次事项，区分填写、实际执行和仅查看；当前缺少与完整个人计划的关联及困难处理。']);
 if(parts[0]==='followups')add('随访联系、改期与反馈处理',[
  '健管师依据已确认的个人随访计划，查看本次应联系内容和上次约定；记录实际联系、执行困难、本人感受、下次日期及方式。同次多项跟进应能一起办理。',
  '需要登记未接通、客户改期、重新联系日期及原因，不能算作完成随访。非医疗服务需求可协调人员和时间，并保留处理结果；当前缺少这些完整办理及历史接续。'
 ]);
 if(path==='care/plan'||path.startsWith('care/record/')||(parts[0]==='client'&&parts[2]==='plan'))add('个人方案、执行计划与随访计划',personalPlan);
 if(path==='assessments'||path.startsWith('assessments/record/')||(parts[0]==='client'&&parts[2]==='assessment'))add('周期评估、周报与阶段报告',[
  '在客户对应周期中查看周报、阶段报告、原始依据、点评、真人确认版本及实际交付时间和渠道。需要整理待审核内容、点评确认，并登记文字或语音讲解的交付结果。',
  '评估后继续、调整或结束本轮管理分别处理；结束仍须真人健管师确认出组。当前缺少完整的报告办理及交付记录，不用工作台提醒替代报告历史，不自行生成未确认评分。'
 ]);
 if(path.startsWith('archive-config/templates')&&!path.endsWith('/preview'))add('标准方案中的默认计划',[
  '每份标准方案除按病种归集的方案内容及适用服务包外，还要配置默认执行计划和默认随访计划，明确适用服务档位、阶段、内容、时间、频次及负责人。',
  standardRule,
  '当前模板字段、表单和预览继续使用；两类默认计划与流程节点的编辑及关联待实现。下方入口仅查看对应需求。'
 ],templateLinks(route));
 if(path==='commerce/categories')add('商品类型与患者商城栏目对应',['查看已有商品类型对应的患者商城栏目，并维护原有栏目对应关系，保存后供两端展示。当前缺少对应栏目维护，不改变已有商品与图片。']);
 if(path==='commerce/products'||path==='commerce/packages')add('服务规格与外部商城入口',[
  '适用的非医疗服务规格需要维护原有服务次数和有效天数，保存后供对应权益使用。当前编辑页无法完整查看并修改这两项。',
  '在已有商品与服务配置中维护外部商城入口名称、地址、启停和使用说明。缺真实地址时明确说明；医疗级购买及履约在院方自己的系统办理，当前缺少入口维护。'
 ]);
 if(path==='commerce/coupons'||(parts[0]==='client'&&['orders','appointments'].includes(parts[2])))add('非医疗权益逐次服务记录',['查看同一权益每次实际服务的时间、执行人员、内容和次数，与总次数、已用及剩余对应。需要按既有规则办理使用确认并回看结果；当前缺少完整逐次办理，查看、预约和取消均不直接扣次，医疗核销由院方承载。']);
 if(parts[0]==='stores'&&!path.endsWith('/inventory'))add('预约详情的实际服务关联',['预约详情需要显示实际服务时间、执行人员、完成内容及对应的同一权益使用记录。工作人员登记真实服务后，客户与门店查看同一结果；当前缺少这部分关联，到店或离店不直接代替服务使用确认。']);
 const operations=pcOperationRequirementLinks(route);
 if(operations.length)add('相关操作界面',['以下操作界面尚未完整提供，可分别进入查看业务、主要信息和办理结果要求。'],operations);
 if(items.length)host.insertAdjacentHTML('beforeend',items.join(''));
}

let modalObserver;
export function observePcRequirementModals(){
 const root=document.querySelector('#modal-root');if(!root||modalObserver)return;
 const append=()=>{
  const host=root.querySelector('.modal-content');if(!host||host.querySelector('[data-pc-requirement-note]'))return;
  const route=location.hash.slice(1),path=pathOf(route),form=host.querySelector('form[data-form]'),name=form?.dataset.form;
  let content='';
  if(name==='a-commerce-catalog-product')content=note('服务规格的缺项',['适用的非医疗服务规格还需维护原有服务次数及有效天数。当前编辑窗口未完整呈现这两项，后续保存需用于对应权益；本轮不修改原值。']);
  else if(name==='w-pc-care-confirm')content=note('个人计划与周期报告的后续办理',form.querySelector('[name="kind"]')?.value==='plan'?personalPlan:['当前确认内容之外，还需查看本周期报告、原依据、点评、确认版本及交付记录。报告办理和实际交付关联待实现，不自行补造评分。']);
  else if(name==='w-pc-archive-record'&&path.startsWith('followups/'))content=note('随访联系的缺项',['还需记录同次实际联系、未接通或改期原因、下次日期及方式，并关联本人确认后的随访计划。当前填写表不等于这些联系办理已完成。']);
  else if(host.querySelector('.pc-store-detail'))content=note('本次预约的实际服务',['预约详情还需显示实际服务时间、执行人员、完成内容及同一权益使用记录。当前缺少完整关联，到店或离店不直接等于扣次。']);
  if(content)host.insertAdjacentHTML('beforeend',content);
 };
 modalObserver=new MutationObserver(append);modalObserver.observe(root,{childList:true,subtree:true});append();
}
