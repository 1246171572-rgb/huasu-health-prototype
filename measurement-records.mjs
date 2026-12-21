// Explicit groups are authoritative. Legacy readings are paired only when unique.
export const measurementTime = r => r.measuredAt || r.date || '';
export const measurementPeriod = r => {
 if (['晨间','晚间'].includes(r.period)) return r.period;
 const hour = /^\d{4}-\d{2}-\d{2}T(\d{2}):/.exec(measurementTime(r))?.[1];
 return hour === undefined ? '未分时段' : Number(hour) >= 5 && Number(hour) < 12 ? '晨间' : Number(hour) >= 17 ? '晚间' : '未分时段';
};
const sameContext = r => [measurementTime(r),r.source || '',r.scene || '',r.deviceId || '',r.cycleId || ''].join('|');
export function bloodPressureGroups(metrics = []) {
 const buckets = new Map();
 for (const r of metrics.filter(r => ['收缩压','舒张压'].includes(r.key) && r.unit === 'mmHg')) {
  const key = r.measurementGroupId ? 'group:' + r.measurementGroupId : 'legacy:' + sameContext(r);
  if (!buckets.has(key)) buckets.set(key, []);
  buckets.get(key).push(r);
 }
 const groups = [];
 for (const [key,rows] of buckets) {
  const high = rows.filter(r => r.key === '收缩压'), low = rows.filter(r => r.key === '舒张压');
  const paired = high.length === 1 && low.length === 1 && sameContext(high[0]) === sameContext(low[0]);
  for (const readings of paired ? [rows] : rows.map(r => [r])) {
   const first = readings.find(r => r.key === '收缩压') || readings[0];
   const sbp = readings.find(r => r.key === '收缩压')?.value, dbp = readings.find(r => r.key === '舒张压')?.value;
   const complete = sbp != null && dbp != null;
   const numeric = complete && Number.isFinite(sbp) && Number.isFinite(dbp) && sbp > dbp && dbp > 0;
   const excluded = readings.some(r => r.validForTrend === false || ['无效','已排除','invalid'].includes(r.qualityStatus));
   const verified = readings.every(r => r.verified === true);
   groups.push({id:paired ? (first.measurementGroupId || key) : first.id,measurementGroupId:first.measurementGroupId || '',ids:readings.map(r => r.id),date:measurementTime(first),source:first.source || '来源待补充',scene:first.scene || '',deviceId:first.deviceId || '',period:measurementPeriod(first),cycleId:first.cycleId || '',values:{...(sbp != null ? {sbp} : {}),...(dbp != null ? {dbp} : {})},complete,verified,valid:numeric && !excluded,excluded,qualityReason:readings.map(r => r.qualityReason).filter(Boolean).join('；'),status:!complete ? '待配对' : excluded || !numeric ? '质量待复核' : verified ? '已核对' : '待核对',readings});
  }
 }
 return groups.sort((a,b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
}
