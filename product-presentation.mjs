// Product copy only: route keys, stored records and form option values stay intact.
const clientLabels=[['1号示例客户（Mock）','李淑芬'],['2号示例客户（Mock）','王建国'],['3号示例客户（Mock）','张桂兰'],['4号示例客户（Mock）','赵德明'],['5号示例客户（Mock）','刘秀英'],['6号示例客户（Mock）','陈文华'],['7号示例客户（Mock）','周玉兰'],['8号示例客户（Mock）','黄志明'],['9号示例客户（Mock）','吴桂芳'],['逾期随访示例（Mock）','孙爱华'],['本周随访示例（Mock）','郑建民'],['本月随访示例（Mock）','林淑珍'],['PC流程联调客户（Mock）','何振华']];
export function productCopy(value){let s=String(value??'');for(const [from,to] of clientLabels)s=s.replaceAll(from,to);
 const productLabels=[['原患者端示例','患者端'],['原有固定Mock',''],['原型案例','客户'],['五族十二病种 · 客户','客户列表'],['五族十二病种案例','客户记录'],['五族十二病种服务案例','我的客户'],['原型示例',''],['虚构原型样例','健康记录'],['示例资料','资料'],['示例数据',''],['固定示例',''],['原件版式示例','原件'],['当前原型不支持','暂不支持'],['本原型','本系统'],['原型二维码','权益查询码'],['原型草稿','草稿'],['原型回复','回复'],['原型填写','填写'],['原型展示',''],['原型操作','操作'],['原型预览','预览'],['界面演示值','默认值'],['示例分享完成','分享内容已准备'],['示例奖励','积分奖励']];
 for(const [from,to] of productLabels)s=s.replaceAll(from,to);
 const replacements=[['返回普通展示','返回工作台'],['返回全部演示入口','返回首页'],['返回演示入口','返回首页'],['返回Demo入口','返回首页'],['Demo示例 · 可调用','通用模板'],['Demo可调用','通用模板'],['Demo示例','历史记录'],['演示账号','账号'],['模拟登录','登录'],['模拟保存','保存'],['原型联调虚构资料 · 不是真实医疗报告','健康记录'],['预置Mock样本，非真实检测或访谈','已有检测记录'],['预置Mock指标示例，非真实检测','已有指标记录'],['预置Mock访谈，非真实服务','随访记录'],['预置Mock电话访谈，非真实服务','电话随访记录'],['本Demo资料核对指引','资料核对指引'],['本Demo服务操作指引','服务操作指引'],['AI演示','AI'],['Mock联调',''],['独立Mock联调场景',''],['独立联调场景',''],['联调场景',''],['演示占位入口','服务入口'],['演示占位页','服务页面'],['本地演示承接页','服务页面'],['查看演示','查看详情'],['打开用户授权演示页','查看用户授权'],['使用此演示账号进入','使用此账号进入']];
 for(const [from,to] of replacements)s=s.replaceAll(from,to);
 return s.replace(/[（(]\s*(?:Mock|Demo|演示|示例)\s*[）)]/gi,'').replace(/\bMock\b[：:]?\s*/gi,'').replace(/\bDemo\b[：:]?\s*/gi,'').replace(/仅用于联调|仅验证界面流程|仅验证流程|仅演示业务流程/g,'').replace(/联调[：:]?\s*/g,'').replace(/模拟|演示|原型|示例|样例|假数据|虚构数据/g,'').replace(/原文记录（保留实际内容或原文）/g,'原文记录').replace(/[（(]\s*[）)]/g,'').replace(/\s*·\s*$/g,'').replace(/^\s*·\s*/g,'').replace(/\s+([，。；])/g,'$1').trim();
}
const developerCopy=/Demo模板取自|已带入Demo通用方案|本地\s*Mock\s*演示|本地演示|Mock.*演示|演示.*Mock|不连接真实诊疗|演示编号|用于展示个人中心|独立\s*(?:Mock)?\s*联调场景|打开独立.*联调|恢复联调|返回普通展示|只模拟跨端确认|模拟本人确认|角色与授权采用前端|生产版本需服务端|不发送验证码|不连接真实账号|本页模拟账号|当前仅演示|本地\s*Mock\s*状态|状态保存在当前浏览器|无数据库|没有真实账号、订单|不接真实模型|未执行线上发布|当前仅演示入口|全为虚构|原型联调虚构资料|不是真实医疗报告|仅供演示|前端状态|演示用|仅用于联调|仅验证界面流程|外部服务跳转的占位页|尚未同步到旧表格/;
export function presentProduct(root){if(!root||typeof document==='undefined')return;
 if(document.body?.dataset.app==='patient'){
  root.querySelectorAll('.mobile-aside,.demo-topbar,[data-act="p-sample-report"],[data-act="p-x-reminder-check"]').forEach(el=>el.remove());
  const prototypeExplanation=/当前为对话演示|浏览器语音|本\s*Demo\s*不上传|识别字段使用可编辑|不进行实际OCR|会议提出综合评分|本Demo保留位置|以下连接与数据均为Mock|站内提醒演示|本Demo的30天|用户端演示\s*V|当前采用本地Mock|AI回复为演示规则/;
  root.querySelectorAll('p,.note,small').forEach(el=>{if(!el.querySelector('input,select,textarea,button')&&prototypeExplanation.test(el.textContent||''))el.remove();});
 }
 if(document.body?.dataset.app==='pc'){
  root.querySelectorAll('.pc-title > div > p:not(.pc-date),.care-flow,.pc-demo-link,.mock-party').forEach(el=>el.remove());
  root.querySelectorAll('.note').forEach(el=>{if(!el.querySelector('input,select,textarea,button')&&!/未授权|需要.*授权|需.*本人.*确认|无法|失败|不可撤销/.test(el.textContent||''))el.remove();});
  const instruction=/一份方案包含监测|模板是健康管理与随访的统一方案|方案模板、指标字典、知识版本|未配置实际地址时|初评确认方向与基线|调用已审核模板，再确认|本平台PC供|配置后供健康管理|按本人需求记录转介或服务|推荐需核对个人情况，跳转|报告、本人反馈和已核对基线分别保存|候选监测，待按个人情况确认/;
  root.querySelectorAll('p').forEach(el=>{if(!el.querySelector('input,select,textarea,button')&&instruction.test(el.textContent||''))el.remove();});
 }
 root.querySelectorAll('.badge[data-preserve-source]').forEach(el=>{if(/Mock|Demo|示例|演示/i.test(el.textContent||''))el.remove();});
 root.querySelectorAll('.hm-demo,.pc-mock-banner,.pc-demo-link,.mock-party,.demo-topbar,.portal-footer,.scenario-group,.portal-header .version,[data-act="pc-mock-reset"],[data-act="pc-mock-party"],[data-act="portal-reset"],[data-act="portal-scenario"],[data-act="portal-confirm-reset"]').forEach(el=>el.remove());
 for(const el of root.querySelectorAll('p,.note,.version,.aside-tag,.entry-count'))if(!el.querySelector('input,select,textarea,button')&&(developerCopy.test(el.textContent||'')||/仅.*(?:原型|演示|展示)|保存仅用于|可编辑的Mock|不发送真实通知|不执行自动判断|浏览器Mock|不声称|本次原型|不伪造/.test(el.textContent||'')))el.remove();
 const walker=document.createTreeWalker(root,4);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 for(const node of nodes){if(node.parentElement?.closest('script,style,[data-preserve-source]'))continue;let next=productCopy(node.textContent);if(['patient','professional'].includes(document.body?.dataset.app))next=next.replace(/虚构原型样例/g,'健康记录').replace(/\s*·\s*原型样例/g,'').replace(/[（(]虚构样例[）)]/g,'').replace(/本地原型操作/g,'本人操作');if(next!==node.textContent&&node.textContent.trim())node.textContent=next;}
 for(const el of root.querySelectorAll('[placeholder],[aria-label],[title],[alt]'))for(const key of ['placeholder','aria-label','title','alt'])if(el.hasAttribute(key))el.setAttribute(key,productCopy(el.getAttribute(key)));
 // Clean editable descriptive defaults, never hidden IDs, numeric values or select values.
 for(const el of root.querySelectorAll('input[type=text],input:not([type]),input[type=search],textarea'))if(!el.closest('[data-preserve-source]')&&el!==document.activeElement&&!/^(id|pid|qid|.*Id|keys|code)$/.test(el.name)&&/Mock|Demo|联调|演示账号/.test(el.value))el.value=productCopy(el.value);
}
// Vue owns its rendered DOM; legacy text cleanup must not mutate reactive nodes.
if(typeof document!=='undefined'&&document.body?.dataset.renderer!=='vue'){
 let scheduled=false;
 const run=()=>{scheduled=false;document.title=productCopy(document.title);presentProduct(document.body);};
 const start=()=>{run();new MutationObserver(()=>{if(!scheduled){scheduled=true;queueMicrotask(run);}}).observe(document.body,{childList:true,subtree:true});};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
}
