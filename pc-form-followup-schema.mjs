const text=value=>String(value??'').trim();
const copy=value=>JSON.parse(JSON.stringify(value));
const medicalResult=/血压|收缩压|舒张压|心率|脉率|脉搏|血糖|糖化|HbA1c|血脂|胆固醇|甘油三酯|脂蛋白|尿酸|同型半胱氨酸|肌酐|肾功能|肝功能|eGFR|检查|检验|确诊|诊断|已有疾病|并发症|共病|量表|评分|得分|体质类别|体质原结论/;
const externalOnly=/针灸|针刺|穴位|处方|治疗|调药|用法用量|用药剂量|胰岛素|药物名称|药物规格|医嘱/;

function context(form){
 const name=text(form.name),category=text(form.categoryId);
 if(category==='04')return /睡眠|作息/.test(name)?'本轮作息约定':/吸烟|饮酒|烟酒/.test(name)?'本轮烟酒约定':/饮食|营养|食品/.test(name)?'本轮饮食安排':'本轮生活安排';
 if(category==='05')return /抗阻/.test(name)?'已有抗阻活动安排':'本轮适宜活动安排';
 if(category==='06')return '本轮心理与生活支持约定';
 if(category==='07')return '本轮已选非医疗养生或服务安排';
 if(category==='08')return '外部已有用药安排';
 if(category==='09')return '本轮健康教育与技能学习';
 if(category==='10')return /随访/.test(name)?'本次随访约定':'本期已有监测记录';
 if(category==='11')return '本阶段执行回顾';
 if(category==='03')return '本阶段已确认服务安排';
 if(category==='02')return '已有基线资料';
 return '本人基本资料';
}

function details(form,field){
 const label=text(field.label),category=text(form.categoryId),topic=context(form),unit=text(field.unit);
 const period=[form.frequency,...(field.rules||[]),...(form.rules||[])].map(text).join('；').match(/近\s*\d+\s*(?:日|天|周)/)?.[0].replace(/\s/g,'')||'本期';
 const quantity=unit&&unit!=='原记录单位'?'保留原单位“'+unit+'”，':'沿用原记录口径，';
 if(externalOnly.test(label))return {
  question:'是否有外部机构或真人医生已明确的“'+label+'”资料？核对原文、来源、日期及本人反馈。',
  standard:'仅记录外部已有安排与真实反馈；存在疑问时记录需外部真人医生协助的事项。'
 };
 if(/不适|不舒服|疼痛变化|低血糖经历|足部变化/.test(label))return {
  question:'本人是否报告“'+label+'”？记录发生时间、本人描述及当时已有记录。',
  standard:'保留本人原话和已有处理信息；需要医学判断的事项交由外部真人医生。'
 };
 if(category==='01'){
  if(/史|疾病|过敏|残疾|血型/.test(label))return {question:'“'+label+'”是否有新提供的既有资料或需要更正的内容？',standard:'依据本人核实或外部已有资料记录；未知项保持未知。'};
  if(/电话|联系|住址|地址|工作|职业|婚姻|支付/.test(label))return {question:'请本人核实“'+label+'”是否仍适用，是否有需要更新的信息。',standard:'记录本人确认的信息；联系资料对应当前本人或原联系人。'};
  return {question:'请本人核对“'+label+'”，是否存在遗漏或需要更正的内容。',standard:'与本人提供的基本资料一致；未核实的内容留空。'};
 }
 if(category==='02'){
  if(medicalResult.test(label))return {question:'本次是否新提供“'+label+'”的已有报告或测量记录？核对记录日期和来源。',standard:quantity+'保留原值、实际日期和来源；不另行增加医学检测或判断。'};
  if(/协助|能力|困难|支持/.test(label))return {question:'完成已有资料整理和日常记录时，“'+label+'”目前是什么情况？',standard:'记录本人可完成的事项、需要协助的部分及已有协助来源。'};
  return {question:'“'+label+'”与建档时相比是否变化？请本人说明本次实际情况。',standard:quantity+'以本人实际反馈或已有资料更新，不覆盖原基线。'};
 }
 if(/日期|年月|时点|记录期|开始时间|结束时间|测量时间/.test(label)||field.type==='date'||field.type==='datetime-local')return {
  question:'“'+label+'”对应本次哪一段记录或实际发生时间？核对是否有漏记。',
  standard:'使用实际发生或记录日期，与本次所核对的事项对应。'
 };
 if(category==='03'){
  if(/类别|等级|分型|风险|管理档/.test(label)||medicalResult.test(label))return {question:'“'+label+'”是否有新的外部已有结论或已确认安排？核对原文与日期。',standard:'沿用已确认类别或外部既有结论，记录其来源；不按本次数值重新分档。'};
  if(/目标|约定|安排|周期|频次|次数|方式|时点/.test(label))return {question:'请本人核实“'+label+'”的现有约定是否清楚、是否便于执行。',standard:'对照本客户已经确认的服务安排，记录需要协商调整的事项。'};
  return {question:'本阶段“'+label+'”是否已落实？哪些事项仍需协助？',standard:'对应本阶段已选服务，逐项记录实际进展和责任人。'};
 }
 if(category==='08'){
  if(/遗漏|漏服|未执行/.test(label))return {question:'按外部已有安排，本期“'+label+'”实际有多少？主要原因是什么？',standard:quantity+'逐次或按同一记录期汇总；未确认的次数单独保留。'};
  if(/未确认/.test(label))return {question:'本期“'+label+'”中哪些执行情况尚不能核实？还需向谁了解？',standard:'无法核实的记录保持未确认，不当作已执行或遗漏。'};
  if(/应执行|每日次数|既有|已有/.test(label))return {question:'请核对“'+label+'”对应的外部已有安排及其日期，是否有新的外部通知。',standard:'只引用现行外部既有安排；不在随访中制定或变更用药要求。'};
  if(/困难|原因/.test(label))return {question:'本期按外部已有安排执行时，“'+label+'”具体是什么？',standard:'记录本人反馈及所需提醒、获取或外部沟通协助。'};
  return {question:'请回顾本期“'+label+'”的真实执行记录，哪些已执行、未执行或未确认？',standard:quantity+'与外部已有安排分别对照，保留实际执行情况。'};
 }
 if(category==='09'){
  if(/未确认|未核对/.test(label))return {question:'本轮“'+label+'”尚有多少项？具体哪些知识或技能还没有核对？',standard:quantity+'尚未核对的项目单独记录，不当作已掌握或未掌握。'};
  if(/未掌握|待补讲|下次|需再教/.test(label))return {question:(/项数|数量/.test(label)?'本轮“'+label+'”实际有多少项？具体涉及哪些知识或技能？':'“'+label+'”具体涉及哪些知识或技能？')+'本人希望怎样补充学习？',standard:quantity+'对应本轮实际核对的结果，记录尚需补讲或再次操作的内容。'};
  if(/项数|数量/.test(label))return {question:'本轮“'+label+'”实际是多少项？分别对应哪些已经核对的知识或技能？',standard:quantity+'按逐项实际核对结果汇总，不以参与学习直接算作已经掌握。'};
  if(/掌握|技能|核对/.test(label))return {question:'对“'+label+'”，本人能否复述要点或说明实际操作？哪些尚未核对？',standard:'按实际核对结果记录，已参与学习不直接等同已经掌握。'};
  if(/次数|参与/.test(label))return {question:'本轮“'+label+'”实际完成多少？本人和家属分别参与了什么？',standard:quantity+'依据实际参与记录汇总，不把计划次数算作已参与。'};
  return {question:'本轮“'+label+'”实际讲解或参与了什么？本人有哪些疑问？',standard:'对应已开展的教育内容和形式，保留本人的理解及反馈。'};
 }
 if(category==='11'){
  if(medicalResult.test(label)||/体重|BMI|腰围|身高|体温|睡眠时长|入睡耗时|日间困倦|精力状态|疼痛程度/.test(label))return {question:'“'+label+'”本期与原阶段各有哪些已有记录？核对两次日期、来源和单位。',standard:quantity+'只比较同一口径的已有资料，缺少本期记录时如实留空。'};
  if(/目标|约定|应执行/.test(label))return {question:'本阶段“'+label+'”原来约定了什么？本次回顾采用哪一项要求？',standard:'使用本阶段已确认的个人要求，保留原约定及适用记录期。'};
  if(/困难|未完成|尚需|支持/.test(label))return {question:'回顾本阶段，“'+label+'”具体涉及什么？下一阶段希望获得什么协助？',standard:'依据本阶段实际反馈形成后续约定，不以完成联系替代执行结果。'};
  return {question:'本阶段“'+label+'”的实际记录是什么？与原阶段相比有哪些变化或执行反馈？',standard:quantity+'对照同一阶段的记录和个人安排，保留实际情况及需要继续跟进的事项。'};
 }
 if(category==='10'&&medicalResult.test(label))return {question:'本期“'+label+'”有哪些已经取得的读数或报告？是否有漏记的日期、时间或来源？',standard:quantity+'只汇总已有记录，未测量项留空，不为填表要求重复测量。'};
 if(/困难|原因|尚需|需求|担忧|困扰/.test(label)&&!(['06','07'].includes(category)&&(field.type==='number'||/次数|频次|时长|天数/.test(label))))return {question:'围绕'+topic+'，本人所说的“'+label+'”具体是什么，影响了哪些实际行动？',standard:'保留本人反馈，记录希望获得的非医疗协助及本次约定。'};
 if(/目标|约定|计划|注意事项|限制|适宜|应执行/.test(label))return {question:'“'+label+'”目前已确认的具体要求是什么？本人是否清楚，执行时是否方便？',standard:'引用本客户已有适用安排；需要调整的事项另行由健管师确认。'};
 if(/未完成|未执行|遗漏|漏餐|漏记/.test(label))return {question:'本期“'+label+'”实际发生多少？发生在什么情况下？',standard:quantity+'区分确实未完成与尚未核实，记录原因和后续约定。'};
 if(category==='04'){
  if(/睡眠|作息/.test(form.name))return {question:period+'“'+label+'”实际怎样？哪些日子的作息与本轮约定不同？',standard:quantity+'核对实际作息记录、受影响情况与个人作息约定。'};
  if(/吸烟|饮酒|烟酒/.test(form.name))return {question:period+'“'+label+'”实际是多少或有什么变化？哪些场景影响了本轮烟酒约定？',standard:quantity+'按本人实际反馈记录烟酒情况及执行困难。'};
  if(/饮水|摄入|主食|蔬菜|水果|谷物|奶|肉|鱼|蛋|豆|饮料|甜食|食盐|烹调油|进餐|加餐/.test(label))return {question:period+'“'+label+'”通常实际有多少、如何记录？与本人饮食安排有哪些差别？',standard:quantity+'区分实际计量与估计量，按个人饮食安排核对执行。'};
  return {question:period+'“'+label+'”的实际情况如何？本轮生活约定落实了哪些？',standard:quantity+'以本人记录核对生活执行，保留未完成原因。'};
 }
 if(category==='05'){
  if(/久坐/.test(label))return {question:'本期“'+label+'”通常实际坐多久？期间是否起身或中断，原有减少久坐约定落实得怎样？',standard:quantity+'记录真实久坐时长及中断情况；有减少久坐约定时据原约定核对。'};
  if(/器械/.test(label))return {question:'本期“'+label+'”实际使用了什么器械或方式？是否沿用已有适用安排，使用时需要哪些协助？',standard:'记录实际使用的器械及本人反馈，沿用已有适用安排和限制，不新增训练或器械要求。'};
  if(/强度|负荷|感受/.test(label))return {question:'本期活动中的“'+label+'”本人怎样描述？是否有影响原安排执行的情况？',standard:quantity+'按本人真实感受和已有适用限制记录，不据此新增训练要求。'};
  if(/时长|分钟|总量|频次|次数|天数|组数|每组/.test(label)||field.type==='number')return {question:'本期“'+label+'”实际完成多少？与已有活动安排相比差在哪些次数或时长？',standard:quantity+'依据实际活动记录核对次数、时长或活动量，保留未完成部分。'};
  return {question:'本期“'+label+'”实际进行了什么？执行已有活动安排时需要哪些协助？',standard:'仅核对本人已有适用活动，记录真实完成情况及活动限制。'};
 }
 if(category==='06'){
  if(/参与次数|次数|频次|时长|天数|分钟/.test(label)||field.type==='number')return {question:'本期“'+label+'”的实际记录是多少？对应哪些活动、感受或支持情况？',standard:quantity+'核对实际参与或受影响情况，保留本人感受及继续支持的需要。'};
  if(/活动|放松|兴趣/.test(label))return {question:'本期实际开展了哪些“'+label+'”？本人觉得是否便于坚持，有何感受？',standard:'记录本人自愿参与的实际活动和感受，保留继续支持的需要。'};
  if(/协助|支持|家人|朋友|社会/.test(label))return {question:'本期“'+label+'”实际得到哪些支持？还有哪些本人愿意提出的需要？',standard:'尊重本人意愿，区分已获得支持与尚未落实的约定。'};
  return {question:'本人愿意怎样描述本期“'+label+'”？它对日常生活有哪些影响？',standard:'按本人自述记录感受及生活影响，必要时衔接已有真人支持。'};
 }
 if(category==='07'){
  if(/已有.*体质|体质类别|体质原结论/.test(label))return {question:'“'+label+'”的既有原文、来源和形成日期是什么？本期是否有新提供的外部已有资料？',standard:'沿用已有体质结果原文、来源和日期，不在随访中重新判定体质。'};
  if(/次数|频次|时长|每次|用量|总量/.test(label)||field.type==='number')return {question:'本期“'+label+'”实际完成多少？对应哪个已选非医疗项目或服务？',standard:quantity+'依据实际使用或参与记录核对，不把已约定数量算作已完成。'};
  if(/产品|服务|名称|项目|养生/.test(label))return {question:'本轮已选的“'+label+'”实际使用或参与了什么？是否与原约定一致？',standard:'仅记录本轮已明确属于非医疗范围的项目及真实使用情况。'};
  return {question:'本期“'+label+'”实际完成多少或有何反馈？还有哪些服务协助需要？',standard:quantity+'分别记录已选项目的实际使用、完成情况与本人反馈。'};
 }
 if(category==='10')return {question:'本次随访核对“'+label+'”时，有哪些已有记录、本人反馈或尚未完成的约定？',standard:quantity+'保留实际联系、原始记录及后续约定，未核实内容不代填。'};
 return {question:'请核对“'+label+'”的本次实际记录及与已有约定的对应情况。',standard:quantity+'以真实记录为依据，保留执行情况和需要继续跟进的事项。'};
}

function tableItem(form){
 const name=text(form.name),topic=context(form),rules=(form.rules||[]).map(text).filter(Boolean);
 if(!rules.length&&!text(form.frequency))return [];
 let question='围绕“'+name+'”，'+topic+'中本次实际落实了什么？还有哪些事项需要继续跟进？';
 let standard='仅核对本阶段已选且已确认的安排，记录实际进展、执行困难及后续约定。';
 if(/外部.*衔接|医疗服务衔接/.test(name)){
  question='本人是否已按意愿联系外部医疗机构或真人医生？目前有哪些真实进展与尚需协助事项？';
  standard='只记录真实外部衔接进展，不将提供入口记作医生已经接手。';
 }else if(/资料核对|检查结论|检验结果/.test(name)){
  question='“'+name+'”是否有新提供的已有资料？核对其原文、实际日期及来源。';
  standard='仅收集已有报告或结论，不因资料核对增加我方医学检测或重新判断。';
 }else if(text(form.categoryId)==='08'){
  question='本阶段已确认的外部既有用药安排是否按原要求执行？记录遗漏、未确认情况和提醒困难。';
  standard='只记录外部既有安排的真实执行及提醒协助，不制定或调整用药要求。';
 }else if(text(form.categoryId)==='09'){
  question='本阶段已选健康教育实际开展了哪些内容？本人能说明哪些要点，哪些仍需补讲？';
  standard='逐项保留实际参与、已核对掌握及尚需补讲的内容。';
 }else if(text(form.categoryId)==='05'&&/活动限制|日常协助/.test(name)){
  question='“'+name+'”中的已有活动限制和日常协助是否清楚？本次实际执行及本人感受如何？';
  standard='沿用外部已明确的活动限制及本人已有适用安排，不自行新增训练。';
 }
 return [{id:'form-followup-item:'+JSON.stringify([form.id,'table']),formId:form.id,sourceFieldId:'',fieldRefs:[],label:name,question,standard,unit:'',options:[],sourceType:'form-rule'}];
}

export function buildFormFollowupItems(form){
 if(!form||!text(form.id))return [];
 const fields=Array.isArray(form.fields)?form.fields:[];
 if(!fields.length)return tableItem(form);
 return fields.filter(field=>text(field.id)&&text(field.label)).map(field=>({
  id:'form-followup-item:'+JSON.stringify([form.id,field.id]),formId:form.id,sourceFieldId:field.id,fieldRefs:[field.id],
  label:text(field.label),...details(form,field),unit:text(field.unit),options:copy(field.options||[]),sourceType:field.type||'text'
 }));
}
