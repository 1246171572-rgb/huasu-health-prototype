import {WENKANG_DIALOGUE_ENTRIES,resolveDialogueEntry} from './wenkang-capabilities.mjs';
import {profilePageState} from '../intake-browser-client.mjs';

const pageRoutes=Object.freeze({capture:'member/reports'});

// Browser-side system adapter. Page components provide render ports, not business decisions.
export function createWenkangDialogueAdapter({openForm,openPage,reportContext,operationResult,saveAnalysis,ask,loginFor}){
 let pageRenderer,attachment,analysisEvent;
 const fail=()=>ask('请依据系统结果告诉我当前能否办理。',{displayUser:false,dialogueEvent:'action_unavailable'});
 return {
  registerPageRenderer(render){pageRenderer=render;return()=>{if(pageRenderer===render)pageRenderer=null;};},
  activate(selected){
   const selectedRoute=selected?.route||selected?.id;
   const route=selectedRoute==='management-intro/general'?'standard-plans':selectedRoute;
   const entry=WENKANG_DIALOGUE_ENTRIES.find(item=>item.route===route);
   if(!entry)return fail();
   if((entry.requiresProfile||['intake','health-report'].includes(route))&&loginFor?.(selected))return;
   const state=profilePageState();
   const action=resolveDialogueEntry(route,state);if(action.available===false)return fail();
   reportContext(action.route==='capture');
   if(action.action==='open_profile')return openForm('basic_profile',{readOnly:state.status==='found'});
   if(action.action==='open_baseline')return openForm('disease_baseline',{readOnly:false});
   const page={...action,route:pageRoutes[action.route]||action.route,attachment:action.route==='capture'?attachment:null};
   if(action.presentation==='page')return openPage(page);
   (pageRenderer||openPage)(page);
   if(action.route==='capture')attachment=null;
  },
  attach(file){attachment=file;return ask('我选择了资料：'+file.name,{dialogueEvent:'attachment_selected'});},
  request(text){return ask(text);},
  async generateAnalysis({followUpOnReturn=true}={}){
   const state=profilePageState();
   if(state.status!=='found'||!state.baseline?.current_complete)throw Error('请先提交本人基线问卷。');
   const result=await ask('请根据本人已提交资料生成完整的非医疗健康管理客户自测报告。'+
    '请在评估正文中按以下标题逐段写一句简洁内容：健康诉求、生活方式、总体健康水平、主要风险项、改善项、需关注项、'+
    '健康风险提示、评估结论、生活干预、饮食养护、运动养护、睡眠与心理、复查随访、就医提示、下一步优先行动、需尽快处理、需长期坚持。'+
    '每段格式为“标题：内容”，缺失资料写未提供。指标及总体评分依据本人资料，不补造记录。',{displayUser:false,dialogueEvent:'analysis_requested'});
   if(!result?.analysisDraft)throw Error('本次综合分析尚未完成，请稍后再试。');
   const receipt=saveAnalysis(result.analysisDraft,result.conversationId);
   if(followUpOnReturn)analysisEvent={type:'analysis_saved',receipt_ref:receipt.record_ref};
   return receipt;
  },
  returned(result){
   const operationEvent=analysisEvent||operationResult?.()||(result?.status==='saved'&&result.record?.id
    ?{type:result.kind==='task'?'task_saved':result.kind==='service'?'service_saved':'commerce_saved',receipt_ref:result.record.id}:undefined);analysisEvent=null;
   // Viewing a page preserves the conversation; only new operation results need a reply.
   if(!operationEvent)return;
   return ask('我已从系统页面返回，请接续对话。',{displayUser:false,dialogueEvent:'page_exited',operationEvent});
  },
 };
}
