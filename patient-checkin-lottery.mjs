import {VantLotteryArtwork} from './patient-vant-artwork.mjs';

// Fixed UI data only. No points, award records, limits or business state change.
const LOTTERY_UI_SAMPLE=Object.freeze({remaining:1,cost:100,reward:20});
export const PatientCheckinLottery={
 name:'PatientCheckinLottery',components:{VantLotteryArtwork},
 setup(){
  const {ref,onBeforeUnmount}=window.Vue;
  const spinning=ref(false),rotation=ref(0),result=ref(null);
  let revealTimer;
  const finishDraw=()=>{
   if(!spinning.value)return;
   window.clearTimeout(revealTimer);spinning.value=false;result.value=LOTTERY_UI_SAMPLE;
  };
  const draw=()=>{
   if(spinning.value)return;
   spinning.value=true;
   // The mock points prize is the top sector; pointer and button stay still.
   rotation.value+=360*5;
   revealTimer=window.setTimeout(finishDraw,3600);
  };
  const closeResult=()=>{result.value=null;};
  const confetti=Array.from({length:24},(_,i)=>({id:i,style:{'--piece-x':((i*37)%100)+'%','--piece-delay':(i%8)*-.19+'s','--piece-turn':(i*43)+'deg','--piece-color':['#f6b56b','#0083e6','#f2cc68','#87d5f6'][i%4]}}));
  onBeforeUnmount(()=>window.clearTimeout(revealTimer));
  return {spinning,rotation,result,mock:LOTTERY_UI_SAMPLE,draw,finishDraw,closeResult,confetti};
 },
 template:`<div class="pcx-lottery-wheel" :data-spinning="spinning">
  <vant-lottery-artwork interactive :rotation="rotation" :spinning="spinning" :disabled="spinning" :remaining="mock.remaining" :cost="mock.cost" :reward="mock.reward" @draw="draw" @settled="finishDraw"/>
  <van-popup :show="Boolean(result)" @update:show="!$event&&closeResult()" round closeable :close-on-click-overlay="false" class="pcx-lottery-win" aria-labelledby="pcx-lottery-win-title">
   <div v-if="result" class="pcx-lottery-win-body">
    <div class="pcx-win-celebration" aria-hidden="true">
     <i v-for="piece in confetti" :key="piece.id" class="pcx-win-confetti" :style="piece.style"></i>
     <svg v-for="side in ['left','right']" :key="side" class="pcx-win-firework" :class="'is-'+side" viewBox="0 0 100 100"><g v-for="angle in [0,45,90,135,180,225,270,315]" :key="angle" :transform="'rotate('+angle+' 50 50)'"><path d="M50 12V25 M50 4V7"/><circle cx="50" cy="32" r="2"/></g></svg>
     <van-icon name="star" class="pcx-win-star is-one"/><van-icon name="star" class="pcx-win-star is-two"/>
    </div>
    <p class="pcx-win-eyebrow">幸运好礼</p>
    <h2 id="pcx-lottery-win-title">恭喜抽中</h2>
    <div class="pcx-win-gift" aria-hidden="true"><van-icon name="gift"/><span><van-icon name="star"/></span></div>
    <div class="pcx-win-prize"><strong>{{result.reward}}</strong><span>积分</span></div>
    <van-button block type="primary" class="pcx-win-accept" @click="closeResult">开心收下</van-button>
   </div>
  </van-popup>
 </div>`,
};
