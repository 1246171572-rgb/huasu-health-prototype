// Read-only selection of existing PC/person-plan fields; no new questions or scoring.
export const WENKANG_FIELD_GROUPS=[
 {
  "id": "body",
  "title": "身体记录",
  "fields": [
   {
    "fieldRefId": "iref_75840c6445e8",
    "indicatorId": "ind_38f7c7e22faf",
    "label": "体重",
    "unit": "kg",
    "sourceUnit": "kg",
    "value": "71.4",
    "formId": "acf_66c80b3d7651",
    "options": [],
    "type": "number",
    "sourceFieldIds": [
     "acfld_8282b1036cd8"
    ],
    "sourceLabel": "体重"
   }
  ]
 },
 {
  "id": "sleep",
  "title": "睡眠作息",
  "fields": [
   {
    "fieldRefId": "iref_ebcc81b66f66",
    "indicatorId": "ind_a68bb6e79f3d",
    "label": "夜间睡眠时长",
    "unit": "小时/晚",
    "sourceUnit": "小时/晚",
    "value": "6.8",
    "formId": "acf_4702812e46e0",
    "options": [],
    "type": "number",
    "sourceFieldIds": [
     "acfld_6b24b5653aff"
    ],
    "sourceLabel": "夜间睡眠时长"
   },
   {
    "fieldRefId": "iref_e1d950ca9a29",
    "indicatorId": "ind_c044e3f6fc7f",
    "label": "就寝时刻",
    "unit": "",
    "sourceUnit": "",
    "value": "22:30",
    "formId": "acf_4702812e46e0",
    "options": [],
    "type": "time",
    "sourceFieldIds": [
     "acfld_c4fcbda331e8"
    ],
    "sourceLabel": "就寝时刻"
   },
   {
    "fieldRefId": "iref_01439ca9d793",
    "indicatorId": "ind_59182228096c",
    "label": "起床时刻",
    "unit": "",
    "sourceUnit": "",
    "value": "06:30",
    "formId": "acf_4702812e46e0",
    "options": [],
    "type": "time",
    "sourceFieldIds": [
     "acfld_c4fcbda331e8"
    ],
    "sourceLabel": "起床时刻"
   }
  ]
 },
 {
  "id": "activity",
  "title": "身体活动",
  "fields": [
   {
    "fieldRefId": "iref_6f6d03443fb7",
    "indicatorId": "ind_cdfc97a18659",
    "label": "一般活动周总时长",
    "unit": "分钟/周",
    "sourceUnit": "分钟/周",
    "value": "120",
    "formId": "acf_504c602204dd",
    "options": [],
    "type": "number",
    "sourceFieldIds": [
     "acfld_cbf45825aeda"
    ],
    "sourceLabel": "一般活动周总时长"
   },
   {
    "fieldRefId": "iref_051be25e8ce9",
    "indicatorId": "ind_92dcf1b5cbdd",
    "label": "抗阻活动频次",
    "unit": "次/周",
    "sourceUnit": "次/周",
    "value": "2",
    "formId": "acf_b63df9ddf28a",
    "options": [],
    "type": "number",
    "sourceFieldIds": [
     "acfld_cdf49e244404",
     "acfld_144707531809"
    ],
    "sourceLabel": "抗阻活动频次"
   },
   {
    "fieldRefId": "iref_d930bfd2eb16",
    "indicatorId": "ind_077737864e45",
    "label": "活动费力感受",
    "unit": "",
    "sourceUnit": "",
    "value": "可以正常交谈",
    "formId": "acf_504c602204dd",
    "options": [],
    "type": "text",
    "sourceFieldIds": [
     "acfld_39b60eed45c2"
    ],
    "sourceLabel": "活动费力感受"
   }
  ]
 },
 {
  "id": "feelings",
  "title": "近况与支持",
  "fields": [
   {
    "fieldRefId": "iref_25969836dc3e",
    "indicatorId": "ind_540394b31b68",
    "label": "主要心理困扰",
    "unit": "",
    "sourceUnit": "",
    "value": "偶尔担心难以坚持记录",
    "formId": "acf_6049cdaff9cf",
    "options": [],
    "type": "text",
    "sourceFieldIds": [
     "acfld_84d605f27c03"
    ],
    "sourceLabel": "主要心理困扰"
   },
   {
    "fieldRefId": "iref_fbfbece7e827",
    "indicatorId": "ind_7a41da4659cb",
    "label": "家人朋友支持频次",
    "unit": "次/周",
    "sourceUnit": "次/周",
    "value": "3",
    "formId": "acf_6049cdaff9cf",
    "options": [],
    "type": "number",
    "sourceFieldIds": [
     "acfld_fd8897b1391e"
    ],
    "sourceLabel": "家人朋友支持频次"
   },
   {
    "fieldRefId": "iref_a3b6f618ce2a",
    "indicatorId": "ind_2bbb28046eaa",
    "label": "本人不适",
    "unit": "",
    "sourceUnit": "",
    "value": "无",
    "formId": "acf_504c602204dd",
    "options": [
     "无",
     "有"
    ],
    "type": "multiselect",
    "sourceFieldIds": [
     "acfld_c11f607bb5c0"
    ],
    "sourceLabel": "本人不适"
   }
  ]
 },
 {
  "id": "food",
  "title": "饮食记录",
  "fields": [
   {
    "fieldRefId": "iref_59d0dc8fd95d",
    "indicatorId": "ind_3ae59684d803",
    "label": "蔬菜摄入量",
    "unit": "g/日",
    "sourceUnit": "g/日",
    "value": "400",
    "formId": "acf_2a7f3f4d1be8",
    "options": [],
    "type": "number",
    "sourceFieldIds": [
     "acfld_9d4b91ee9b88"
    ],
    "sourceLabel": "蔬菜摄入量"
   },
   {
    "fieldRefId": "iref_0943308c2f87",
    "indicatorId": "ind_79dc68ad64a6",
    "label": "水果摄入量",
    "unit": "g/日",
    "sourceUnit": "g/日",
    "value": "150",
    "formId": "acf_2a7f3f4d1be8",
    "options": [],
    "type": "number",
    "sourceFieldIds": [
     "acfld_9d4b91ee9b88"
    ],
    "sourceLabel": "水果摄入量"
   },
   {
    "fieldRefId": "iref_49a6ec9ae63f",
    "indicatorId": "ind_1b29c014d51f",
    "label": "食盐摄入量",
    "unit": "g/日",
    "sourceUnit": "g/日",
    "value": "5",
    "formId": "acf_2a7f3f4d1be8",
    "options": [],
    "type": "number",
    "sourceFieldIds": [
     "acfld_33a63d000e25"
    ],
    "sourceLabel": "食盐摄入量"
   },
   {
    "fieldRefId": "iref_b08707f4f7ea",
    "indicatorId": "ind_4e866426cba5",
    "label": "烹调油摄入量",
    "unit": "g/日",
    "sourceUnit": "g/日",
    "value": "25",
    "formId": "acf_2a7f3f4d1be8",
    "options": [],
    "type": "number",
    "sourceFieldIds": [
     "acfld_33a63d000e25"
    ],
    "sourceLabel": "烹调油摄入量"
   }
  ]
 },
 {
  "id": "smoke",
  "title": "吸烟记录",
  "fields": [
   {
    "fieldRefId": "iref_3053f1ed2321",
    "indicatorId": "ind_ad8d94f5a1e2",
    "label": "日吸烟量",
    "unit": "支/日",
    "sourceUnit": "支/日",
    "value": "0",
    "formId": "acf_548989a0fc1a",
    "options": [],
    "type": "number",
    "sourceFieldIds": [
     "acfld_3ee1db1dbcb2"
    ],
    "sourceLabel": "日吸烟量"
   }
  ]
 }
];
