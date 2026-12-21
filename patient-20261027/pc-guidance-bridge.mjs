import {guidanceFor,GUIDANCE_DOMAINS} from './pc-guidance-content.mjs?v=20261028c';

// Static prototype content only. Existing personal snapshots are kept as-is.
export function ensurePcGuidanceTemplates(db){
 if(!db.isPcMock||db.pcGuidancePrototypeRevision===1)return db;
 for(const t of db.templates.filter(t=>t.demo)){
  const guide=guidanceFor(t.direction);if(!guide?.domains?.length)continue;
  t.name=t.direction+' · 通用健管方案';
  t.guidanceDomains=structuredClone(guide.domains);
  t.guidanceVersion=guide.version;
  t.interventions=guide.domains.map(d=>d.title+'\n'+d.actions.map((line,i)=>(i+1)+'. '+line).join('\n')).join('\n\n');
  t.professionalReview=guide.reviewStatus||'待专业审核';
  t.version=(Number(t.version)||1)+1;
  t.sourceRefs=[...(t.sourceRefs||[]),...(guide.sources||[]).map((s,i)=>({id:'GUIDANCE-'+i,title:s.title,url:s.url,review:'待专业审核'}))];
 }
 const p=db.patients.find(p=>p.id==='pc-hypertension-jzg');
 if(p&&!p.personalGuidance){
  const content={
   diet:['家庭维持规律三餐，主食、蔬菜、鱼禽蛋及豆制品合理搭配；外食主动提出少盐少酱，不喝汤面汤汁，减少咸菜。妻子协助调整家庭烹调。','本人外食及偏咸习惯、饮食日记与家庭协同记录'],
   nutrition:['当前体重79 kg，维持阶段兼顾营养摄入和肌肉功能；不采用极端节食。具体能量、蛋白质和钾摄入量根据营养评估及共病检查再确认。','体重趋势、血脂待核对报告及现有检查资料'],
   activity:['工作日每小时安排短暂起身活动；保留已有规律步行安排。每周核对实际时长和身体感受，具体频率、强度、时长按个人评估确认。出现不适先停止活动并联系医疗机构。','久坐职业特点、个人活动反馈和既有活动安排'],
   rehab:['现有记录未提示已确诊功能障碍，先关注步行、力量和平衡的日常表现；不套用专病康复处方。若出现功能下降，由专业人员评估后调整活动与康复。','首次访谈与功能资料，未开展专项功能测试'],
   psychology:['随访讨论外食、应酬和备药困难，每周协商一个可执行行动；提供放松与家庭支持。正式心理量表尚未填写，有持续情绪或功能问题时进一步评估。','本人需求、执行困难和家庭支持记录'],
   education:['复核正确测压、食品标签和外食选择；患者演示一次测量并复述求助方式。既有用药仅按原医嘱执行，不自行加量、停药或双倍补服。','已有测量安排、用药提醒与健康教育任务'],
   monitoring:['按已确认安排记录家庭晨晚血压及测量条件，保留原始读数与复测；家庭目标来源为本例既有个人方案。体重按安排记录，血脂回收报告，睡眠同时记录日间感受。','三方向监测安排、个人目标来源和院方已有复查安排'],
   habits:['逐步固定睡觉和起床时间，持续记录打鼾和困倦；按已预约时间完成睡眠评估。外出准备药盒，应酬前协商少盐选择；家属资料共享按授权范围执行。','睡眠反馈、已有院方预约及本人家庭授权'],
   assessment:['高血压和体重进入维持跟踪，睡眠评估继续推进；阶段评估同时对照各方向数据、执行和本人感受。血脂报告未核对、睡眠院方回执未回收，作为持续任务保留。','最近综合随访、分方向评估及未完成院方协作']
  };
  p.personalGuidance={cycleId:p.cycle.id,version:1,updated:p.assessment?.date||p.cycle.start,date:p.assessment?.date||p.cycle.start,author:p.manager,source:'个人方案与已保存访谈资料',domains:Object.fromEntries(GUIDANCE_DOMAINS.map(d=>[d.key,{personal:content[d.key]?.[0]||'待确认',reason:content[d.key]?.[1]||'待确认'}])),references:p.managementDirections.map(direction=>({direction,version:guidanceFor(direction).version}))};
 }
 db.pcGuidancePrototypeRevision=1;return db;
}
