const stages = ["检测建档", "综合分析", "制定方案", "干预执行", "随访评估"];

const coreTypes = {
  "资料采集规范": [0], "基线调研表": [0], "报告与检测资料说明": [0],
  "非医疗评估规范": [1], "指标与报告解释口径": [1, 4],
  "标准健康管理方案": [2], "解决方案模板": [2],
  "产品与服务权益说明": [2, 3], "健康教育资料": [3],
  "执行任务说明": [3], "服务履约规则": [3],
  "随访规范": [4], "阶段复评说明": [4]
};

const categories = [
  ["health", "健康管理", [
    ["intake", "检测建档", [["forms", "建档与基线", "基线调研表", "睡眠健康基线调研表"], ["reports", "报告与测量", "报告与检测资料说明", "家庭测量记录上传说明"], ["collect", "资料采集", "资料采集规范", "客户建档资料核对规范"]]],
    ["assessment", "综合分析", [["assessment-rules", "非医疗评估", "非医疗评估规范", "生活方式与管理诉求评估规范"], ["indicators", "指标解释", "指标与报告解释口径", "家庭测量记录阅读说明"]]],
    ["delivery", "干预执行", [["tasks", "执行与打卡", "执行任务说明", "睡眠作息任务记录说明"], ["service", "服务履约", "服务履约规则", "健康管理服务履约规则"]]],
    ["follow-up", "随访评估", [["follow-rules", "随访规范", "随访规范", "睡眠管理随访规范"], ["reassessment", "阶段复评", "阶段复评说明", "睡眠管理阶段复评表"]]]
  ]],
  ["plans", "标准方案与解决方案", [
    ["standard", "标准健康管理方案", [["sleep-plan","睡眠管理","标准健康管理方案","睡眠健康管理标准方案"], ["weight-plan","体重管理","标准健康管理方案","体重管理标准方案"], ["chronic-plan","慢病健康管理","标准健康管理方案","慢病人群非医疗健康管理方案"]]],
    ["solutions", "解决方案", [["store-plan","门店健康服务","解决方案模板","门店健康管理服务方案"], ["group-plan","团体健康服务","解决方案模板","团体健康教育服务方案"]]]
  ]],
  ["products", "产品与服务", [
    ["products-info", "产品资料", [["devices","设备说明","产品与服务权益说明","健康监测设备使用与服务说明"], ["wellness","健康产品","普通资料","健康产品目录"]]],
    ["rights", "服务与权益", [["packages","服务包与适用范围","产品与服务权益说明","健康管理服务包权益清单"], ["after-sales","交付与售后","服务履约规则","设备交付和售后规则"]]]
  ]],
  ["education", "健康科普", [
    ["topics", "主题科普", [["sleep-edu","睡眠与作息","健康教育资料","保持稳定作息的健康教育"], ["diet","饮食与营养","健康教育资料","日常饮食记录方法"], ["movement","运动与活动","健康教育资料","日常活动记录方法"]]],
    ["media", "内容素材", [["articles","图文与手册","普通资料","健康科普图文素材表"], ["videos","视频与音频","普通资料","健康科普短视频脚本"]]]
  ]],
  ["learning", "培训与课程", [
    ["courses", "岗位培训", [["onboarding","员工入职","普通资料","入职知识培训大纲"], ["manager-training","健管师培训","普通资料","非医疗健康管理服务培训讲义"]]],
    ["materials", "培训资料", [["courseware","课件与讲义","普通资料","服务沟通课程课件"], ["practice","练习与考核","普通资料","岗位练习题库"]]]
  ]],
  ["office", "企业管理", [
    ["people", "人事与行政", [["manual","员工手册","普通资料","员工手册"], ["policies","管理制度","普通资料","公司文件共享管理制度"]]],
    ["operations", "运营与门店", [["store","门店运营","普通资料","门店运营工作手册"], ["schedule","运营规则","随访规范","运营随访排班规则"]]]
  ]]
];

const roles = {
  "健康管理部成员": {department:"健康管理部", roots:["health","plans","education"], customers:["甲"]},
  "健康管理部负责人": {department:"健康管理部", roots:["health","plans","education"], departmentReview:true, customers:["甲"]},
  "专业健康管理师": {department:"健康管理部", roots:["health","plans","education"], professionalReview:true, customers:["甲"]},
  "知识库管理员": {department:"健康管理部", roots:["health","plans","products","education","learning","office"], publisher:true},
  "供应链部成员": {department:"供应链部", roots:["products"]},
  "供应链部负责人": {department:"供应链部", roots:["products"], departmentReview:true},
  "商学院成员": {department:"商学院", roots:["learning"]},
  "商学院负责人": {department:"商学院", roots:["learning"], departmentReview:true},
  "人事行政部成员": {department:"人事行政部", roots:["office"]},
  "人事行政部负责人": {department:"人事行政部", roots:["office"], departmentReview:true},
  "运营部成员": {department:"运营部", roots:["office","products"]},
  "运营部负责人": {department:"运营部", roots:["office","products"], departmentReview:true},
  "统计人员": {department:"运营部", roots:[], statistics:true}
};

const categoryDepartment = {
  health:"健康管理部", plans:"健康管理部", products:"供应链部", education:"健康管理部",
  learning:"商学院", office:"人事行政部"
};

const spaces = ["全部空间","个人资料","部门共享","公司共享"];
const initialDocuments = categories.flatMap(([root,,branches]) =>
  branches.flatMap(([, ,leaves]) => leaves.map(([category,,type,title],index) => {
    const department = category === "schedule" ? "运营部" : categoryDepartment[root];
    const company = ["manual","policies","articles","packages","courses","devices","schedule"].includes(category);
    return {
      id: category, category, type, title, department, space: company ? "公司共享" : "部门共享",
      format: category === "videos" ? "视频" : index === 0 ? "PDF" : "文档",
      source: department + " · " + title, body:"", version:1, status:"已发布", history:[], date:"2026-11-16"
    };
  }))
);

const sleepRule = initialDocuments.find(file => file.id === "follow-rules");
Object.assign(sleepRule, {frequency:7, scope:"睡眠管理首月", body:"记录本期作息完成情况、睡眠感受和执行困难。睡眠管理首月，每周随访一次。"});
const operationsRule = initialDocuments.find(file => file.id === "schedule");
Object.assign(operationsRule, {frequency:14, scope:"常规运营", body:"常规运营每两周安排一次随访。"});
initialDocuments.push(
  {...sleepRule, id:"follow-rules-draft", version:2, status:"草稿", history:[], frequency:14,
    body:"记录本期作息完成情况、睡眠感受和执行困难。睡眠管理首月，每两周随访一次。"},
  {id:"personal-note",category:"collect",type:"普通资料",title:"建档沟通备忘",department:"健康管理部",owner:"健康管理部成员",space:"个人资料",
    format:"文档",source:"个人笔记",body:"下次沟通时先核对客户希望改善的事项。",version:1,status:"草稿",history:[],date:"2026-11-16"}
);
