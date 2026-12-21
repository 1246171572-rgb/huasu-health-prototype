import {PatientAccompanyWecom} from './patient-accompany-wecom.mjs';

export const PatientHumanChat = {
  components: {PatientAccompanyWecom},
  props: {show: Boolean, page: Boolean},
  emits: ['update:show'],
  setup() {
    const {inject,computed,unref}=window.Vue,ctx=inject('previewContext');
    const patient=computed(()=>unref(ctx.patient));
    return {patient};
  },
  template: `<patient-accompany-wecom :show="show" purpose="contact" :manager="patient.manager" :patient-name="patient.name" @update:show="$emit('update:show',$event)"/>`,
};
