// Missing operation screens, sourced from the eleven PC product documents.
// These destinations describe work only; they do not submit or save records.
const item=(key,parent,title,document,section,paragraphs,pattern)=>({key,parent,title,document,section,paragraphs,pattern:pattern||new RegExp('^'+parent.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$')});
export const PC_OPERATION_REQUIREMENTS=[
 item('contact-handle','work/contacts','真人请求办理','01_工作台.md','真人联系请求',['工作人员查看提出者、诉求、是否答应和实际答应者，记录接手及实际联系结果。患者与工作人员查看同一请求，后续沟通沿已有企微渠道。','当前缺少接手和回执办理，已发送、已答应与已接通分别表达。']),
 item('report-handle','reports','已有报告录入与核对','01_工作台.md','报告资料处理',['查看所选客户的原报告、名称、日期、来源和已有核对状态，核对配置中适用的提取值，并记录采用、不采用或需补充的实际结果。','处理后更新同一报告及提醒，原件和历次记录保留。当前缺少完整录入与核对办理，不以查看原件代替处理。'],/^(?:reports|client\/[^/]+\/framework\/reports)$/),
 item('client-basic','clients','本客户基本信息编辑','02_客户管理.md','客户列表',['此编辑界面属于单个客户的基本信息，维护账号姓名、性别、本人电话及本人账号关联；与专业健康档案分开。','核对本人资料后保存并返回该客户基本信息。当前缺少账号资料编辑，不另建独立患者账号管理页面。'],/^client\/[^/]+\/details$/),
 item('client-authorization','clients','本人授权请求','02_客户管理.md','客户详情从上到下与十一类内容',['在本客户基本信息中查看授权事项、对象、范围、发起时间和真实结果，向患者本人授权入口发起请求。','只有患者亲自确认才形成同意结果，工作人员不能代办同意。当前缺少请求办理及结果查询。'],/^client\/[^/]+\/details$/),
 item('client-arrangement','clients','本客户服务安排','02_客户管理.md','客户列表',['查看本客户的服务档位、阶段、负责健管师和当前管理周期，并按服务权限维护安排。','调整保留原安排、责任人和时间，供个人计划引用。当前缺少完整分配办理，不根据测量值自动分档。'],/^client\/[^/]+\/(?:overview)?$/),
 item('client-conversation','clients','已有问答记录','02_客户管理.md','客户详情从上到下与十一类内容',['按本客户和时间查看AI健康管家已有问答原文、通话转写及来源，打开同一对话的完整记录。','当前缺少完整问答查询；这里不提供尚未实现的新通话或诊疗功能。'],/^client\/[^/]+\/framework\/team$/),
 item('client-indicators','clients','指标历史与来源趋势','02_客户管理.md','客户详情从上到下与十一类内容',['选择本人已有指标，按日期查看原值、单位、实际测量时间、设备或报告来源和趋势，并可回看原资料。','当前缺少完整历史查看。原始基线和不同日期记录分别保留，不以当前值补齐旧日记录。'],/^client\/[^/]+\/(?:conditions|framework\/devices)$/),
 item('customer-points','customer-points','客户积分账户明细','02_客户管理.md','客户积分列表',['查看所选客户同一积分账户的实际变动时间、获得或消耗、数量、活动及关联事项。','当前缺少账户明细查询，未关联的账户显示未获取，不拿患者示例余额补成真实流水。']),
 item('rights-history','customer-rights','权益逐次使用记录','02_客户管理.md','客户权益列表',['查看所选非医疗收费权益的总次数、已用、剩余、有效期及每次实际使用时间、人员、来源和中奖关联。','打开同一次实际记录核对，查询不扣次。当前缺少逐次使用及中奖来源的完整关联。'],/^(?:customer-rights|commerce\/coupons|client\/[^/]+\/(?:orders|appointments))$/),
 item('education-push','operations/education-push','教育内容推送办理','03_客户运营.md','教育内容推送',['选择已有有效教育内容及版本，核对客户、已有教育安排及本次方案或周期，办理推送。','真实结果保留对象、时间和状态，失败如实记录；当前缺少实际推送与历史办理。']),
 item('signin-record','operations/signins','签到记录详情','03_客户运营.md','签到记录',['查看所选客户某天的签到日期、时间、来源及关联积分变动，按真实记录核对签到天数。','当前缺少当次签到查询，不能从方案任务完成状态生成签到记录。']),
 item('points-record','operations/points','积分变动详情','03_客户运营.md','积分变动记录',['查看所选积分变动的实际发生时间、数量、活动来源和原事项，返回该客户同一账户明细。','当前缺少流水与来源的完整关联，不另建第二份积分账户。']),
 item('redemption-record','operations/redemption','换购与领取详情','03_客户运营.md','积分换购记录',['查看本人一次换购的物品、规格、数量、实际积分消耗及状态，并进入对应积分变动和领取或交付记录。','当前缺少关联详情，重复查看不再次扣分或生成换购，失败不显示领取成功。']),
 item('lottery-record','operations/lottery-records','抽奖结果与发放详情','03_客户运营.md','抽奖记录',['查看一次抽奖的活动版本、实际时间、消耗和结果，核对对应积分、非医疗券或权益的真实去向。','当前缺少逐次结果与实际发放记录的关联，结果弹窗不代表已发奖。']),
 item('content-edit','operations/content','福利与教育素材编辑','03_客户运营.md','内容管理',['新增或编辑已有福利、教育素材，维护名称、内容类型、栏目、版本和素材，并预览适用的展示内容。','按确认的发布条件上架或停用，保留原内容版本；当前缺少编辑与发布办理，不增加学习考核。']),
 item('points-rule-edit','operations/point-rules','积分规则编辑','03_客户运营.md','积分规则',['维护已确认活动的奖励或消耗条件、积分量、生效时间、版本及状态。','核对后保存，历史变动保留当时规则；当前缺少编辑办理，未定周期、上限或重复条件不自行补造。']),
 item('redemption-edit','operations/redemption-config','换购项目编辑','03_客户运营.md','积分换购配置',['选择已有生活用品及规格，维护所需积分、数量和已有有效期，核对后保存项目配置。','当前缺少编辑办理；保存项目不生成兑换记录，也不把积分加入普通商城支付。']),
 item('lottery-edit','operations/lottery','抽奖活动编辑','03_客户运营.md','抽奖配置',['选择已有非医疗奖项、券或权益，维护活动消耗、次数条件、有效期和确认版本。','确认规则后供活动使用；当前缺少编辑办理，没有正式开奖规则时不冒充可以真实抽奖。']),
 item('execution-record','execution/patients','本人执行记录详情','04_方案执行.md','患者执行列表',['查看该事项所属客户、个人方案、管理周期、要求日期、提交时间、实际填写内容及完成情况。','需要核对当次记录并处理执行困难；当前缺少完整关联，不按姓名或最近方案猜配。']),
 item('followup-handle','followups/today','随访联系办理','04_方案执行.md','健管师跟踪随访',['查看本人确认后的随访计划、上次约定和当次应联系内容，记录实际联系、执行情况、本次结论与下次日期及方式。','未接通或客户改期需登记原因和重新联系安排；同次多项跟进可以一起记录。当前缺少完整办理，未接通不算完成。'],/^followups(?:\/(?:today|week|month|task\/[^/]+|history\/[^/]+))?$/),
 item('service-coordination','execution/patients','非医疗服务需求协调','04_方案执行.md','健管师跟踪随访',['工作人员根据客户实际需求，记录非医疗服务事项、负责人员、约定日期、处理进展与实际结果，关联本人计划。','当前缺少完整需求登记和协调记录；涉及医学判断时衔接外部真人医生。'],/^(?:execution\/patients|followups\/(?:today|task\/[^/]+))$/),
 item('personal-execution','care/plan','个人执行计划','05_健管方案.md','健管方案',['查看本客户、本次周期采用的标准方案版本，以及按病种归集的执行项目、时间、频次、记录要求和负责人。','无需调整则沿用标准默认安排，需要调整时健康管家只微调此人。两种情况均须真人健管师确认后执行，实际记录另存；当前缺少完整计划办理。'],/^(?:care\/(?:plan|record\/.+)|client\/[^/]+\/plan)$/),
 item('personal-followup','care/plan','个人随访计划','05_健管方案.md','健管方案',['查看本客户、本次周期的默认随访节点、内容、时间、方式和负责人，以及已有个人调整和确认记录。','沿用或微调后都须真人健管师确认，供实际随访办理；个人变化不修改共用标准。当前缺少完整计划与历史的呈现。'],/^(?:care\/(?:plan|record\/.+)|client\/[^/]+\/plan)$/),
 item('service-schedule','care/plan','逐次非医疗服务排期','05_健管方案.md','健管方案',['按本人的已购非医疗权益安排每次服务时间、人员、地点或方式，关联本次个人计划，并查看已有实际服务记录。','当前缺少逐次排期及执行的完整关联；排期、实际服务与权益使用分别记录，不自行规定扣次。'],/^(?:care\/(?:plan|record\/.+)|client\/[^/]+\/(?:plan|orders|appointments))$/),
 item('cycle-handle','care/plan','本轮管理周期办理','05_健管方案.md','健管方案',['查看本人的参与意愿、已确认个人方案、入组日期、计划结束日期、周期状态和实际确认人。','持续管理须真人后台确认入组，评估决定结束后须真人确认出组；购买、到期或完成任务不自动入出组。当前缺少完整办理。'],/^(?:care\/(?:plan|record\/.+)|assessments(?:\/record\/.+)?|client\/[^/]+\/(?:overview|plan|assessment))$/),
 item('cycle-report','assessments','周期报告与交付办理','06_评估管理.md','评估管理',['按本客户与管理周期查看入组、阶段、出组已有资料，整理周报或阶段报告，保留原依据、点评、确认版本和记录日期。','真人健管师确认后交付，并记录时间、渠道及文字或语音讲解结果。当前缺少完整报告办理，不补造评分或阶段结论。'],/^(?:assessments(?:\/record\/.+)?|client\/[^/]+\/assessment)$/),
 item('standard-execution','archive-config/templates','标准方案默认执行计划','07_健管档案配置.md','标准模板',['在具体标准方案及版本内，配置适用病种、服务档位、阶段、执行内容、记录项、时间、频次和责任人，关联已有适用服务包。','保存为该标准方案的默认安排，客户采用后可沿用或个人微调，均须真人健管师确认。当前缺少默认执行计划编辑，不改客户实际记录。'],/^archive-config\/(?:templates(?:\/[^/]+)?|services\/plans)$/),
 item('standard-followup','archive-config/templates','标准方案默认随访计划','07_健管档案配置.md','标准模板',['在同一标准方案及版本内，配置随访阶段与节点、内容、时间、频次、方式和负责岗位。','保存后作为个人随访计划默认来源，个人微调不反写标准。当前缺少默认随访计划编辑及关联，不能只用一项频次替代。'],/^archive-config\/(?:templates(?:\/[^/]+)?|services\/plans)$/),
 item('tier-edit','archive-config/services/tiers','服务档位编辑','07_健管档案配置.md','标准模板',['维护服务档位名称、对客名称、说明、顺序及启停，供标准方案选择适用档位。','当前缺少编辑办理；A、B、C是服务档位，不替代病种原有分型。']),
 item('stage-edit','archive-config/services/stages','管理阶段编辑','07_健管档案配置.md','标准模板',['维护阶段名称、顺序、持续时间和重点，供标准方案的执行与随访安排采用。','当前缺少编辑办理，具体天数沿确认资料，不固定套用旧示例。']),
 item('flow-edit','archive-config/services/flows','标准方案流程节点编辑','07_健管档案配置.md','标准模板',['在所选标准方案中维护节点名称、阶段、适用档位、时间、内容、方式、接收对象、可见范围和负责人。','保存后用于该标准方案的两类默认计划；当前缺少节点编辑与关联，不另建无关计划。']),
 item('team-edit','archive-config/services/team','真人非医疗服务成员编辑','07_健管档案配置.md','标准模板',['维护真人非医疗成员的姓名、岗位、职责、服务时间、联系渠道和对客展示，供计划确定责任人。','当前缺少成员维护及分配，医生仅使用外部院方系统。']),
 item('delivery-edit','archive-config/services/reports','标准方案报告交付规则编辑','07_健管档案配置.md','标准模板',['在标准方案中维护周报、阶段报告的内容范围、交付节点、渠道、负责人及讲解安排。','报告仍须真人确认，实际交付另记；当前缺少规则编辑与报告关联。']),
 item('external-health-edit','archive-config/services/external','外部健康服务入口编辑','07_健管档案配置.md','工作规则',['维护实际外部提供方、入口名称、地址、状态和服务说明，并检查可用性。','当前缺少维护办理。需要医学判断时只衔接院方自己的系统与外部真人医生，不默认传输健康资料。']),
 item('game-edit','operations/games','互动游戏编辑','03_客户运营.md','内容管理',['维护已有游戏名称、介绍、互动内容、展示入口与显示或隐藏状态，并预览实际内容。','当前缺少游戏编辑与启停，参与结果和奖励分别记录，奖励沿已确认规则。']),
 item('sharing-edit','operations/sharing','分享素材编辑','03_客户运营.md','内容管理',['复用已有公共图文和封面，维护适用入口、素材版本及展示状态，预览分享效果。','个人进步卡仍按本人选择及确认版本公开；当前缺少素材编辑，不自行扩大公开范围。']),
 item('participation-record','operations/participation','阅读与互动详情','03_客户运营.md','内容管理',['查看所选客户、内容、时间、版本、阅读或游戏参与情况、实际结果和已有反馈。','当前缺少详情查询；查看、完成与奖励分开，不把内容可见当作已经参与。']),
 item('content-feedback','operations/participation','内容反馈处理','03_客户运营.md','内容管理',['查看针对素材、阅读或游戏的已有反馈，记录回复与实际处理结果。','当前缺少反馈办理；计划执行困难和改期仍交方案执行处理。']),
 item('shop-column','commerce/categories','商品类型栏目对应维护','09_商城管理.md','商品类型',['查看PC已有商品类型及其对应的患者商城栏目，修改原有对应关系并核对两端展示。','当前缺少对应栏目维护，不改已有商品、原图或类型业务规则。']),
 item('external-shop','commerce/products','外部商城入口维护','09_商城管理.md','单品管理',['在商品与服务配置中维护真实外部商城入口名称、地址、启停和使用说明，供对应商品跳转。','当前缺少入口维护。缺地址如实提示；医疗级项目只在院方系统购买和履约。'],/^commerce\/(?:products|packages)$/),
 item('coupon-edit','commerce/coupons','非医疗券配置与领用','09_商城管理.md','权益券管理',['核对已有非医疗单品或服务、适用客户、次数、有效期及来源，维护已确认范围内的券配置和领用关联。','当前缺少完整配置与领用办理。抽奖只引用已有券，免费服务和医疗级服务不生成我方本地收费核销权益。']),
 item('store-service','stores/store-a/appointments','预约实际服务记录','10_门店管理.md','A门店',['在所选门店预约内查看客户、项目、预约及实际服务时间、执行人员、完成内容和同一权益使用记录。','需要登记真实结果并回看，当前缺少完整服务关联；到店、离店或查看预约均不直接等于扣次。'],/^stores\/store-[a-d]\/appointments$/)
];

export function getPcOperationRequirement(route){return PC_OPERATION_REQUIREMENTS.find(page=>pathOf(route)==='page-requirements/'+page.key)||null;}
function pathOf(route){return String(route||'').split('?')[0];}
export function pcOperationRequirementParent(route){
 const page=getPcOperationRequirement(route);if(!page)return null;
 const from=new URLSearchParams(String(route).split('?')[1]||'').get('from');
 return from&&page.pattern.test(pathOf(from))?from:page.parent;
}
export function pcOperationRequirementLinks(route){
 return PC_OPERATION_REQUIREMENTS.filter(page=>page.pattern.test(pathOf(route))).map(page=>['查看'+page.title+'需求','page-requirements/'+page.key+'?from='+encodeURIComponent(route)]);
}
