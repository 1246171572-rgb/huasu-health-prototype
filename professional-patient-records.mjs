import baselineDefinition,{baselineHistoryGroup,baselinePatientHistoryFields,baselineRequestLabel} from './baseline-form-definition.mjs';
import {showcaseBaselineView} from './baseline-display-fixtures.mjs';
import {clientReportOriginal, clientReportRows} from './browser-report-store.mjs';
import {reportCategoryName} from './design-preview/patient-mine-member/reports.mjs';
import {metricFields} from './design-preview/patient-mine-member/archive.mjs';
import {browserSupplementVisible, emptyValue} from './intake-browser-contract.mjs';
import {createBrowserIntakeStore} from './intake-browser-store.mjs';
import {mobileShowcaseHistory} from './patient-li-shufen-mock.mjs';
import {clientBaselineHistory, readClientBaseline} from './pc-client-baseline-model.mjs';
import {pcDisplayCycle} from './pc-display-labels.mjs';

function memberRecords(customer, storage) {
 try {
  return JSON.parse(storage?.getItem('wenkang:patient-member:v1:' + customer.id) || 'null') || {};
 } catch {
  return {};
 }
}

const owns = (customer, row) =>
 (!row.customerId || row.customerId === customer.id) && (!row.patientId || row.patientId === customer.id);

export function professionalRecentMetrics(customer, storage = globalThis.localStorage) {
 if (!customer) return null;
 const metrics = memberRecords(customer, storage).metrics;
 if (!metrics?.date || !Array.isArray(metrics.recentKeys)) return null;
 const fields = metricFields.filter(field => metrics.recentKeys.includes(field.key) && !emptyValue(metrics[field.key]));
 return fields.length ? {date:metrics.date, source:metrics.source, fields:fields.map(field => ({
  ...field, value:metrics[field.key],
 }))} : null;
}

const membersAttachment = attachment => {
 if (!/^data:(?:image\/(?:jpeg|png|gif|webp|bmp|avif)|application\/(?:pdf|msword|octet-stream|vnd\.openxmlformats-officedocument\.wordprocessingml\.document));base64,/.test(attachment?.url || '')) return [];
 const type = attachment.url.slice(5, attachment.url.indexOf(';'));
 return [{name:attachment.name, type, data:attachment.url}];
};

export function professionalReportRows(customer, storage = globalThis.localStorage) {
 if (!customer) return [];
 const legacy = (customer.reports || []).filter(row => owns(customer, row));
 const known = new Map(clientReportRows(customer, legacy).map(row => [row.id, row]));
 for (const saved of memberRecords(customer, storage).uploadedReports || []) {
  if (!saved.id || !saved.title || !owns(customer, saved) || known.has(saved.id)) continue;
  known.set(saved.id, {
   id:saved.id, customerId:customer.id, name:saved.title, type:reportCategoryName(saved.kind) || '上传资料',
   date:saved.date, source:saved.source || '本人上传', status:saved.status || '待核对',
   attachments:membersAttachment(saved.attachment),
   mockText:(saved.rows || []).map(([label, value]) => [label, value].filter(Boolean).join('：')).join('\n'),
  });
 }
 return [...known.values()].sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
}

let memberOriginalUrl;
export async function openProfessionalReportOriginal(customer, report) {
 if (!customer || !report || !owns(customer, report)) return null;
 const resolved = await clientReportOriginal(customer, report);
 const attachment = resolved.attachments?.[0];
 if (!attachment?.data?.startsWith('data:application/')) return resolved;
 const blob = await (await fetch(attachment.data)).blob();
 if (memberOriginalUrl) URL.revokeObjectURL(memberOriginalUrl);
 memberOriginalUrl = URL.createObjectURL(blob);
 return {...resolved, attachments:[{...attachment, data:memberOriginalUrl}, ...resolved.attachments.slice(1)]};
}

const valuesText = value => Array.isArray(value) ? value.join('、') : value;
const fieldText = (field, value) => emptyValue(value) ? '未填写' : [valuesText(value), field.unit].filter(part => !emptyValue(part)).join(' ');
const savedTime = value => value?.slice(0, 16).replace('T', ' ');

function patientFields(snapshot, customer, overview) {
 const groups = new Map(), answers = new Map(snapshot.answers.map(row => [row.field_id, row]));
 const definitions = overview?.fields || snapshot.definition.fields;
 const history = baselinePatientHistoryFields(definitions, customer, snapshot.definition.fields);
 const shown = new Set(history.map(field => field.id));
 const fields = [...history.map(field => ({...field, group:baselineHistoryGroup})),
  ...definitions.filter(field => !shown.has(field.id))];
 for (const field of fields) {
  const answer = answers.get(field.id);
  const title = field.group || snapshot.definition.name;
  if (!groups.has(title)) groups.set(title, []);
  const rows = groups.get(title);
  rows.push({...field, display:field.displayOnly ? field.value : fieldText(field, overview?.values[field.id] ?? answer?.value)});
  for (const part of field.supplements || []) {
   if (!browserSupplementVisible(part, answer?.value)) continue;
   const value = answer?.supplements?.find(item => item.id === part.id)?.value;
   rows.push({...part, id:field.id + '/' + part.id, display:fieldText(part, value)});
  }
 }
 return [...groups].map(([name, rows]) => ({name, rows}));
}

function pcFields(state, definition) {
 const display = (field, value) => ({...field, display:fieldText(field, value)});
 const rows = fields => fields.map(field => display(field, state.answers?.[field.id]));
 const directions = definition.directions.filter(direction => state.selected?.includes(direction.id));
 return [
  {name:baselineHistoryGroup, rows:[display({...definition.request, label:baselineRequestLabel}, state.request), ...rows(definition.focus)]},
  {name:'共用基线指标', rows:rows(definition.common)},
  ...directions.map(direction => ({
   name:direction.name,
   rows:[...(direction.classification ? [display(direction.classification, state.classification?.[direction.id])] : []), ...rows(direction.fields)],
  })),
 ];
}

const statusLabels = {draft:'已暂存', completed:'已提交', submitted:'已提交', needs_update:'待补充', recorded:'已有记录'};
const readOnlyStorage = storage => storage && ({getItem:key => storage.getItem(key), setItem() {}});

export function professionalClientBaseline(customer, storage = globalThis.localStorage) {
 if (!customer) return {status:'未填写', updatedAt:'', groups:[], history:[]};
 const readStorage = readOnlyStorage(storage);
 const frozen = new Map([...(customer.history || []).map(row => row.cycle), customer.cycle]
  .filter(cycle => cycle?.enrollmentBaseline?.browserBaseline).map(cycle => [cycle.id, cycle.enrollmentBaseline.browserBaseline]));
 const history = clientBaselineHistory(customer, readStorage).map(row => {
  const snapshot = frozen.get(row.cycleId);
  const groups = snapshot?.definition ? patientFields(snapshot) : row.state && row.definition ? pcFields(row.state, row.definition) : [];
  return {...row, date:pcDisplayCycle(row.cycle), groups};
 });
 const browser = createBrowserIntakeStore({read:() => ({patients:[customer]}), storage:readStorage}).readBaseline(customer.id);
 const cycleSnapshot = customer.cycle?.enrollmentBaseline;
 const meta = customer.browserIntake?.baseline;
 const saved = browser.locked ? cycleSnapshot?.browserBaseline || meta?.submitted : meta?.draft || meta?.submitted;
 if (browser.receipt?.record_ref === 'mobile-showcase-baseline') {
  const values = Object.fromEntries(browser.answers.map(answer => [answer.field_id, answer.value]));
  const overview = showcaseBaselineView(customer, browser.definition.fields, values);
  return {status:'已锁定', editable:false, updatedAt:savedTime(browser.savedAt), groups:patientFields(browser, mobileShowcaseHistory, overview), history};
 }
 const lockedPcOnly = browser.locked && cycleSnapshot?.state && !cycleSnapshot.browserBaseline;
 if (!lockedPcOnly && saved?.definition) {
  return {
   status:browser.locked ? '已锁定' : statusLabels[browser.status] || '未填写', editable:!browser.locked,
   updatedAt:savedTime(saved.savedAt), groups:patientFields(saved, browser.locked ? null : customer), history,
  };
 }
 const state = readClientBaseline(customer, readStorage);
 return {
  status:browser.locked || state.locked ? '已锁定' : state.exists ? statusLabels[state.status] || '已有记录' : '未填写',
  editable:!browser.locked && !state.locked,
  updatedAt:savedTime(state.savedAt || saved?.savedAt),
  groups:state.exists ? pcFields(state, state.formDefinition || baselineDefinition) : [],
  history,
 };
}

const BaselineGroups = {
 props:{groups:{type:Array, required:true}},
 setup() {
  const {ref} = window.Vue;
  return {expanded:ref([])};
 },
 template:`<van-collapse v-model="expanded" :border="false">
  <van-collapse-item v-for="group in groups" :key="group.name" :name="group.name" :title="group.name">
   <van-cell v-for="field in group.rows" :key="field.id" :title="field.label" :label="field.display" :data-health-field="field.field_ref || field.id"/>
  </van-collapse-item>
 </van-collapse>`,
};

export const ProfessionalBaseline = {
 components:{BaselineGroups},
 props:{customer:{type:Object, required:true}},
 emits:['edit'],
 setup(props) {
  const {computed, ref} = window.Vue;
  return {baseline:computed(() => professionalClientBaseline(props.customer)), expanded:ref([])};
 },
 template:`<section class="hv-card" data-professional-baseline>
  <div class="hv-between"><h2>病种基线档案</h2><van-tag plain type="primary">{{baseline.status}}</van-tag></div>
  <p v-if="baseline.updatedAt" class="hv-muted">{{baseline.updatedAt}}</p>
  <baseline-groups v-if="baseline.groups.length" :groups="baseline.groups"/>
  <van-empty v-else description="暂无基线资料"/>
  <van-button v-if="baseline.editable" block type="primary" class="hv-baseline-action" @click="$emit('edit')">{{baseline.status==='未填写'?'填写基线问卷':baseline.status==='已暂存'?'继续填写基线问卷':'编辑基线问卷'}}</van-button>
 </section>
 <section class="hv-card">
  <h2>历史基线档案</h2>
  <van-collapse v-if="baseline.history.length" v-model="expanded" :border="false">
   <van-collapse-item v-for="row in baseline.history" :key="row.id" :name="row.id" :title="'第'+row.enrollmentNumber+'次入组'" :value="row.date">
    <p v-if="row.planName">{{row.planName}}</p>
    <p class="hv-muted">{{row.cycleState}}<template v-if="row.enrolledAt"> · {{row.enrolledAt.slice(0,10)}}</template></p>
    <baseline-groups v-if="row.groups.length" :groups="row.groups"/>
    <van-empty v-else description="该次入组未留存基线档案"/>
   </van-collapse-item>
  </van-collapse>
  <van-empty v-else description="暂无历史基线档案"/>
 </section>`,
};
