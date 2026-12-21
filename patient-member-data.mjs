import { FULL_CASE_MOCK_VALUES } from './full-case-prototype-values.mjs';
import { isPatientAssessmentVisible } from './mobile-assessment-report.mjs';
import { MOBILE_SHOWCASE_ID } from './patient-showcase-data.mjs';
import { readClientAssessmentReports } from './pc-assessment-management.mjs';
import { clientPlanStage } from './pc-client-enrollment.mjs';
import { readProfileField } from './intake-browser-contract.mjs';
import { browserIntake } from './intake-browser-client.mjs';
import { ageFromBirthDate } from './profile-birth-date.mjs';

function profileFields(patient) {
  if (!patient) return {};
  if (patient.sourcePatientId) return {
    name: patient.name || '',
    sex: patient.sex || '',
    phone: patient.phone || '',
    birthDate: patient.birthDate || '',
    age: patient.age ?? ageFromBirthDate(patient.birthDate) ?? '',
    idCard: String(patient.idCard || '').replace(/^\d{14}(\d{3}[\dXx])$/, '＊＊＊＊＊＊＊＊$1'),
    contactName: patient.contactName || '',
    contactPhone: String(patient.contactPhone || '').replace(/^(\d{3})\d{4}(\d{4})$/, '$1＊＊＊＊$2'),
    address: patient.address || '',
  };
  const sample = patient.id === MOBILE_SHOWCASE_ID ? FULL_CASE_MOCK_VALUES : {};
  const field = (id, label) => readProfileField(patient, id) || sample[label] || '';
  const birthDate = field('acfld_59ffe9a27554','出生日期');
  return {
    name: patient.name || '',
    sex: patient.sex || patient.gender || '',
    phone: patient.phone || '',
    birthDate,
    age: ageFromBirthDate(birthDate) ?? (patient.age ?? ''),
    idCard: field('acfld_7718934ac3ff', '身份证号').replace(/^\d{14}(\d{3}[\dXx])$/, '＊＊＊＊＊＊＊＊$1'),
    contactName: field('acfld_a7abda4d16e4', '联系人姓名'),
    contactPhone: field('acfld_bacbdf9d841c', '联系人电话').replace(/^(\d{3})\d{4}(\d{4})$/, '$1＊＊＊＊$2'),
    address: (field('acfld_7b5a417b0ea3', '现住址')||field('acfld_46225de0e442', '户籍地址')).replace('（原型示例）', ''),
  };
}

function historyFields(patient) {
  const submitted = patient.cycle?.enrollmentBaseline?.browserBaseline || patient.browserIntake?.baseline?.submitted;
  const answer = indicatorId => {
    const fields = submitted?.definition?.fields || [];
    const ids = new Set(fields.filter(field => field.indicatorId === indicatorId).map(field => field.id));
    return submitted?.answers?.find(row => ids.has(row.field_id));
  };
  const diagnosis = answer('ind_51b10a63a60b');
  const other = diagnosis?.supplements?.find(part => part.id === 'other_detail')?.value;
  const diseases = Array.isArray(diagnosis?.value) && other
    ? diagnosis.value.map(value => value === '其他' ? other : value) : diagnosis?.value;
  return {
    date: submitted?.savedAt?.slice(0, 10) || '',
    answers: {
      diseases: patient.sourcePatientId ? patient.diseases : diseases ?? patient.diseases,
      familyHistory: patient.familyHistory,
      allergies: patient.allergies,
      surgeryHospitalHistory: patient.surgeryHospitalHistory,
      longTermMedication: patient.longTermMedication,
      goal: patient.sourcePatientId ? patient.healthDemand : answer('ind_adb053a2c98beccafff79c6c')?.value,
    },
  };
}

function metricFields(patient) {
  const entries = [...(patient.metrics || [])].sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));
  const value = (...labels) => entries.findLast(row => labels.includes(row.key))?.value;
  return {
    heartRate: value('心率或脉搏', '心率'), spo2: value('血氧', '血氧饱和度'),
    glucose: value('空腹血糖', '血糖'), systolic: value('收缩压'), diastolic: value('舒张压'),
    sleepHours: value('睡眠时长', '夜间睡眠时长'), weight: value('体重'), bmi: value('BMI'),
  };
}

const reportKinds = new Map([
  ['血常规', 'blood-count'], ['尿常规', 'urinalysis'], ['肝功能', 'liver-function'],
  ['肾功能', 'kidney-function'], ['血糖', 'blood-glucose'], ['血脂', 'blood-lipids'],
]);

function medicalUploads(patient, ownRows) {
  if (!patient) return [];
  const uploads = (patient.reports || []).filter(row => row.sourceType === 'user-upload' || row.source === '本人上传');
  const rows = [...uploads, ...ownRows.filter(row => !row.route &&
    (!patient.demoFiling || row.sourceType === 'user-upload' || row.fileUrl || row.source === '本人上传') &&
    (row.customerId === patient.id || (!row.customerId && (row.fileUrl || row.source === '本人上传'))))];
  return [...new Map(rows.map(row => [row.id, row])).values()].map(row => {
    const original = row.attachments?.[0];
    const url = row.fileUrl || original?.data || original?.url;
    const mime = row.fileType || original?.type || '';
    const type = mime.startsWith('image/') ? 'image' : mime === 'application/pdf' ? 'pdf' : 'word';
    return {
      id: row.id, title: row.title || row.name, date: row.date || '', source: '本人上传',
      kind: reportKinds.get(row.category || row.type) || 'other',
      rows: row.values?.map(({ key, value, unit }) => [key, [value, unit].filter(item => item != null && item !== '').join(' ')]),
      attachment: url ? { url, type, name: row.fileName || original?.name || row.title || row.name } : null,
    };
  });
}

export function createPatientMemberData(ctx, { go = ctx.go, back = ctx.back } = {}) {
  const { computed, reactive, unref, watch } = window.Vue;
  const patient = computed(() => unref(ctx.loggedIn) ? unref(ctx.patient) : null);
  const enrollmentStatus = computed(() => {
    if (!patient.value) return '待入组';
    if (!patient.value.sourcePatientId) return clientPlanStage(patient.value);
    const status = Number(patient.value.mySqlPlan?.statusCode);
    return status === 2 ? '已入组' : status === 4 ? '已出组' : '待入组';
  });
  const reportSeed = computed(() => medicalUploads(patient.value, ctx.ownReportRows?.() || []));
  const assessmentReports = computed(() => readClientAssessmentReports(patient.value, { readReview:false, includeSelf:true })
    .flatMap(group => group.reports.filter(isPatientAssessmentVisible))
    .sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))));
  const toast = message => window.vant.showToast(message);
  const state = reactive({ profile:{}, baseline:null, metrics:null, reminders:[], constitutionRecords:[], constitutionResults:[], uploadedReports:[], reportListsInitialized:false });
  let owner;
  let reportIds = new Set();
  const storageKey = id => 'wenkang:patient-member:v1:' + id;

  function readStored(id) {
    try { return JSON.parse(localStorage.getItem(storageKey(id)) || 'null') || {}; }
    catch { return {}; }
  }

  function persist(values = state) {
    if (!owner || patient.value?.id !== owner) return false;
    const { baseline, metrics } = patient.value.sourcePatientId ? readStored(owner) : values;
    const { constitutionRecords, constitutionResults, uploadedReports, reportListsInitialized } = values;
    const reports = uploadedReports.map(report => report.attachment?.url.startsWith('blob:') ? { ...report, attachment:null } : report);
    localStorage.setItem(storageKey(owner), JSON.stringify({ baseline, metrics, constitutionRecords, constitutionResults,
      uploadedReports:reports, reportListsInitialized, reportIds:[...reportIds] }));
    return true;
  }

  watch([patient, reportSeed], ([current, reports]) => {
    if (owner !== current?.id) {
      owner = current?.id;
      const saved = owner ? readStored(owner) : {};
      reportIds = new Set(saved.reportIds || []);
      state.baseline = current ? (enrollmentStatus.value === '已入组' ? historyFields(current) : saved.baseline || historyFields(current)) : null;
      state.metrics = current ? saved.metrics || metricFields(current) : null;
      state.constitutionRecords = saved.constitutionRecords || [];
      state.constitutionResults = saved.constitutionResults || [];
      state.uploadedReports = saved.uploadedReports || [];
      state.reportListsInitialized = Boolean(saved.reportListsInitialized);
    }
    state.profile = profileFields(current);
    if (current?.sourcePatientId) {
      state.baseline = historyFields(current);
      state.metrics = metricFields(current);
    }
    state.reminders = current?.reminders || [];
    for (const record of reports) {
      const existing = state.uploadedReports.find(row => row.id === record.id);
      if (existing && record.attachment && (!existing.attachment || existing.attachment.url.startsWith('blob:')))
        existing.attachment = record.attachment;
      if (!existing && !reportIds.has(record.id)) state.uploadedReports.push(record);
      reportIds.add(record.id);
    }
    if (current) state.reportListsInitialized = true;
  }, { immediate:true, flush:'sync' });

  watch(state, () => {
    try { persist(); }
    catch { toast('存储空间不足，资料在本页可查看'); }
  }, { deep:true });

  function saveConstitutionEntry(key, record) {
    const entries = [record, ...state[key]];
    try { if (!persist({ ...state, [key]: entries })) return false; }
    catch { return false; }
    state[key] = entries;
    return true;
  }

  async function saveProfile(values) {
    if (!patient.value?.id) throw Error('请先登录。');
    return ctx.saveAccountProfile(values);
  }

  function saveHealthHistory(answers) {
    const current=patient.value;
    if(!current?.browserIntake||current.sourcePatientId)return;
    if(enrollmentStatus.value==='已入组')throw Error('已入组档案仅供查阅。');
    const receipt=browserIntake.saveHealthHistory(current.id,answers);
    ctx.patient.value=browserIntake.patient(receipt.customerId);
    return receipt;
  }

  return { state, patient, enrollmentStatus, go, back, toast, assessmentReports, saveProfile, saveHealthHistory, reportSeed,
    saveConstitutionRecord: record => saveConstitutionEntry('constitutionRecords', record),
    saveConstitutionResult: result => saveConstitutionEntry('constitutionResults', result) };
}
