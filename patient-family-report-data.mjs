import {MOBILE_SHOWCASE_ID} from './patient-showcase-data.mjs';

const members=[{id:'self',relation:'本人',avatar:'李'},{id:'daughter',relation:'女儿',avatar:'李'},{id:'spouse',relation:'配偶',avatar:'家'}];
const reportTypes=[{id:'stage',title:'阶段健康报告',date:'2026-11-30'},{id:'records',title:'健康记录报告',date:'2026-11-23'}];

// Both prototypes use the same six fictional report images for this account.
export const familyReportMembers=customerId=>customerId===MOBILE_SHOWCASE_ID?members:[];
export const familyReportsFor=member=>member?reportTypes.map(report=>({
 ...report,image:new URL('./assets/family-reports/'+member.id+'-'+report.id+'.svg',import.meta.url).href
})):[];
