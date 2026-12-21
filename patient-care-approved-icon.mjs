// Native Vant glyphs from the approved first-level review. No new paths are drawn.
export const CARE_APPROVED_ICON_NAMES=Object.freeze({
 doctor:'user-o',plan:'notes-o',bag:'gift-o','bag-small':'gift-o',calendar:'calendar-o',
 followup:'friends-o',flag:'flag-o',glucose:'notes-o',done:'passed',
 leaf:'flower-o',movement:'fire-o',heart:'like-o',bowl:'smile-o',
 medication:'clock-o',book:'newspaper-o',arrow:'arrow','arrow-plain':'arrow',
 'service-bowl':'smile-o','service-movement':'fire-o','service-heart':'like-o',
});

export const CareApprovedIcon={
 name:'CareApprovedIcon',
 props:{name:{type:String,required:true},size:{type:[Number,String],default:null}},
 setup(props){
  const glyph=window.Vue.computed(()=>CARE_APPROVED_ICON_NAMES[props.name]||'');
  const iconStyle=window.Vue.computed(()=>props.size?{width:props.size+'px',height:props.size+'px',fontSize:props.size+'px'}:undefined);
  return {glyph,iconStyle};
 },
 template:`<span v-if="glyph" class="care-reference-art review-care-icon" :data-care-art="name" :data-review-icon="glyph" :style="iconStyle" aria-hidden="true"><van-icon :name="glyph" aria-hidden="true"/></span>`,
};
