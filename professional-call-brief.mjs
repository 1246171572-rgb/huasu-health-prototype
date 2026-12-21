const taskStatuses = new Set(['已完成', '待完成', '做不到']);
const confirmedStatuses = new Set(['已确认', '已核对']);

function spokenText(value, limit = 90) {
 if (typeof value !== 'string') return '';
 const text = value.trim().replace(/\s+/g, ' ');
 return text.length > limit ? text.slice(0, limit) + '…' : text;
}

function newest(rows) {
 return [...rows].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')))[0];
}

export function buildProfessionalCallBrief({client, plan, clientState} = {}) {
 if (!client?.id) return null;
 const customerName = spokenText(client.name) || '客户';
 const isOwn = row => (!row.patientId || row.patientId === client.id) && (!row.customerId || row.customerId === client.id);
 const isCurrent = row => isOwn(row) && (!row.cycleId || row.cycleId === client.cycle?.id);
 const tasks = (client.tasks || []).filter(row => isCurrent(row) && taskStatuses.has(row.status));
 const difficulty = tasks.find(row => row.status === '做不到' && spokenText(row.name));
 const task = difficulty || tasks.find(row => row.status === '待完成' && spokenText(row.name));
 const followup = newest([...(client.directionFollowups || []), ...(client.followups || [])].filter(row =>
  isOwn(row) && confirmedStatuses.has(row.status) && spokenText(row.conclusion || row.text)));
 const feedback = newest((client.serviceMessages || []).filter(row =>
  isCurrent(row) && row.status !== '已取消' && spokenText(row.text)));
 const ownPlan = plan && isOwn(plan) ? plan : null;
 const planTitle = spokenText(ownPlan?.title || ownPlan?.goal || ownPlan?.summary);
 const followupNote = spokenText(followup?.conclusion || followup?.text);
 const feedbackNote = spokenText(feedback?.text);
 const taskName = spokenText(task?.name);
 const reason = spokenText(difficulty?.reason);
 const stages = [
  ['服务阶段',clientState?.serviceStage],
  ['方案阶段',clientState?.planStage],
  ['管理周期',clientState?.managementCycle],
 ].filter(([,value]) => spokenText(value) && value !== '—').map(([label,value]) => `${label} ${spokenText(value)}`).join(' · ');
 const records = [
  planTitle && `已确认方案：${planTitle}`,
  tasks.length && `现有任务已完成 ${tasks.filter(row => row.status === '已完成').length}/${tasks.length} 项。`,
  followupNote && `上次确认随访${followup.date ? `（${followup.date.slice(0, 10)}）` : ''}：${followupNote}`,
  feedbackNote && `客户反馈：“${feedbackNote}”`
 ].filter(Boolean);
 const summary = [stages,...records].filter(Boolean).join('\n') || '暂无可用于本次随访的记录。';
 const focus = feedbackNote
  ? '先问客户上次反馈的情况有没有变化，再确认希望得到什么协助。'
  : taskName
   ? `先问“${taskName}”做起来是否方便${reason ? `，核对之前提到的困难：“${reason}”` : ''}，再了解需要什么协助。`
   : '先了解近况和当前需要，再和客户确认合适的后续安排。';
 const opening = `${customerName}您好，我是负责跟进您健康服务的客服。现在方便说两分钟吗？`;
 const customerScript = opening + '想问问您最近的情况。现在最希望我们帮您跟进哪件事？';
 const followupQuestion = feedbackNote
  ? '想跟您了解一下上次留言提到的事，现在怎么样了？您希望我们怎么帮忙？'
  : taskName
   ? `想了解一下“${taskName}”这项安排，您做起来方便吗？`
   : '您最近有什么想和我说说，或者希望我帮忙跟进的事吗？';
 const closing = '谢谢您告诉我这些。您看下次什么时候联系比较合适？';
 return {customerId:client.id, customerName, summary, shortSummary:stages || records[0] || summary,
  focus, script:opening + followupQuestion, customerScript, opening, followupQuestion, closing, followupNote, feedbackNote};
}

export function professionalAdvisorAction({brief, action} = {}) {
 if (!brief) return '';
 switch (action) {
  case 'summary': return brief.summary;
  case 'script': return brief.customerScript;
  case 'followup': return `${brief.focus}\n\n可以这样问“${brief.followupQuestion}”\n\n收尾时可以说“${brief.closing}”`;
  default: return '';
 }
}

export function professionalCallReply({brief, question, history = []} = {}) {
 const text = spokenText(question, 500);
 if (!brief || !text) return '';
 const latestAction = history.findLast(row => row.action)?.action;
 if (/诊断|确诊|怎么治|治疗方案|调药|停药|加药|减药|换药|开药|处方|剂量|药量|药.{0,10}(怎么吃|吃多少|几片)|(?:血糖|血压).{0,7}(正常吗|怎么办)/.test(text)) {
  return '可以说：“您提到的情况需要由医生判断。我先帮您记录问题，再帮您找到联系医生的入口。”';
 }
 if (/改期|没接|未接|打不通|不方便接|不想聊|拒绝接/.test(text)) {
  return '可以说：“没关系，我们改个方便的时间。您希望我什么时候再联系？”';
 }
 if (/收尾|结束|挂电话|下次联系|回访时间/.test(text)) {
  return `可以说“${brief.closing}”`;
 }
 if (/开场|开头|第一句|怎么开口/.test(text)) return latestAction==='script' ? brief.customerScript : brief.script;
 if (/上次.*(说|聊|访)|原话|记录/.test(text) && !/怎么.*问|怎么.*说(?!的)/.test(text)) {
  return brief.feedbackNote ? `已有客户反馈：“${brief.feedbackNote}”。${brief.focus}`
   : brief.followupNote ? `上次确认随访：“${brief.followupNote}”` : '暂无上次沟通记录。这次可以先问客户最近的情况。';
 }
 const earlierQuestion = history.findLast(row => row.role === 'user' && row.text !== question)?.text || '';
 const shorter = /简短|再短|精简|一句话/.test(text);
 const context = /^(再短|简短|那怎么|那我|接下来|换一句)/.test(text) ? `${text} ${earlierQuestion}` : text;
 if (/带孩子|带孙|照顾孩子|照顾家人|接送孩子/.test(context)) {
  return shorter ? '可以接：“带孩子确实忙，换个时间会方便些吗？”'
   : '可以接：“照顾家人确实忙。您看换个时段会方便些吗？也可以先说说哪一部分最难安排。”';
 }
 if (/没时间|太忙|加班|做不到|没坚持|忘记|忘了/.test(context)) {
  return shorter ? '可以接：“咱们换个方便的时间试试？”'
   : '可以接：“没关系，咱们先弄清楚哪里最难安排。您觉得改个时间，还是把这件事拆成几步更方便？”';
 }
 if (shorter) {
  if (latestAction==='summary') return brief.shortSummary;
  if (latestAction==='followup') return brief.feedbackNote ? '您上次留言提到的事，现在怎么样了？' : brief.followupQuestion;
  return `${brief.customerName}您好。现在方便聊聊最近的情况吗？`;
 }
 if (/重点|问什么|怎么追问|接下来问/.test(text)) return brief.focus;
 return '可以先接住客户刚说的情况，再问：“这件事现在最让您为难的是什么？您希望我们怎么帮忙？”';
}
