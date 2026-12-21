// Clip icons from the approved 1254px image without changing its source pixels.
export const CARE_REFERENCE_ATLAS = new URL('./assets/patient-preview/care-reference-20261105.png', import.meta.url).href;
export const CARE_REFERENCE_ATLAS_SIZE = 1254;
const fromReference = (x, y, width, height) => Object.freeze({x, y, width, height, displayWidth: Number((width * 390 / 550).toFixed(4))});

export const CARE_REFERENCE_ART = Object.freeze({
  plan: fromReference(84, 150, 90, 90),
  bag: fromReference(670, 149, 143, 108),
  'bag-small': fromReference(98, 256, 34, 34),
  glucose: fromReference(95, 711, 49, 66),
  done: fromReference(402, 712, 35, 35),
  leaf: fromReference(146, 896, 35, 34),
  movement: fromReference(310, 893, 38, 38),
  heart: fromReference(474, 895, 43, 36),
  bowl: fromReference(145, 963, 40, 35),
  'service-bowl': fromReference(687, 423, 53, 43),
  'service-movement': fromReference(685, 585, 62, 41),
  'service-heart': fromReference(686, 739, 55, 45),
  medication: fromReference(311, 962, 38, 37),
  book: fromReference(474, 964, 42, 34),
  calendar: fromReference(265, 528, 29, 29),
  followup: fromReference(205, 583, 30, 33),
  flag: fromReference(451, 583, 28, 34),
  robot: fromReference(83, 1090, 46, 40),
  doctor: fromReference(475, 81, 30, 31),
  headset: fromReference(1139, 77, 42, 37),
  mic: fromReference(490, 1092, 30, 35),
  wave: fromReference(542, 1097, 35, 26),
  back: fromReference(666, 80, 33, 31),
  arrow: fromReference(551, 260, 19, 24),
  'arrow-plain': fromReference(557, 817, 18, 23),
  'nav-home': fromReference(98, 1144, 35, 34),
  'nav-management': fromReference(204, 1142, 39, 36),
  'nav-education': fromReference(317, 1144, 35, 35),
  'nav-services': fromReference(426, 1143, 36, 36),
  'nav-mine': fromReference(534, 1143, 36, 36),
});

export const CareReferenceArt = {
  name: 'CareReferenceArt',
  props: {name: {type: String, required: true}, size: {type: [Number, String], default: null}},
  setup(props) {
    const {computed} = window.Vue;
    const art = computed(() => CARE_REFERENCE_ART[props.name] || null);
    const width = computed(() => {
      const requested = Number.parseFloat(props.size);
      return Number.isFinite(requested) && requested > 0 ? requested : art.value?.displayWidth || 0;
    });
    const frameStyle = computed(() => ({display: 'inline-block', position: 'relative', overflow: 'hidden', flexShrink: '0', width: width.value + 'px', height: (art.value ? width.value * art.value.height / art.value.width : 0) + 'px', verticalAlign: 'middle', pointerEvents: 'none', lineHeight: '0'}));
    const imageStyle = computed(() => {
      if (!art.value) return {};
      const scale = width.value / art.value.width;
      return {position: 'absolute', display: 'block', maxWidth: 'none', width: CARE_REFERENCE_ATLAS_SIZE * scale + 'px', height: CARE_REFERENCE_ATLAS_SIZE * scale + 'px', left: -art.value.x * scale + 'px', top: -art.value.y * scale + 'px', userSelect: 'none'};
    });
    return {art, frameStyle, imageStyle, atlas: CARE_REFERENCE_ATLAS};
  },
  template: `<span v-if="art" class="care-reference-art" :data-care-art="name" :style="frameStyle" aria-hidden="true"><img :src="atlas" :style="imageStyle" alt="" draggable="false"/></span>`,
};
