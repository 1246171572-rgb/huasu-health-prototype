// First-level presentation only. Vant supplies every decorative glyph.
export const PRODUCT_ICON_NAMES=Object.freeze({packages:'gift-o',food:'flower-o',life:'hotel-o',clean:'brush-o',hardware:'desktop-o',pressure:'like-o',sugar:'balance-o',lipid:'chart-trending-o',uric:'flower-o',heart:'smile-o'});
export const VantProductArtwork={
 name:'VantProductArtwork',props:{kind:{type:String,default:'packages'},label:String},
 setup(props){return{glyph:window.Vue.computed(()=>PRODUCT_ICON_NAMES[props.kind]||'gift-o')};},
 template:`<div class="review-product-art" :data-art-kind="kind" role="img" :aria-label="label"><span><van-icon :name="glyph" aria-hidden="true"/></span></div>`,
};
export const VantLotteryArtwork={
 name:'VantLotteryArtwork',
 props:{interactive:Boolean,spinning:Boolean,disabled:Boolean,rotation:{type:Number,default:0},remaining:{type:Number,default:1},cost:{type:Number,default:100},reward:{type:Number,default:20}},emits:['draw','settled'],
 setup(props){return{prizes:window.Vue.computed(()=>[{label:props.reward+'积分',icon:'points',x:50,y:18},{label:'幸福舱\n体验券',icon:'gift-o',x:79,y:35},{label:'饮食\n咨询券',icon:'chat-o',x:79,y:65},{label:'健康小礼',icon:'gift-o',x:50,y:82},{label:'谢谢参与',icon:'smile-o',x:21,y:65},{label:'50积分',icon:'points',x:21,y:35}])};},
 template:`<span class="review-lottery-card"><strong>幸运抽奖</strong><span>今日可抽 {{remaining}} 次</span><span class="review-lottery-wheel"><span class="review-lottery-disc" :style="{transform:'rotate('+rotation+'deg)'}" @transitionend="$event.target===$event.currentTarget&&$event.propertyName==='transform'&&$emit('settled')"><span v-for="prize in prizes" :key="prize.label" class="review-lottery-prize" :style="{left:prize.x+'%',top:prize.y+'%'}"><van-icon :name="prize.icon" aria-hidden="true"/><span>{{prize.label}}</span></span></span><van-button v-if="interactive" class="review-lottery-center" :disabled="disabled" :aria-busy="spinning" aria-label="抽一次" @click.stop="$emit('draw')">{{spinning?'抽奖中':'抽一次'}}</van-button><span v-else class="review-lottery-center">抽一次</span><span class="review-lottery-pointer" aria-hidden="true"></span></span><span>{{cost}}积分 / 次</span></span>`,
};
export const VantIndicatorCard={
 name:'VantIndicatorCard',props:{item:{type:Object,required:true}},
 setup(props){
  const {computed}=window.Vue;
  const records=computed(()=>props.item.records||[]);
  const points=computed(()=>{const rows=records.value,values=rows.map(row=>Number(row[1]));const min=Math.min(...values),max=Math.max(...values),spread=Math.max(max-min,.1);return rows.map((row,i)=>({x:56+i*528/Math.max(1,rows.length-1),y:42+(max-Number(row[1]))/spread*67,value:row[1],date:row[0]}));});
  const labels=computed(()=>[0,Math.floor((points.value.length-1)/2),points.value.length-1].filter((index,i,list)=>list.indexOf(index)===i).map(index=>points.value[index]).filter(Boolean));
  const line=computed(()=>points.value.map((p,i)=>(i?'L':'M')+p.x+','+p.y).join(' '));
  const area=computed(()=>line.value+(points.value.length?' L'+points.value.at(-1).x+',150 L56,150 Z':''));
  return {points,labels,line,area,date:computed(()=>String(props.item.date||'').replaceAll('-','.'))};
 },
 template:`<span class="review-indicator-native"><span class="review-indicator-native-head"><strong>{{item.label}}</strong><span><b>{{item.value}}</b><small>{{item.unit}}</small><time>{{date}}</time></span></span><svg class="review-indicator-native-chart" viewBox="0 0 640 202" role="img" :aria-label="item.label+'历史记录趋势'"><path d="M38 46H602 M38 96H602 M38 146H602" class="review-chart-grid"/><path :d="area" class="review-chart-area"/><path :d="line" class="review-chart-line"/><circle v-for="(point,index) in points" :key="index" :cx="point.x" :cy="point.y" r="6.5" class="review-chart-dot"/><text v-for="point in labels" :key="point.date" :x="point.x" :y="point.y-19" text-anchor="middle" class="review-chart-value">{{point.value}}</text><text v-for="(point,index) in labels" :key="'date-'+point.date" :x="labels.length===1?320:72+index*496/(labels.length-1)" y="185" text-anchor="middle" class="review-chart-date">{{point.date.slice(5).replace('-','.')}}</text></svg></span>`,
};
