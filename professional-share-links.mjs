import {PATIENT_SUPPORT_ENTRIES} from './patient-support-model.mjs';
import {WENKANG_ENTRIES} from './patient-wenkang-entries.mjs';
import {CARE_ENTRIES} from './patient-care-entries.mjs';

const notes = {
 questionnaire:'填写或查看本人基线档案',
 intake:'填写或查看本人基本资料',
};

export const PROFESSIONAL_PATIENT_ENTRIES = PATIENT_SUPPORT_ENTRIES.map(entry => ({
 ...entry,
 label:WENKANG_ENTRIES.find(item => item.route === entry.route)?.label || entry.label,
 note:notes[entry.route] || entry.note,
}));

const routes = {
 ...Object.fromEntries(PROFESSIONAL_PATIENT_ENTRIES.map(entry => [entry.route, entry.route])),
 questionnaire:'baseline-form',
 intake:'intake/chat',
 plan:CARE_ENTRIES.find(entry => entry.id === 'plan').route,
 assessment:'assessment-reports',
 education:'plan/education',
 followup:CARE_ENTRIES.find(entry => entry.id === 'followup').route,
};

const formalReportKinds = new Set(['initial','stage','end']);

export function resolvePatientSharedEntry(search) {
 const params = new URLSearchParams(search);
 const kind = params.get('entry');
 if (!Object.hasOwn(routes,kind)) return null;
 const candidate = params.get('assessment');
 const reportKind = kind === 'assessment' && formalReportKinds.has(candidate) ? candidate : null;
 return {kind,route:routes[kind],reportKind};
}

export function professionalPatientShareUrl(kind,baseUrl,{reportKind}={}) {
 if (!Object.hasOwn(routes,kind)) return '';
 const url = new URL('patient.html',baseUrl);
 url.searchParams.set('entry',kind);
 if (kind === 'assessment' && formalReportKinds.has(reportKind)) {
  url.searchParams.set('assessment',reportKind);
 }
 url.hash = routes[kind];
 return url.href;
}
