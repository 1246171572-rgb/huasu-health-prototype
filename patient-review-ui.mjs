// Shared styles for the reviewed patient presentation.
export function ensurePatientReviewStyles(){
 if(typeof document==='undefined'||document.querySelector('link[data-patient-review-ui]'))return;
 const link=document.createElement('link');link.rel='stylesheet';link.href=new URL('./patient-review-ui.css',import.meta.url).href;link.dataset.patientReviewUi='';document.head.append(link);
}
