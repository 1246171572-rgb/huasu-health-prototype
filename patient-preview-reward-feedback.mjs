// Presentation feedback only. The parent owns the claim action and points balance.
export const PatientPreviewRewardFeedback={
 name:'PatientPreviewRewardFeedback',
 props:{claimed:{type:Boolean,default:false}},
 setup(props){
  const {ref,watch}=window.Vue;
  const playing=ref(false);
  const coins=[
   {x:'-54px',turn:'-24deg'},
   {x:'-28px',turn:'16deg'},
   {x:'0px',turn:'-10deg'},
   {x:'28px',turn:'24deg'},
   {x:'54px',turn:'-18deg'},
  ];
  // Do not replay on initial render when a claim already exists.
  watch(()=>props.claimed,(claimed,previous)=>{
   playing.value=claimed&&previous===false;
  });
  const finish=()=>{playing.value=false;};
  return {playing,coins,finish};
 },
 template:`<div v-if="claimed" class="pp-reward-feedback-root">
  <p class="pp-reward-feedback-status" role="status" aria-live="polite"><van-icon name="success" aria-hidden="true"/><span>今日已领取</span></p>
  <span v-if="playing" class="pp-reward-feedback-coins" aria-hidden="true">
   <span v-for="(coin,index) in coins" :key="index" class="pp-reward-feedback-coin" :style="{'--pp-reward-feedback-x':coin.x,'--pp-reward-feedback-turn':coin.turn}" @animationend="finish"><van-icon name="gold-coin-o"/></span>
  </span>
 </div>`,
};
