/* 移动端统一组件层 · ui-registry v1
 *
 * 目的：把患者端与健管师 H5 的界面组件收敛为一层，页面只写 uni-* 组件，
 *       不再逐页散写 van-*，也不再各自定义字号、间距、圆角与状态色。
 *
 * 命名与属性取自 uni-app 基础组件与 uni-ui 扩展组件规范：
 *   https://uniapp.dcloud.net.cn/component/
 * 当前渲染实现仍是 Vant 4（浏览器版），因此接入本层不改变现有页面观感；
 * 将来若整体迁入 uni-app 工程，只需替换本文件的注册实现，页面模板不用改。
 *
 * 使用（页面入口，放在 app.use(vant) 之后）：
 *   import {installMobileUI} from './mobile-ui/ui-registry.mjs';
 *   installMobileUI(app);
 */

const {h, resolveComponent} = window.Vue;

const pick = (props, keys) => {
  const out = {};
  for (const key of keys) {
    if (props[key] !== undefined && props[key] !== null) out[key] = props[key];
  }
  return out;
};

/* uni-app 与 Vant 的类型名差异集中在此，避免散落到各页面 */
const BUTTON_TYPE = {primary: 'primary', default: 'default', warn: 'warning', danger: 'danger'};
const BUTTON_SIZE = {default: 'normal', mini: 'small'};
const TAG_TYPE = {default: 'default', primary: 'primary', success: 'success', warning: 'warning', danger: 'danger', error: 'danger'};
const INPUT_TYPE = {text: 'text', textarea: 'textarea', number: 'digit', digit: 'digit', idcard: 'idcard', password: 'password', tel: 'tel'};
const POPUP_POSITION = {center: 'center', bottom: 'bottom', top: 'top', left: 'left', right: 'right'};

/** 统一按钮：主操作、次操作、行内小操作共用一种写法 */
const UniButton = {
  name: 'UniButton',
  setup(props, {slots}) {
    return () => {
      const VantButton = resolveComponent('van-button');
      return h(VantButton, {
        ...pick(props, ['block', 'plain', 'round', 'square', 'disabled', 'loading', 'loadingText', 'icon', 'color', 'nativeType', 'hairline']),
        type: BUTTON_TYPE[props.type] || props.type,
        size: BUTTON_SIZE[props.size] || props.size
      }, slots);
    };
  },
  props: {
    type: {type: String, default: 'default'},
    size: {type: String, default: 'default'},
    block: {type: Boolean, default: false},
    plain: {type: Boolean, default: false},
    round: {type: Boolean, default: false},
    square: {type: Boolean, default: false},
    disabled: {type: Boolean, default: false},
    loading: {type: Boolean, default: false},
    loadingText: {type: String, default: ''},
    icon: {type: String, default: ''},
    color: {type: String, default: ''},
    nativeType: {type: String, default: 'button'},
    hairline: {type: Boolean, default: true}
  }
};

/** 列表容器：承载一组列表项，外框只在这里出现一次 */
const UniList = {
  name: 'UniList',
  setup(props, {slots, attrs}) {
    return () => h('div', {...attrs, class: ['ui-list', {'ui-list--plain': props.border === false}, attrs.class]}, slots.default ? slots.default() : null);
  },
  props: {
    border: {type: [Boolean, String], default: true}
  }
};

/** 列表项：标题、说明、右侧值、箭头、右侧插槽 */
const UniListItem = {
  name: 'UniListItem',
  setup(props, {slots}) {
    return () => {
      const VantCell = resolveComponent('van-cell');
      const scoped = {
        icon: slots.header,
        title: slots.body || slots.title,
        label: slots.note,
        value: slots.footer || slots.value,
        'right-icon': slots['right-icon']
      };
      const slotMap = {};
      for (const [key, fn] of Object.entries(scoped)) {
        if (fn) slotMap[key] = fn;
      }
      if (!scoped.title && !slots.default) slotMap.title = () => props.title;
      if (!scoped.value && props.value !== '') slotMap.value = () => props.value;
      return h(VantCell, {
        ...pick(props, ['clickable', 'center', 'border', 'required', 'icon', 'size', 'titleClass', 'valueClass']),
        title: slotMap.title ? undefined : props.title,
        label: slotMap.label ? undefined : props.note,
        value: slotMap.value ? undefined : props.value,
        isLink: props.showArrow === true || props.showArrow === 'arrow',
        arrowDirection: props.showArrow === 'down' ? 'down' : undefined
      }, slotMap);
    };
  },
  props: {
    title: {type: [String, Number], default: ''},
    note: {type: [String, Number], default: ''},
    value: {type: [String, Number], default: ''},
    showArrow: {type: [Boolean, String], default: false},
    clickable: {type: Boolean, default: true},
    center: {type: Boolean, default: true},
    border: {type: Boolean, default: true},
    required: {type: Boolean, default: false},
    icon: {type: String, default: ''},
    size: {type: String, default: ''},
    titleClass: {type: [String, Array, Object], default: ''},
    valueClass: {type: [String, Array, Object], default: ''}
  }
};

/** 图标：统一尺寸与颜色的引用方式 */
const UniIcons = {
  name: 'UniIcons',
  setup(props) {
    return () => {
      const VantIcon = resolveComponent('van-icon');
      return h(VantIcon, {name: props.type || props.name, size: props.size, color: props.color, class: props.customClass});
    };
  },
  props: {
    type: {type: String, default: ''},
    name: {type: String, default: ''},
    size: {type: [String, Number], default: '24px'},
    color: {type: String, default: ''},
    customClass: {type: [String, Array, Object], default: ''}
  }
};

/** 标签：状态、分类、属性共用一个组件，文字必须自带含义 */
const UniTag = {
  name: 'UniTag',
  setup(props, {slots}) {
    return () => {
      const VantTag = resolveComponent('van-tag');
      return h(VantTag, {
        ...pick(props, ['plain', 'round', 'mark', 'color', 'textColor', 'closeable', 'size']),
        type: TAG_TYPE[props.type] || props.type
      }, slots.default ? slots.default() : props.text);
    };
  },
  props: {
    text: {type: [String, Number], default: ''},
    type: {type: String, default: 'default'},
    plain: {type: Boolean, default: false},
    round: {type: Boolean, default: false},
    mark: {type: Boolean, default: false},
    color: {type: String, default: ''},
    textColor: {type: String, default: ''},
    closeable: {type: Boolean, default: false},
    size: {type: String, default: ''}
  }
};

/** 空态：无资料时如实显示，不用示例内容填充 */
const UniEmpty = {
  name: 'UniEmpty',
  setup(props, {slots}) {
    return () => {
      const VantEmpty = resolveComponent('van-empty');
      return h('div', {class: 'ui-empty'}, [
        h(VantEmpty, {description: props.text, image: props.image, imageSize: props.imageSize}, slots.default ? {'default': slots.default} : undefined)
      ]);
    };
  },
  props: {
    text: {type: String, default: '暂无内容'},
    image: {type: String, default: 'default'},
    imageSize: {type: [String, Number], default: ''}
  }
};

/** 输入：单行与多行共用，标签、必填、清除沿用主题 */
const UniEasyinput = {
  name: 'UniEasyinput',
  emits: ['update:modelValue', 'input', 'blur', 'focus'],
  setup(props, {emit, slots}) {
    return () => {
      const VantField = resolveComponent('van-field');
      return h(VantField, {
        ...pick(props, ['label', 'placeholder', 'disabled', 'readonly', 'required', 'clearable', 'maxlength', 'rows', 'autosize', 'labelWidth', 'labelAlign', 'error', 'errorMessage', 'formatter', 'inputAlign']),
        type: INPUT_TYPE[props.type] || props.type,
        modelValue: props.modelValue,
        'onUpdate:modelValue': value => emit('update:modelValue', value),
        onInput: value => emit('input', value),
        onBlur: event => emit('blur', event),
        onFocus: event => emit('focus', event)
      }, slots);
    };
  },
  props: {
    modelValue: {type: [String, Number], default: ''},
    label: {type: String, default: ''},
    placeholder: {type: String, default: ''},
    type: {type: String, default: 'text'},
    rows: {type: [String, Number], default: 1},
    autosize: {type: [Boolean, Object], default: false},
    disabled: {type: Boolean, default: false},
    readonly: {type: Boolean, default: false},
    required: {type: Boolean, default: false},
    clearable: {type: Boolean, default: true},
    maxlength: {type: [String, Number], default: null},
    labelWidth: {type: [String, Number], default: ''},
    labelAlign: {type: String, default: 'left'},
    inputAlign: {type: String, default: 'left'},
    error: {type: Boolean, default: false},
    errorMessage: {type: String, default: ''},
    formatter: {type: Function, default: null}
  }
};

/** 表单容器：只负责分组与字段间距，字段本身仍由 uni-easyinput 或业务控件承担 */
const UniForms = {
  name: 'UniForms',
  setup(props, {slots, attrs}) {
    return () => h('div', {class: ['ui-forms', attrs.class]}, [
      slots.default ? slots.default() : null,
      props.note ? h('p', {class: 'ui-forms__note'}, props.note) : null
    ]);
  },
  props: {
    note: {type: String, default: ''}
  }
};

const UniFormsItem = {
  name: 'UniFormsItem',
  setup(props, {slots}) {
    return () => h('div', {class: ['ui-forms__item', {'is-required': props.required}]}, slots.default ? slots.default() : null);
  },
  props: {
    label: {type: String, default: ''},
    required: {type: Boolean, default: false},
    name: {type: String, default: ''}
  }
};

/** 弹层：短内容确认、长内容浏览共用，位置与圆角统一 */
const UniPopup = {
  name: 'UniPopup',
  emits: ['update:show', 'close', 'click-overlay', 'open'],
  setup(props, {emit, slots}) {
    return () => {
      const VantPopup = resolveComponent('van-popup');
      return h(VantPopup, {
        show: props.show,
        position: POPUP_POSITION[props.type] || props.type,
        round: props.round,
        safeAreaInsetBottom: props.safeAreaInsetBottom,
        closeOnClickOverlay: props.closeOnClickOverlay,
        closeable: props.closeable,
        duration: props.duration,
        'onUpdate:show': value => emit('update:show', value),
        onClose: () => emit('close'),
        onClickOverlay: () => emit('click-overlay'),
        onOpen: () => emit('open')
      }, slots);
    };
  },
  props: {
    show: {type: Boolean, default: false},
    type: {type: String, default: 'center'},
    round: {type: Boolean, default: true},
    closeable: {type: Boolean, default: false},
    safeAreaInsetBottom: {type: Boolean, default: true},
    closeOnClickOverlay: {type: Boolean, default: true},
    duration: {type: [String, Number], default: null}
  }
};

/** 分区标题：页面内分组统一用它，不另写标题样式 */
const UniSection = {
  name: 'UniSection',
  setup(props, {slots}) {
    return () => h('section', {class: 'ui-section'}, [
      h('div', {class: 'ui-section__head'}, [
        h('div', null, [
          h('h2', {class: 'ui-section__title'}, props.title),
          props.subTitle ? h('p', {class: 'ui-section__desc'}, props.subTitle) : null
        ]),
        props.extra ? h('div', {class: 'ui-section__extra'}, props.extra) : (slots.extra ? slots.extra() : null)
      ]),
      slots.default ? slots.default() : null
    ]);
  },
  props: {
    title: {type: String, default: ''},
    subTitle: {type: String, default: ''},
    extra: {type: String, default: ''}
  }
};

/** 卡片：内容容器统一用它，圆角与内边距不逐页设定 */
const UniCard = {
  name: 'UniCard',
  setup(props, {slots}) {
    return () => h('div', {class: ['ui-card', {'ui-card--plain': props.plain}]}, [
      (props.title || props.extra || slots.extra)
        ? h('div', {class: 'ui-card__head'}, [
            h('div', {class: 'ui-card__title'}, props.title),
            props.extra ? h('div', {class: 'ui-card__extra'}, props.extra) : (slots.extra ? slots.extra() : null)
          ])
        : null,
      h('div', {class: ['ui-card__body', {'ui-card__body--flush': props.flush}]}, slots.default ? slots.default() : null)
    ]);
  },
  props: {
    title: {type: String, default: ''},
    extra: {type: String, default: ''},
    plain: {type: Boolean, default: false},
    flush: {type: Boolean, default: false}
  }
};

/** 顶栏：标题、返回、右侧一个操作，不叠加第二个动作 */
const UniNavBar = {
  name: 'UniNavBar',
  setup(props, {slots}) {
    return () => {
      const VantNavBar = resolveComponent('van-nav-bar');
      return h(VantNavBar, {
        title: props.title,
        leftText: props.leftText,
        rightText: props.rightText,
        leftArrow: props.leftArrow,
        fixed: props.fixed,
        border: props.border,
        placeholder: props.fixed,
        safeAreaInsetTop: props.safeAreaInsetTop,
        zIndex: props.zIndex
      }, slots);
    };
  },
  props: {
    title: {type: String, default: ''},
    leftText: {type: String, default: ''},
    rightText: {type: String, default: ''},
    leftArrow: {type: Boolean, default: true},
    fixed: {type: Boolean, default: false},
    border: {type: Boolean, default: true},
    safeAreaInsetTop: {type: Boolean, default: true},
    zIndex: {type: [String, Number], default: 100}
  }
};

/** 加载更多：列表底部唯一的加载表达 */
const UniLoadMore = {
  name: 'UniLoadMore',
  setup(props) {
    return () => {
      const VantLoading = resolveComponent('van-loading');
      const text = props.contentText || {more: '上拉显示更多', loading: '正在加载', noMore: '没有更多了'}[props.status];
      return h('div', {class: 'ui-load-more'}, [
        props.status === 'loading' ? h(VantLoading, {size: '18px'}) : null,
        h('span', null, text)
      ]);
    };
  },
  props: {
    status: {type: String, default: 'more'},
    contentText: {type: String, default: ''}
  }
};

/** 安装：一次注册全部 uni-* 组件 */
export function installMobileUI(app) {
  const components = {
    'uni-button': UniButton,
    'uni-list': UniList,
    'uni-list-item': UniListItem,
    'uni-icons': UniIcons,
    'uni-tag': UniTag,
    'uni-empty': UniEmpty,
    'uni-easyinput': UniEasyinput,
    'uni-forms': UniForms,
    'uni-forms-item': UniFormsItem,
    'uni-popup': UniPopup,
    'uni-section': UniSection,
    'uni-card': UniCard,
    'uni-nav-bar': UniNavBar,
    'uni-load-more': UniLoadMore
  };
  for (const [name, component] of Object.entries(components)) {
    app.component(name, component);
  }
  return components;
}

export const MOBILE_UI_COMPONENTS = [
  'uni-button', 'uni-list', 'uni-list-item', 'uni-icons', 'uni-tag', 'uni-empty',
  'uni-easyinput', 'uni-forms', 'uni-forms-item', 'uni-popup', 'uni-section',
  'uni-card', 'uni-nav-bar', 'uni-load-more'
];
