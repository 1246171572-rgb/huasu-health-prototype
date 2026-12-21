import {useMineData} from './patient-mine-data.mjs';

import {familyReportMembers,familyReportsFor} from './patient-family-report-data.mjs';

export const PatientFamilyReports={
 name:'PatientFamilyReports',
 setup(){
  const {inject,ref,computed,watch}=window.Vue;
  const data=inject('mineData')||useMineData();
  const visible=ref(false),member=ref(null),selectedReport=ref(null),body=ref(null);
  const members=computed(()=>familyReportMembers(data.patient.value.id));
  const reports=computed(()=>familyReportsFor(member.value));
  const open=person=>{if(!data.loggedIn.value||!data.ownSample.value)return;member.value=person;selectedReport.value=null;visible.value=true;};
  const back=()=>{if(selectedReport.value){selectedReport.value=null;if(body.value)body.value.scrollTop=0;}else visible.value=false;};
  watch(()=>data.patient.value.id,()=>{visible.value=false;member.value=null;selectedReport.value=null;});
  watch(data.loggedIn,value=>{if(!value)visible.value=false;});
  return{ownSample:data.ownSample,members,reports,visible,member,selectedReport,body,open,back};
 },
 template:`<section class="mi-card mi-family" aria-label="我的家庭">
  <h2>我的家庭</h2>
  <div v-if="ownSample" class="mi-family-avatars mi-family-report-avatars"><button v-for="person in members" :key="person.id" :aria-label="person.relation+'的报告'" @click="open(person)"><span>{{person.avatar}}</span><strong>{{person.relation}}</strong></button></div>
  <van-empty v-else description="暂无已关联的家庭成员"/>
 </section>
 <van-popup v-model:show="visible" position="right" class="mi-detail mi-family-report-popup" aria-label="家庭成员报告" :duration="0.2">
  <van-nav-bar :title="selectedReport?selectedReport.title:member?.relation+'的报告'" left-arrow left-text="返回" @click-left="back"/>
  <main ref="body" class="mi-detail-body mi-family-report-body">
   <div v-if="selectedReport" class="mi-family-report-image"><img :src="selectedReport.image" :alt="member.relation+'的'+selectedReport.title"/></div>
   <section v-else class="mi-card mi-family-report-list"><van-cell v-for="report in reports" :key="report.id" :title="report.title" :label="report.date" icon="description-o" is-link @click="selectedReport=report"/></section>
  </main>
 </van-popup>`,
};
