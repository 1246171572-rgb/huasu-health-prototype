// Static projection of current PC definitions. UI samples only; no runtime initialization.
export const HEALTH_QUESTIONNAIRE_GROUPS=[
 {
  "id": "body",
  "title": "身体近况",
  "shortTitle": "近况",
  "icon": "notes-o",
  "fields": [
   {
    "key": "diseases",
    "formId": "acf_8557226989d1",
    "fieldRefId": "iref_1b6a8c32dcdc",
    "indicatorId": "ind_51b10a63a60b",
    "sourceFieldIds": [
     "acfld_59ac9bb6a26b",
     "acfld_b43b17dd500b"
    ],
    "label": "已有疾病",
    "sourceLabel": "已有疾病",
    "type": "multiselect",
    "unit": "",
    "options": [
     "无",
     "高血压",
     "糖尿病",
     "冠心病",
     "慢阻肺",
     "恶性肿瘤",
     "脑卒中",
     "严重精神障碍",
     "结核病",
     "肝炎",
     "其他法定传染病",
     "职业病",
     "其他"
    ],
    "title": "是否已有慢性病或其他确诊疾病？",
    "value": [
     "糖尿病"
    ]
   },
   {
    "key": "diseaseOther",
    "formId": "acf_8557226989d1",
    "fieldRefId": "iref_1b6a8c32dcdc",
    "indicatorId": "ind_51b10a63a60b",
    "sourceFieldIds": [
     "acfld_59ac9bb6a26b",
     "acfld_b43b17dd500b"
    ],
    "label": "其他说明",
    "sourceLabel": "其他说明",
    "type": "text",
    "unit": "",
    "options": [],
    "title": "其他已确诊疾病名称",
    "value": "",
    "supplementId": "other_detail",
    "when": {
     "key": "diseases",
     "value": "其他"
    },
    "wide": true
   },
   {
    "key": "goal",
    "formId": "acf_14112f1319f5",
    "fieldRefId": "iref_07dfc21cd4b86e87e6645181",
    "indicatorId": "ind_adb053a2c98beccafff79c6c",
    "sourceFieldIds": [],
    "label": "本人最希望改善的内容",
    "sourceLabel": "本人最希望改善的内容",
    "type": "textarea",
    "unit": "",
    "options": [],
    "title": "这次最想改善什么？",
    "value": "规律进餐、睡好觉、坚持活动",
    "wide": true
   },
   {
    "key": "discomfort",
    "formId": "acf_14112f1319f5",
    "fieldRefId": "iref_a5354db560e6b41cc22aed72",
    "indicatorId": "ind_e394e14c37b662ca181e0246",
    "sourceFieldIds": [],
    "label": "近期不适",
    "sourceLabel": "近期不适",
    "type": "select",
    "unit": "",
    "options": [
     "无",
     "有"
    ],
    "title": "最近有没有不舒服？",
    "value": "无"
   },
   {
    "key": "discomfortDetail",
    "formId": "acf_14112f1319f5",
    "fieldRefId": "iref_a5354db560e6b41cc22aed72",
    "indicatorId": "ind_e394e14c37b662ca181e0246",
    "sourceFieldIds": [],
    "label": "不适内容",
    "sourceLabel": "不适内容",
    "type": "textarea",
    "unit": "",
    "options": [],
    "title": "哪里不舒服？",
    "value": "",
    "supplementId": "attr_240b86b9a28c7cf13d5353c8",
    "when": {
     "key": "discomfort",
     "value": "有"
    },
    "wide": true
   },
   {
    "key": "height",
    "formId": "acf_14112f1319f5",
    "fieldRefId": "iref_dae7e238015d",
    "indicatorId": "ind_2763b73dd129",
    "sourceFieldIds": [
     "acfld_afaa9f8d91b6"
    ],
    "label": "身高",
    "sourceLabel": "身高",
    "type": "number",
    "unit": "cm",
    "options": [],
    "title": "身高",
    "value": "",
    "compact": true
   },
   {
    "key": "weight",
    "formId": "acf_14112f1319f5",
    "fieldRefId": "iref_47e841651565",
    "indicatorId": "ind_38f7c7e22faf",
    "sourceFieldIds": [
     "acfld_324b0879ed74"
    ],
    "label": "体重",
    "sourceLabel": "体重",
    "type": "number",
    "unit": "kg",
    "options": [],
    "title": "体重",
    "value": "71.4",
    "compact": true
   },
   {
    "key": "waist",
    "formId": "acf_14112f1319f5",
    "fieldRefId": "iref_cfc14224795e",
    "indicatorId": "ind_cd4bf59218d6",
    "sourceFieldIds": [
     "acfld_61bbac74846b"
    ],
    "label": "腰围",
    "sourceLabel": "腰围",
    "type": "number",
    "unit": "cm",
    "options": [],
    "title": "腰围",
    "value": "",
    "compact": true
   }
  ]
 },
 {
  "id": "food",
  "title": "饮食作息",
  "shortTitle": "作息",
  "icon": "flower-o",
  "warm": true,
  "fields": [
   {
    "key": "vegetables",
    "formId": "acf_6fcc51878504",
    "fieldRefId": "iref_e130649639ea",
    "indicatorId": "ind_3ae59684d803",
    "sourceFieldIds": [
     "acfld_efe0d2745254"
    ],
    "label": "蔬菜摄入量",
    "sourceLabel": "蔬菜摄入量",
    "type": "number",
    "unit": "g/日",
    "options": [],
    "title": "每天吃蔬菜",
    "value": "300",
    "compact": true
   },
   {
    "key": "fruit",
    "formId": "acf_6fcc51878504",
    "fieldRefId": "iref_558c08f5b860",
    "indicatorId": "ind_79dc68ad64a6",
    "sourceFieldIds": [
     "acfld_efe0d2745254"
    ],
    "label": "水果摄入量",
    "sourceLabel": "水果摄入量",
    "type": "number",
    "unit": "g/日",
    "options": [],
    "title": "每天吃水果",
    "value": "150",
    "compact": true
   },
   {
    "key": "water",
    "formId": "acf_6fcc51878504",
    "fieldRefId": "iref_f1e837fc4e8f",
    "indicatorId": "ind_3d8d1bb993ad",
    "sourceFieldIds": [
     "acfld_b79877204e73"
    ],
    "label": "饮水量",
    "sourceLabel": "饮水量",
    "type": "number",
    "unit": "mL/日",
    "options": [],
    "title": "每天喝水",
    "value": "1500",
    "compact": true
   },
   {
    "key": "sleep",
    "formId": "acf_6fcc51878504",
    "fieldRefId": "iref_ea99670838dc",
    "indicatorId": "ind_a68bb6e79f3d",
    "sourceFieldIds": [
     "acfld_7b1fdc316294"
    ],
    "label": "夜间睡眠时长",
    "sourceLabel": "夜间睡眠时长",
    "type": "number",
    "unit": "小时/晚",
    "options": [],
    "title": "每晚实际睡眠",
    "value": "6.8",
    "compact": true
   },
   {
    "key": "fatigue",
    "formId": "acf_6fcc51878504",
    "fieldRefId": "iref_77b6356a2412",
    "indicatorId": "ind_02ecb0388f08",
    "sourceFieldIds": [
     "acfld_64cb8c364c30"
    ],
    "label": "疲乏",
    "sourceLabel": "疲乏",
    "type": "text",
    "unit": "天/周",
    "options": [],
    "title": "近7天疲乏几天？",
    "value": "1",
    "inputMode": "numeric"
   }
  ]
 },
 {
  "id": "activity",
  "title": "活动烟酒",
  "shortTitle": "活动",
  "icon": "guide-o",
  "fields": [
   {
    "key": "activity",
    "formId": "acf_cebd3239aec7",
    "fieldRefId": "iref_88cf54d96d18",
    "indicatorId": "ind_cdfc97a18659",
    "sourceFieldIds": [
     "acfld_ed80dd4305e1"
    ],
    "label": "一般活动周总时长",
    "sourceLabel": "一般活动周总时长",
    "type": "number",
    "unit": "分钟/周",
    "options": [],
    "title": "每周活动总时长",
    "value": "120",
    "compact": true
   },
   {
    "key": "sitting",
    "formId": "acf_a185d07b977a",
    "fieldRefId": "iref_05acc2f683c9",
    "indicatorId": "ind_a45b28cc2b01",
    "sourceFieldIds": [
     "acfld_c4f540d8754e"
    ],
    "label": "久坐时长",
    "sourceLabel": "久坐时长",
    "type": "number",
    "unit": "小时/日",
    "options": [],
    "title": "每天坐多久",
    "value": "7",
    "compact": true
   },
   {
    "key": "smoking",
    "formId": "acf_0c8683ba37a8",
    "fieldRefId": "iref_93e449cbc66b",
    "indicatorId": "ind_ff94095249ee",
    "sourceFieldIds": [
     "acfld_ba9835f38d49"
    ],
    "label": "吸烟状态",
    "sourceLabel": "吸烟状态",
    "type": "select",
    "unit": "",
    "options": [
     "从不",
     "已戒",
     "目前吸烟"
    ],
    "title": "现在吸烟吗？",
    "value": "从不"
   },
   {
    "key": "cigarettes",
    "formId": "acf_6fcc51878504",
    "fieldRefId": "iref_49ab08ae43a2",
    "indicatorId": "ind_ad8d94f5a1e2",
    "sourceFieldIds": [
     "acfld_ad3e9756a099"
    ],
    "label": "日吸烟量",
    "sourceLabel": "日吸烟量",
    "type": "number",
    "unit": "支/日",
    "options": [],
    "title": "每天吸烟量",
    "value": "0",
    "when": {
     "key": "smoking",
     "value": "目前吸烟"
    }
   },
   {
    "key": "alcohol",
    "formId": "acf_3297eb80d83b",
    "fieldRefId": "iref_075f33c56127",
    "indicatorId": "ind_e9acf9d5252f",
    "sourceFieldIds": [
     "acfld_a4c2451c924c"
    ],
    "label": "饮酒频次",
    "sourceLabel": "饮酒频次",
    "type": "number",
    "unit": "次/周",
    "options": [],
    "title": "每周喝酒几次？",
    "value": "0"
   }
  ]
 },
 {
  "id": "feelings",
  "title": "情绪支持",
  "shortTitle": "心情",
  "icon": "smile-o",
  "fields": [
   {
    "key": "mood",
    "formId": "acf_ad29bf3f9777",
    "fieldRefId": "iref_689dfa8798b0",
    "indicatorId": "ind_ea483c799a04",
    "sourceFieldIds": [
     "acfld_24cba1faa268"
    ],
    "label": "情绪困扰",
    "sourceLabel": "情绪困扰",
    "type": "text",
    "unit": "天/周",
    "options": [],
    "title": "近7天情绪困扰几天？",
    "value": "1",
    "inputMode": "numeric"
   },
   {
    "key": "friends",
    "formId": "acf_ad29bf3f9777",
    "fieldRefId": "iref_2a86618abe59",
    "indicatorId": "ind_5ad7973ee7bf",
    "sourceFieldIds": [
     "acfld_b34843aaca47"
    ],
    "label": "家人朋友交流频次",
    "sourceLabel": "家人朋友交流频次",
    "type": "number",
    "unit": "次/周",
    "options": [],
    "title": "每周和亲友交流几次？",
    "value": "3"
   }
  ]
 }
];
