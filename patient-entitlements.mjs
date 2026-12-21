import {MOBILE_DATE} from './patient-showcase-data.mjs?v=20261028c';

// Prototype voucher issuance only. Displaying a code never consumes a service.
export function issueEntitlementCode(p,index,{today=MOBILE_DATE,now=Date.now(),makeCode=()=>String(10000000+crypto.getRandomValues(new Uint32Array(1))[0]%90000000)}={}){
 const m=p.membership,r=m?.rights?.[index];
 if(!p.logged)throw Error('请先登录后查看核销码');
 if(!Number.isInteger(index)||!r)throw Error('未找到这项服务权益');
 if(r.free===true||['随访','阶段评估'].includes(r.name))throw Error('免费服务不扣次，无需核销');
 if(r.medicalGrade===true||r.requiresHospital===true)throw Error('医疗级服务请前往互联网医院使用，不在本平台核销');
 if(!Number.isInteger(r.total)||!Number.isInteger(r.used)||r.used<0||r.used>=r.total)throw Error('这项权益已无剩余次数');
 if(!m.start||!m.end||today<m.start||today>m.end)throw Error('这项权益不在服务有效期内');
 const key=[p.id,m.serviceId||p.cycle.id,m.start,m.end,index,r.name,r.used].join('|');
 const active=(p.entitlementCodes||[]).find(c=>c.key===key&&c.status==='待核销'&&c.expiresAt>now);
 if(active)return active;
 const code={key,code:makeCode(),name:r.name,patientId:p.id,serviceId:m.serviceId,rightIndex:index,usedBefore:r.used,quantity:1,status:'待核销',createdAt:now,expiresAt:now+15*60*1000};
 p.entitlementCodes??=[];p.entitlementCodes.push(code);
 return code;
}
