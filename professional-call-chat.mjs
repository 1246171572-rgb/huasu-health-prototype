import {buildPrecallData} from './adapters/wenkang-precall-data.mjs';
import {load} from './store.mjs';
import {staffPatient} from './professional-model.mjs?v=20261028c';

const advisorActions = [
 ['summary','客户阶段总结'],
 ['script','客户话术'],
 ['followup','随访话术建议'],
];

function readMessages(key) {
 try {
  const saved = JSON.parse(sessionStorage.getItem(key));
  return Array.isArray(saved) ? saved : [];
 } catch {
  return [];
 }
}

export const ProfessionalCustomerAdvisor = {
 props:{customer:{type:Object,required:true}, staffId:{type:String,required:true}},
 setup(props) {
  const {ref,nextTick,onUnmounted} = window.Vue;
  const key = 'huasuo:professional-advisor:' + encodeURIComponent(props.staffId) + ':' + encodeURIComponent(props.customer.id);
  const thread = ref(null), draft = ref(''), messages = ref(readMessages(key)), pending = ref(false);
  let request;
  onUnmounted(() => request?.abort());

  function scrollToLatest() {
   nextTick(() => {if (thread.value) thread.value.scrollTop = thread.value.scrollHeight;});
  }

  async function ask(question, action) {
   if (pending.value) return;
   const previousIndex = action ? -1 : messages.value.findLastIndex(message => message.role === 'assistant' && message.runId);
   const previousExchange = previousIndex > 0 ? {
    question:messages.value[previousIndex-1].text.slice(0,250),answer:messages.value[previousIndex].text.slice(0,650),
   } : undefined;
   request = new AbortController();
   const {signal} = request;
   pending.value = true;
   messages.value.push({role:'user',text:question,action});
   scrollToLatest();
   const failure = '暂时无法生成随访建议，请稍后再试。';
   let reply;
   try {
    const db = load(), accountId = sessionStorage.getItem('demo-account-professional');
    if (accountId !== props.staffId) throw Error('当前工作账号已切换');
    const {p} = staffPatient(db, props.customer.id, accountId);
    const context = {db,patients:[p],role:'manager',allowPcRoute:route => route === 'client/'+encodeURIComponent(p.id)+'/assessment'};
    const data = buildPrecallData(p, context, {question});
    const response = await fetch('/api/demo/followup-advice', {
     method:'POST',headers:{'Content-Type':'application/json'},signal,
     body:JSON.stringify({...data,question,action,previousExchange}),
    });
    const result = await response.json();
    reply = response.ok && result.answer && result.runId
     ? {text:result.answer.replace(/^#{1,6} +/gm,'').replace(/\*\*/g,''),runId:result.runId}
     : {text:result.message || failure};
   } catch {
    reply = {text:failure};
   } finally {
    if (!signal.aborted) {
     messages.value.push({role:'assistant',...reply});
     sessionStorage.setItem(key,JSON.stringify(messages.value));
     pending.value = false;
     scrollToLatest();
    }
   }
  }

  function selectAction(action,label) {
   return ask(label,action);
  }

  function send() {
   const question = draft.value.trim();
   if (!question || pending.value) return;
   draft.value = '';
   return ask(question);
  }

  function sendOnEnter(event) {
   if (event.isComposing) return;
   event.preventDefault();
   send();
  }

  return {thread,draft,messages,pending,advisorActions,selectAction,send,sendOnEnter};
 },
 template:`<section class="hv-call">
  <div class="hv-call-context"><strong>{{customer.name}}</strong><span> · 电话沟通</span></div>
  <div ref="thread" class="hv-call-thread" role="log" :aria-busy="pending">
   <article class="hv-call-message" data-advisor-actions>
    <div class="hv-call-byline"><span class="hv-call-agent"><van-icon name="chat-o"/></span>AI随访建议</div>
    <div class="hv-call-bubble hv-advisor-actions">
     <van-button v-for="[key,label] in advisorActions" :key="key" type="primary" plain size="small"
      :disabled="pending" @click="selectAction(key,label)">{{label}}</van-button>
    </div>
   </article>
   <article v-for="(message,index) in messages" :key="index" class="hv-call-message"
    :class="{'hv-call-message--staff':message.role==='user'}" :data-call-role="message.role">
    <div v-if="message.role==='assistant'" class="hv-call-byline"><span class="hv-call-agent"><van-icon name="chat-o"/></span>AI随访建议</div>
    <p class="hv-call-bubble">{{message.text}}</p>
   </article>
  </div>
  <van-form class="hv-call-composer" @submit="send">
   <van-field v-model="draft" class="hv-call-input" type="textarea" :rows="1" :maxlength="500" :autosize="{maxHeight:100}"
    placeholder="输入你的问题" aria-label="输入你的问题" @keydown.enter.exact="sendOnEnter"/>
   <van-button type="primary" native-type="submit" icon="guide-o" aria-label="发送" :loading="pending" :disabled="!draft.trim()"/>
  </van-form>
 </section>`
};
