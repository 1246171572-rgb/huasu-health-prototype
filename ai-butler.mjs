const CHAT_KEY = 'huasuo-ai-butler-chat-v1';
const SESSION_KEY = 'huasuo-patient-preview-login';

const chat = document.getElementById('chat');
const composer = document.getElementById('composer');
const input = document.getElementById('input');
const sendBtn = document.getElementById('sendBtn');
const statusText = document.getElementById('statusText');
const chips = document.getElementById('chips');
const reportView = document.getElementById('reportView');
/** 评估报告与对话在同一页，返回时对话不受影响。 */
function showReport(show) {
  if (!reportView) return;
  reportView.hidden = !show;
  chat.hidden = show;
  composer.hidden = show;
  chips.hidden = show;
  if (show) window.scrollTo({top: 0});
  else chat.scrollTop = chat.scrollHeight;
}
if (location.hash === '#assessment') {
  showReport(true);
} else {
  showReport(false);
}
document.getElementById('reportBackBtn')?.addEventListener('click', () => {
  history.replaceState(null, '', location.pathname);
  showReport(false);
  input.focus();
});
window.addEventListener('hashchange', () => showReport(location.hash === '#assessment'));

document.getElementById('backBtn').addEventListener('click', () => {
  if (history.length > 1) history.back();
  else location.href = 'patient.html#home';
});

const ACTION_LABEL = {
  open_profile: '去填写基本档案',
  open_questionnaire: '去填健康问卷',
  upload_report: '去上传检查报告',
};
const ACTION_TARGET = {
  open_profile: 'patient.html#intake',
  open_questionnaire: 'patient.html#questionnaire',
  upload_report: 'ai-report-upload.html',
};

const saved = safeParse(localStorage.getItem(CHAT_KEY)) || {};
const state = {
  conversationId: saved.conversationId || `demo-${Date.now()}`,
  messages: Array.isArray(saved.messages) ? saved.messages : [],
};

function safeParse(text) { try { return JSON.parse(text); } catch { return null; } }
function persist() { localStorage.setItem(CHAT_KEY, JSON.stringify(state)); }
function signedIn() { return Boolean(localStorage.getItem(SESSION_KEY)); }
function nearBottom() { return chat.scrollHeight - chat.scrollTop - chat.clientHeight < 140; }
function scrollEnd() { if (nearBottom()) chat.scrollTop = chat.scrollHeight; }

function addBubble(role, text, action) {
  const row = document.createElement('div');
  row.className = `ab-row${role === 'user' ? ' me' : ''}`;
  const avatar = document.createElement('div');
  avatar.className = 'ab-avatar';
  avatar.textContent = role === 'user' ? '我' : '康';
  const bubble = document.createElement('div');
  bubble.className = 'ab-bubble';
  bubble.textContent = text;
  if (action) {
    const box = document.createElement('div');
    box.className = 'ab-action';
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = ACTION_LABEL[action] || '打开';
    button.addEventListener('click', () => { location.href = ACTION_TARGET[action] || 'patient.html#home'; });
    box.append(button);
    bubble.append(box);
  }
  row.append(avatar, bubble);
  chat.append(row);
  chat.scrollTop = chat.scrollHeight;
  return bubble;
}

function restore() {
  if (state.messages.length === 0) {
    addBubble('assistant', '您好，我是您的健康管家。有什么不舒服，或者想办的事，跟我说一声就行。');
    return;
  }
  for (const message of state.messages) addBubble(message.role, message.text, message.action);
}

async function send(text) {
  const query = text.trim();
  if (!query || sendBtn.disabled) return;
  sendBtn.disabled = true;
  addBubble('user', query);
  state.messages.push({role: 'user', text: query});
  persist();
  const typing = addBubble('assistant', '正在回复…');
  try {
    const response = await fetch('/api/demo/intake/chat', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify({query, conversationId: state.conversationId, signedIn: signedIn(), entry: 'home'}),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data?.error?.message || '健康管家暂时无法回复');
    typing.remove();
    addBubble('assistant', data.answer, data.action);
    state.messages.push({role: 'assistant', text: data.answer, action: data.action});
    if (data.conversationId) state.conversationId = data.conversationId;
    persist();
    statusText.textContent = '在线，随时为您服务';
  } catch (error) {
    typing.remove();
    addBubble('assistant', error.message || '网络有点不稳定，您再试一次好吗？');
  } finally {
    sendBtn.disabled = false;
    input.focus();
  }
}

composer.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value;
  input.value = '';
  send(text);
});
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    const text = input.value;
    input.value = '';
    send(text);
  }
});
chips.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-say]');
  if (button) send(button.dataset.say);
});

restore();
input.focus();
