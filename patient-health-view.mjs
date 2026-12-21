import {e} from './ui.mjs?v=20261028c';
import {latestPhysical} from './patient-core-model.mjs?v=20261028c';

// Shared presentation: health conditions change the records, never the page frame.
export const COMMON_METRICS=[['体重','kg'],['BMI','kg/m²'],['腰围','cm'],['睡眠时长','小时']];
export function healthMetricCards(p){
 return `<div class="core-physical">${COMMON_METRICS.map(([key,unit])=>{const m=latestPhysical(p,key);return `<div><span>${key}</span><strong>${m?e(m.value):'—'} <small>${unit}</small></strong><small>${m?e(m.date)+(m.verified===false?' · 待核对':''):'待记录'}</small></div>`;}).join('')}</div>`;
}
export function healthMetricPairs(p){
 const keys=[...new Set([...COMMON_METRICS.map(([key])=>key),...(p.metrics||[]).map(m=>m.key)])];
 return keys.map(key=>({key,current:latestPhysical(p,key),base:(p.cycle.baseline||[]).find(b=>b.key===key&&b.verified)})).filter(x=>x.current);
}
