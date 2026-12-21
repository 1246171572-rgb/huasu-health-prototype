import {MOBILE_DATE} from './patient-showcase-data.mjs';

export function ageFromBirthDate(birthDate, today=MOBILE_DATE) {
  if (typeof birthDate !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)) return null;
  const date = new Date(birthDate + 'T00:00:00Z');
  if (!Number.isFinite(date.valueOf()) || date.toISOString().slice(0,10) !== birthDate) return null;
  const age = Number(today.slice(0,4)) - date.getUTCFullYear() - (today.slice(5) < birthDate.slice(5) ? 1 : 0);
  return age >= 0 && age <= 120 ? age : null;
}
