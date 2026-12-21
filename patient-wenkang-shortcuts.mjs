import {MEMBER_ACTIONS} from './patient-mine-entries.mjs';
import {PatientMinePages} from './patient-mine-pages.mjs';

export const PatientWenkangGuidance={
 props:{questions:Array,busy:Boolean,refreshing:Boolean},emits:['refresh','choose'],
 template:`<section class="wk-guided-questions" aria-label="引导问题"><div class="wk-refresh-row"><button aria-label="换一换引导问题" :aria-busy="refreshing" :disabled="busy" @click="$emit('refresh')"><span class="wk-refresh-icon" aria-hidden="true"><van-loading v-if="refreshing" size="16px" color="currentColor"/><van-icon v-else name="replay"/></span>换一换</button></div><div class="wk-question-list"><button v-for="item in questions" :key="item.text" class="wk-question-chip" :disabled="busy" @click="$emit('choose',item)">{{item.text}}</button></div></section>`
};

export const PatientWenkangShortcuts={
 name:'PatientWenkangShortcuts',components:{PatientMinePages},
 setup(){
  const {ref,inject,unref,nextTick,onMounted,onBeforeUnmount}=window.Vue;
  const ctx=inject('previewContext'),rail=ref(null),pages=ref(null),hasMore=ref(false);
  const updateOverflow=()=>{const area=rail.value;hasMore.value=Boolean(area&&area.scrollLeft+area.clientWidth<area.scrollWidth-2);};
  const next=()=>{const area=rail.value;if(area)area.scrollBy({left:Math.max(area.clientWidth-24,0),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});};
  const open=item=>{
   if(item.route==='management'){ctx.go('management');return;}
   const signedIn=Boolean(unref(ctx.loggedIn));
   if(!signedIn&&unref(ctx.accountState)==='signed-out'){
    ctx.ui.wenkangShortcutResume=item.route;ctx.goLogin('home');return;
   }
   pages.value.open(signedIn?item.route:'profile-form/'+encodeURIComponent(item.route));
  };
  const returned=()=>{
   const pending=ctx.ui.mineResumeAfterLogin;
   if(unref(ctx.loggedIn)&&MEMBER_ACTIONS.some(item=>item.route===pending?.route)){
    ctx.ui.mineResumeAfterLogin=null;nextTick(()=>pages.value.open(pending.route));
   }
  };
  let observer;
  onMounted(()=>{
   observer=new ResizeObserver(updateOverflow);observer.observe(rail.value);updateOverflow();
   const resume=ctx.ui.wenkangShortcutResume;
   if(unref(ctx.loggedIn)&&MEMBER_ACTIONS.some(item=>item.route===resume)){
    ctx.ui.wenkangShortcutResume=null;pages.value.open(resume);
   }
  });
  onBeforeUnmount(()=>observer?.disconnect());
  const first=['个人建档','上传报告'],last=['健康评估','养护方案'];
  const items=[...first.flatMap(label=>MEMBER_ACTIONS.filter(item=>item.label===label)),...MEMBER_ACTIONS.filter(item=>!first.includes(item.label)&&!last.includes(item.label)),...last.flatMap(label=>MEMBER_ACTIONS.filter(item=>item.label===label))];
  return{items,rail,pages,hasMore,updateOverflow,next,open,returned,navigate:ctx.go};
 },
 template:`<div class="wk-home-shortcuts"><nav class="wk-shortcut-bar" aria-label="健康功能快捷入口"><div id="wk-home-shortcut-rail" ref="rail" class="wk-shortcut-rail" @scroll.passive="updateOverflow"><van-button v-for="item in items" :key="item.route" round plain @click="open(item)">{{item.label}}</van-button></div><van-button class="wk-shortcut-next" icon="arrow" round plain aria-label="向右查看更多功能" aria-controls="wk-home-shortcut-rail" :disabled="!hasMore" @click="next"/></nav><patient-mine-pages ref="pages" mode="chat" @return="returned" @navigate="navigate"/></div>`
};
