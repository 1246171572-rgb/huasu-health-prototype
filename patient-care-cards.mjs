import {CARE_ENTRIES,careEntry} from './patient-care-entries.mjs';
import {PatientPreviewNurture} from './patient-preview-nurture.mjs';

const shortcutCards={
 查看报告:{title:'我的健康报告',intro:'查看最新健康评估和已有历史报告。',icon:'records-o'},
 健康病史:{title:'我的健康病史',intro:'查看本人已有的健康病史记录。',icon:'description-o'},
 生活:{intro:'查看个人方案里的生活安排。',icon:'wap-home-o'},
 运动:{intro:'查看个人方案里的运动安排。',icon:'todo-list-o'},
 用药:{intro:'查看已有的用药记录和提醒。',icon:'bell'},
 心理:{intro:'查看个人方案中已有的心理支持安排。',icon:'smile-o'},
 教育:{intro:'查看个人方案中的健康教育安排。',icon:'description-o'},
 调理:{intro:'查看个人方案中已有的非医疗调理安排。',icon:'records-o'},
 更多:{intro:'展开方案里可查看的其他养护内容。',icon:'ellipsis'},
 收起:{intro:'回到默认的养护快捷入口。',icon:'arrow-up'},
};

export const PatientCareCards={
 name:'PatientCareCards',props:{route:String,overview:Boolean,items:Array,busy:Boolean},emits:['open'],
 setup(props){
  const {ref,computed,watch}=window.Vue,data=PatientPreviewNurture.setup({route:'management'});
  const entries=computed(()=>props.items?.map(item=>{
   const details=careEntry(item.route)||{};
   return {title:item.label,...details,...shortcutCards[item.label],...item,cta:item.label};
  })??CARE_ENTRIES);
  const active=ref(entries.value[0]?.route||''),feature=computed(()=>careEntry(props.route)||CARE_ENTRIES[0]);
  watch(entries,(next,previous)=>{
   const more=next.find(item=>item.route==='more');
   const previousMore=previous.find(item=>item.route==='more');
   if(active.value==='more'&&more?.expanded&&!previousMore?.expanded){
    active.value=next.find(item=>!previous.some(old=>old.route===item.route))?.route||'more';
   }else if(!next.some(item=>item.route===active.value)){
    active.value=more&&!more.expanded&&previousMore?.expanded?'more':next[0]?.route||'';
   }
  });
  const planDates=computed(()=>{
   const {start,end}=data.plan.value||{};
   return start&&end?data.shortDate(start)+' — '+data.shortDate(end):'';
  });
  const summary=item=>{
   if(item.id==='assessment')return '查看本人已确认的评估报告';
   if(!item.id)return '';
   const plan=data.plan.value;
   if(!plan)return item.id==='package'?(data.activePackage.value?data.packageName.value:'暂无服务包记录'):'暂无本人已确认的方案资料';
   return {plan:plan.title,execution:'查看每日与周期安排',followup:plan.frequency,metrics:'查看当前记录、目标及变化',contents:data.sections.map(item=>item.label).join(' · '),review:'随访记录 · 阶段报告',package:data.activePackage.value?data.packageName.value:'暂无服务包记录'}[item.id];
  };
  return {entries,active,feature,summary,planDates};
 },
 template:`<section class="care-feature-cards" :aria-label="overview?'养护介绍卡片':feature.label+'卡片'">
  <van-tabs v-if="overview" v-model:active="active" :swipe-threshold="4" :swipeable="Boolean(items)" animated>
   <van-tab v-for="(item,index) in entries" :key="item.route" :name="item.route" :title="item.label">
    <h3>{{item.title}}</h3><p class="care-feature-description">{{item.intro}}</p>
    <div class="care-feature-preview"><van-icon :name="item.icon"/><strong v-if="item.id">{{summary(item)}}</strong><span v-if="item.id==='plan'&&planDates">{{planDates}}</span></div>
    <van-button block round type="primary" :disabled="busy" :aria-expanded="item.expanded" @click="$emit('open',item.route)">{{item.cta}}<van-icon name="arrow"/></van-button><p class="care-feature-count">{{index+1}} / {{entries.length}}</p>
   </van-tab>
  </van-tabs>
  <div v-else-if="['plan','execution','followup'].includes(feature.id)" class="care-card-surface">
   <van-cell class="care-card care-home-cell" :title="feature.label" :label="[feature.id==='plan'?null:summary(feature),feature.cta].filter(Boolean).join(' · ')" :icon="feature.icon" :aria-label="feature.cta" is-link @click="$emit('open',feature.route)"/>
  </div>
  <section v-else class="care-feature-mini"><h3><van-icon :name="feature.icon"/>{{feature.label}}</h3><p>{{summary(feature)}}</p><van-button block round type="primary" @click="$emit('open',feature.route)">{{feature.cta}}<van-icon name="arrow"/></van-button></section>
 </section>`,
};
