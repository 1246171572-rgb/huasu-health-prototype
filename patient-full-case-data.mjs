// Shared fixed PC/mobile report preview. No browser initialization, calculation or business writes.
export const PATIENT_FULL_CASE={
 "patientId": "mobile-diabetes-preview",
 "patientName": "李淑芬",
 "sex": "女",
 "age": 67,
 "direction": "2型糖尿病",
 "managementDirections": [
  "2型糖尿病",
  "体重管理",
  "睡眠管理"
 ],
 "templateIds": [
  "ast_0f3c96fd5804",
  "ast_0cd06a801400",
  "sleep_standard"
 ],
 "title": "30天生活方式管理方案",
 "author": "陈晓敏",
 "version": 2,
 "date": "2026-10-26",
 "planDate": "2026-10-22",
 "start": "2026-10-01",
 "end": "2026-10-30",
 "goal": "按已有安排记录血糖，规律进餐，持续记录活动、睡眠与感受",
 "frequency": "每周三随访一次，下次10月28日",
 "review": "2026-10-28",
 "status": "confirmed",
 "mock": true,
 "schemaVersion": "20261105-t2dm-confirmation",
 "schemaBatchId": "aib_t2dm_confirmed_20261105",
 "coverage": {
  "forms": 54,
  "configuredForms": 58,
  "emptyConfiguredForms": [
   "acf_2735092c823b",
   "acf_b2af8231fbea",
   "acf_1ad1d2271c81",
   "acf_d03ec77c8ae0"
  ],
  "fieldViews": 601,
  "uniqueIndicators": 249,
  "missingFieldRefs": 0,
  "supplementDefinitions": 241,
  "valueMappings": 884
 },
 "chapters": [
  {
   "id": "01",
   "number": 1,
   "title": "基本信息档案",
   "summary": "本人的基本资料与已有疾病记录。",
   "confirmedAt": "2026-10-26",
   "version": 2,
   "groups": [
    {
     "id": "acf_8557226989d1",
     "title": "个人基本信息记录表",
     "direction": "2型糖尿病",
     "formId": "acf_8557226989d1",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_aa141fcccd49",
       "indicatorId": "ind_50b5b1d2abef",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_27a5126b054669974f77270d",
       "sourceFieldIds": [
        "acfld_1594f07940ca"
       ],
       "label": "姓名",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "李淑芬",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "李淑芬",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_806875f26afa",
       "indicatorId": "ind_a752a7d8c127",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_90776852a9e8cf8f640be191",
       "sourceFieldIds": [
        "acfld_56dda16ec3a6"
       ],
       "label": "性别",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "男",
        "女",
        "未知",
        "未说明"
       ],
       "value": "女",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "女",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_be4abfa7cddc",
       "indicatorId": "ind_1c54caca8ead",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_b0113ffd72c9cab2be9eb8cb",
       "sourceFieldIds": [
        "acfld_59ffe9a27554"
       ],
       "label": "出生日期",
       "type": "date",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "1959-05-18",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1959-05-18",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_59166d041484",
       "indicatorId": "ind_9ee831fcb82d",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_921f33998345c66aff1b288c",
       "sourceFieldIds": [
        "acfld_f7df74d4626e"
       ],
       "label": "年龄",
       "type": "number",
       "definitionUnit": "岁",
       "unit": "岁",
       "options": [],
       "value": "67",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "67",
         "unit": "岁",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_89d39936574a",
       "indicatorId": "ind_c425e1cfd31d",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_65749e4f576111710f27e647",
       "sourceFieldIds": [
        "acfld_7718934ac3ff"
       ],
       "label": "身份证号",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "4403**********0028",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4403**********0028",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_c55911c10d42",
       "indicatorId": "ind_af72f5d45ca1",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_ad78085374ef52aa9bc2ae15",
       "sourceFieldIds": [
        "acfld_ed3bdfb41f13"
       ],
       "label": "工作单位",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "退休",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "退休",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fdf7973e1105",
       "indicatorId": "ind_724ed4db3357",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_e1d8b0af82d230d70f7a3bbe",
       "sourceFieldIds": [
        "acfld_c588af8f4a90"
       ],
       "label": "本人电话",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "13800000008",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "13800000008",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5bff2a42774d",
       "indicatorId": "ind_8bc9fc090ad7",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_6820618ebd05a9da437e25da",
       "sourceFieldIds": [
        "acfld_a7abda4d16e4"
       ],
       "label": "联系人姓名",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "李女士",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "李女士",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6a5d94196233",
       "indicatorId": "ind_2e6e52cdc60a",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_7c6e7ef78485fb0736575a53",
       "sourceFieldIds": [
        "acfld_bacbdf9d841c"
       ],
       "label": "联系人电话",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "13800000009",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "13800000009",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_cdf7e690cfa6",
       "indicatorId": "ind_09bac232fa43",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_15bf955243790af2791be91f",
       "sourceFieldIds": [
        "acfld_7b5a417b0ea3"
       ],
       "label": "现住址",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "深圳市南山区（原型示例）",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "深圳市南山区（原型示例）",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1a52a4baf19c",
       "indicatorId": "ind_659b5e58b064",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_414f81654cc84f1b1b033ff9",
       "sourceFieldIds": [
        "acfld_46225de0e442"
       ],
       "label": "户籍地址",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "深圳市南山区（原型示例）",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "深圳市南山区（原型示例）",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1883eca5df60",
       "indicatorId": "ind_871dbdc6165b",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_bd378440754f478a0fe1923f",
       "sourceFieldIds": [
        "acfld_1c7dd2a2c783"
       ],
       "label": "常住类型",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "户籍",
        "非户籍"
       ],
       "value": "户籍",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "户籍",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3687b9c727fc",
       "indicatorId": "ind_03efd0b37f63",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_512c1edfc9b48b6b8bbd4df5",
       "sourceFieldIds": [
        "acfld_fc1dbe138bdd"
       ],
       "label": "民族",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "汉族",
        "其他"
       ],
       "value": "汉族",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "汉族",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a4ad0aefe348",
       "indicatorId": "ind_895992d4fca3",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_6c6c5e9504460838cd861106",
       "sourceFieldIds": [
        "acfld_6443dcb662d1"
       ],
       "label": "文化程度",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "研究生",
        "本科",
        "大专及专科学校",
        "中专",
        "技工学校",
        "高中",
        "初中",
        "小学",
        "文盲或半文盲",
        "不详"
       ],
       "value": "高中",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "高中",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_57c530648fe2",
       "indicatorId": "ind_2db9c88698e5",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_299ac4104bcfbfd9829df0e4",
       "sourceFieldIds": [
        "acfld_512c97bdb4af"
       ],
       "label": "职业",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "单位负责人",
        "专业技术人员",
        "办事人员",
        "商业服务业人员",
        "农林牧渔水利业生产人员",
        "生产运输设备操作人员及有关人员",
        "军人",
        "其他从业人员",
        "无职业"
       ],
       "value": "无职业",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无职业",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_74e406cde793",
       "indicatorId": "ind_c8ae0ce2d675",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_a41342eb6bfe0a82d615e06d",
       "sourceFieldIds": [
        "acfld_dca538666049"
       ],
       "label": "婚姻状况",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "未婚",
        "已婚",
        "丧偶",
        "离婚",
        "未说明"
       ],
       "value": "已婚",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已婚",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_8e5b154f415c",
       "indicatorId": "ind_07206f99ed40",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_baffcda3fea10ff08243e8d3",
       "sourceFieldIds": [
        "acfld_6feec0db2349"
       ],
       "label": "ABO血型",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "A",
        "B",
        "O",
        "AB",
        "不详"
       ],
       "value": "O",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "O",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f8af5843fe01",
       "indicatorId": "ind_d931f16ef3f9",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_e37bae755c0d0b7050404324",
       "sourceFieldIds": [
        "acfld_4365a14eaa81"
       ],
       "label": "RH血型",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "阴性",
        "阳性",
        "不详"
       ],
       "value": "阳性",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "阳性",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0998d8da5edf",
       "indicatorId": "ind_dc1d2204f69d",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_f0a8a3d0abcddc4195ca6962",
       "sourceFieldIds": [
        "acfld_16bf2b8d2dcc"
       ],
       "label": "医疗费用支付方式",
       "type": "multiselect",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "城镇职工医保",
        "城镇居民医保",
        "新农合",
        "贫困救助",
        "商业保险",
        "全公费",
        "全自费",
        "其他"
       ],
       "value": [
        "城镇职工医保"
       ],
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "城镇职工医保"
         ],
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_22bc2ad0eb1b",
       "indicatorId": "ind_4891f613a193",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_d709048fa0604c1aa89144cf",
       "sourceFieldIds": [
        "acfld_882acd8e60a6",
        "acfld_c4873029eb54"
       ],
       "label": "药物过敏史",
       "type": "multiselect",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无",
        "青霉素",
        "磺胺",
        "链霉素",
        "其他"
       ],
       "value": [
        "无"
       ],
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_5c6a6e2a79ac",
         "label": "过敏药物名称",
         "options": [],
         "raw": "过敏药物名称：有药物过敏时记录具体药物名称。",
         "type": "text",
         "unit": ""
        },
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "无"
         ],
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_5c6a6e2a79ac",
           "label": "过敏药物名称",
           "options": [],
           "raw": "过敏药物名称：有药物过敏时记录具体药物名称。",
           "type": "text",
           "unit": "",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_5c6a6e2a79ac",
         "label": "过敏药物名称",
         "options": [],
         "raw": "过敏药物名称：有药物过敏时记录具体药物名称。",
         "type": "text",
         "unit": "",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_13c3126d9e62",
       "indicatorId": "ind_603835d9d28c",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_2c45452ec5b8a3d1331ac4a6",
       "sourceFieldIds": [
        "acfld_902274e4d4c8",
        "acfld_ea79874f1b43"
       ],
       "label": "食物及其他物质过敏史",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无",
        "有",
        "不清楚"
       ],
       "value": "无",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_1c0dfa41fbeb",
         "label": "过敏物名称",
         "options": [],
         "raw": "过敏物名称：有食物及其他物质过敏时填写具体名称。",
         "type": "text",
         "unit": "",
         "when": "有"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_1c0dfa41fbeb",
           "label": "过敏物名称",
           "options": [],
           "raw": "过敏物名称：有食物及其他物质过敏时填写具体名称。",
           "type": "text",
           "unit": "",
           "when": "有",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_1c0dfa41fbeb",
         "label": "过敏物名称",
         "options": [],
         "raw": "过敏物名称：有食物及其他物质过敏时填写具体名称。",
         "type": "text",
         "unit": "",
         "when": "有",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_902b78098c2a",
       "indicatorId": "ind_fdfd2621d4da",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_20aa2a796fed5ee4cda46b52",
       "sourceFieldIds": [
        "acfld_3116f448c32b"
       ],
       "label": "暴露史",
       "type": "multiselect",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无",
        "化学品",
        "毒物",
        "射线"
       ],
       "value": [
        "无"
       ],
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "无"
         ],
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1b6a8c32dcdc",
       "indicatorId": "ind_51b10a63a60b",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_8c2e80399d48cf8dee0f0ea4",
       "sourceFieldIds": [
        "acfld_59ac9bb6a26b",
        "acfld_b43b17dd500b"
       ],
       "label": "已有疾病",
       "type": "multiselect",
       "definitionUnit": "",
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
       "value": [
        "糖尿病"
       ],
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_cf6e55edcaa8",
         "label": "确诊年月",
         "options": [],
         "raw": "确诊年月：年、月；与每一项已有疾病名称对应填写。",
         "type": "text",
         "unit": ""
        },
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "糖尿病"
         ],
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_cf6e55edcaa8",
           "label": "确诊年月",
           "options": [],
           "raw": "确诊年月：年、月；与每一项已有疾病名称对应填写。",
           "type": "text",
           "unit": "",
           "value": "2019-06",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_cf6e55edcaa8",
         "label": "确诊年月",
         "options": [],
         "raw": "确诊年月：年、月；与每一项已有疾病名称对应填写。",
         "type": "text",
         "unit": "",
         "value": "2019-06",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "",
       "presentation": {
        "repeatSupplementsBySelection": true
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9affe25e3945",
       "indicatorId": "ind_f3be320911c0",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_2318e71d1e339ae0999c83f8",
       "sourceFieldIds": [
        "acfld_081583c34d30",
        "acfld_556e19500af4",
        "acfld_ae61cfa0f893"
       ],
       "label": "手术史",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "有",
        "无"
       ],
       "value": "无",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_35ead6094d89",
         "label": "手术名称",
         "options": [],
         "raw": "手术名称：有手术史时填写，可逐次记录。",
         "type": "text",
         "unit": ""
        },
        {
         "id": "attr_937b23501d45",
         "label": "手术时间",
         "options": [],
         "raw": "手术时间：与每次手术名称对应填写已有时间。",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_35ead6094d89",
           "label": "手术名称",
           "options": [],
           "raw": "手术名称：有手术史时填写，可逐次记录。",
           "type": "text",
           "unit": "",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_937b23501d45",
           "label": "手术时间",
           "options": [],
           "raw": "手术时间：与每次手术名称对应填写已有时间。",
           "type": "text",
           "unit": "",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_35ead6094d89",
         "label": "手术名称",
         "options": [],
         "raw": "手术名称：有手术史时填写，可逐次记录。",
         "type": "text",
         "unit": "",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_937b23501d45",
         "label": "手术时间",
         "options": [],
         "raw": "手术时间：与每次手术名称对应填写已有时间。",
         "type": "text",
         "unit": "",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ddd2f75a3478",
       "indicatorId": "ind_d8b61e92dfff",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_6fab2b2ebce9842d6791ea6c",
       "sourceFieldIds": [
        "acfld_307bf4ebe890",
        "acfld_d060d0dd6d69",
        "acfld_e456f5fd4d24"
       ],
       "label": "外伤史",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "有",
        "无"
       ],
       "value": "无",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_e7385cacd1ce",
         "label": "外伤名称",
         "options": [],
         "raw": "外伤名称：有外伤史时填写，可逐次记录。",
         "type": "text",
         "unit": ""
        },
        {
         "id": "attr_82de2a6a251b",
         "label": "外伤时间",
         "options": [],
         "raw": "外伤时间：与每次外伤名称对应填写已有时间。",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_e7385cacd1ce",
           "label": "外伤名称",
           "options": [],
           "raw": "外伤名称：有外伤史时填写，可逐次记录。",
           "type": "text",
           "unit": "",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_82de2a6a251b",
           "label": "外伤时间",
           "options": [],
           "raw": "外伤时间：与每次外伤名称对应填写已有时间。",
           "type": "text",
           "unit": "",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_e7385cacd1ce",
         "label": "外伤名称",
         "options": [],
         "raw": "外伤名称：有外伤史时填写，可逐次记录。",
         "type": "text",
         "unit": "",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_82de2a6a251b",
         "label": "外伤时间",
         "options": [],
         "raw": "外伤时间：与每次外伤名称对应填写已有时间。",
         "type": "text",
         "unit": "",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_832a449f7120",
       "indicatorId": "ind_e4851fca5ccb",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_7c6836bbc08f715226899dc2",
       "sourceFieldIds": [
        "acfld_73fa72a4f5e4",
        "acfld_b00d8f00cce6",
        "acfld_bd1f8113bf95"
       ],
       "label": "输血史",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "有",
        "无"
       ],
       "value": "无",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_712022bd0c73",
         "label": "输血原因",
         "options": [],
         "raw": "输血原因：有输血史时填写，可逐次记录。",
         "type": "text",
         "unit": ""
        },
        {
         "id": "attr_5c67b1a23532",
         "label": "输血时间",
         "options": [],
         "raw": "输血时间：与每次输血原因对应填写已有时间。",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_712022bd0c73",
           "label": "输血原因",
           "options": [],
           "raw": "输血原因：有输血史时填写，可逐次记录。",
           "type": "text",
           "unit": "",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_5c67b1a23532",
           "label": "输血时间",
           "options": [],
           "raw": "输血时间：与每次输血原因对应填写已有时间。",
           "type": "text",
           "unit": "",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_712022bd0c73",
         "label": "输血原因",
         "options": [],
         "raw": "输血原因：有输血史时填写，可逐次记录。",
         "type": "text",
         "unit": "",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_5c67b1a23532",
         "label": "输血时间",
         "options": [],
         "raw": "输血时间：与每次输血原因对应填写已有时间。",
         "type": "text",
         "unit": "",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9e314a0b5d93",
       "indicatorId": "ind_8f3d65219f31",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_cc7a806a4cb35fd196a49c31",
       "sourceFieldIds": [
        "acfld_0c02d2f0946c",
        "acfld_4c0fe5d4f52a",
        "acfld_e28ef0cffb41",
        "acfld_f63ef6c22eff"
       ],
       "label": "家族史",
       "type": "multiselect",
       "definitionUnit": "",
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
        "先天畸形",
        "其他"
       ],
       "value": [
        "糖尿病"
       ],
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "糖尿病"
         ],
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "",
       "presentation": {
        "occurrences": [
         "父亲",
         "母亲",
         "兄弟姐妹",
         "子女"
        ]
       },
       "occurrences": [
        {
         "id": "父亲",
         "label": "父亲",
         "value": [
          "无"
         ],
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        },
        {
         "id": "母亲",
         "label": "母亲",
         "value": [
          "糖尿病"
         ],
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        },
        {
         "id": "兄弟姐妹",
         "label": "兄弟姐妹",
         "value": [
          "无"
         ],
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        },
        {
         "id": "子女",
         "label": "子女",
         "value": [
          "无"
         ],
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       ]
      },
      {
       "fieldRefId": "iref_942eb3f006de",
       "indicatorId": "ind_08dfd0bf0710",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_33399b062c42bd1163e82aa4",
       "sourceFieldIds": [
        "acfld_2acd2868bc6d",
        "acfld_3774fb2bab0a"
       ],
       "label": "遗传病史",
       "type": "multiselect",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "有",
        "无"
       ],
       "value": [
        "无"
       ],
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_567ab9782f43",
         "label": "遗传病名称",
         "options": [],
         "raw": "遗传病名称：有遗传病史时填写已有疾病名称。",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "无"
         ],
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_567ab9782f43",
           "label": "遗传病名称",
           "options": [],
           "raw": "遗传病名称：有遗传病史时填写已有疾病名称。",
           "type": "text",
           "unit": "",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_567ab9782f43",
         "label": "遗传病名称",
         "options": [],
         "raw": "遗传病名称：有遗传病史时填写已有疾病名称。",
         "type": "text",
         "unit": "",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_52ba4c1fa33b",
       "indicatorId": "ind_14d9dc0d2e2e",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_ba4415e4d6a3acdcccc83986",
       "sourceFieldIds": [
        "acfld_108d396780c9"
       ],
       "label": "残疾情况",
       "type": "multiselect",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无",
        "视力",
        "听力",
        "言语",
        "肢体",
        "智力",
        "精神",
        "其他"
       ],
       "value": [
        "无"
       ],
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "无"
         ],
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_27c73154ac62",
       "indicatorId": "ind_dceae0cc7458",
       "formId": "acf_8557226989d1",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_a9121c00a4a6a98e9ecabe4d",
       "sourceFieldIds": [
        "acfld_ce4d83bb5774"
       ],
       "label": "建档日期",
       "type": "date",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "2026-09-21",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2026-09-21",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "",
       "presentation": {},
       "occurrences": []
      }
     ]
    }
   ]
  },
  {
   "id": "02",
   "number": 2,
   "title": "病种基线档案",
   "summary": "基线保留首次记录和原报告日期，与本期记录分别查看。",
   "confirmedAt": "2026-10-26",
   "version": 2,
   "groups": [
    {
     "id": "acf_cccc31aacd5e",
     "title": "基线身体指标表",
     "direction": "2型糖尿病",
     "formId": "acf_cccc31aacd5e",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 首次建档记录；已有同次数据直接复用。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_cf8073771b47",
       "indicatorId": "ind_cd82de3f4a0b",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_4546172d6013a987f81a02d2",
       "sourceFieldIds": [
        "acfld_1a21d8aad864"
       ],
       "label": "收缩压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "138",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "138",
         "unit": "mmHg",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_72b436dcd01d",
       "indicatorId": "ind_065532444dca",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_51c969d042be2c311f76827b",
       "sourceFieldIds": [
        "acfld_1a21d8aad864"
       ],
       "label": "舒张压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "86",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "86",
         "unit": "mmHg",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_48c820dc52e9",
       "indicatorId": "ind_5f1e61a642db",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_b4499f49250925b1b3765686",
       "sourceFieldIds": [
        "acfld_1be9bfe26dd4"
       ],
       "label": "心率",
       "type": "number",
       "definitionUnit": "次/分",
       "unit": "次/分",
       "options": [],
       "value": "72",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "72",
         "unit": "次/分",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3d2e76b15436",
       "indicatorId": "ind_2763b73dd129",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_f78448b291d372463b4ad08d",
       "sourceFieldIds": [
        "acfld_52a75917ab2a"
       ],
       "label": "身高",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "160",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "160",
         "unit": "cm",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ba446f3f2336",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_da4a8264696fbfec98b4b1af",
       "sourceFieldIds": [
        "acfld_46fe44282a55",
        "acfld_d959de644f46"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "72.5",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "72.5",
         "unit": "kg",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4b35ae85fbeb",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_d66ffd0c156d17bb93bff80b",
       "sourceFieldIds": [
        "acfld_b0b22182c8b0"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "28.3",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "28.3",
         "unit": "kg/m²",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_af19bb1ffd96",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_fb01a9f790dccde1fd3becee",
       "sourceFieldIds": [
        "acfld_b99db85d025c"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "91",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "91",
         "unit": "cm",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2ecdb209b565",
       "indicatorId": "ind_fab473645825",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_02eb43eda0c04bd8e9ee18ae",
       "sourceFieldIds": [
        "acfld_1be9bfe26dd4"
       ],
       "label": "脉率",
       "type": "number",
       "definitionUnit": "次/分",
       "unit": "次/分",
       "options": [],
       "value": "72",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "72",
         "unit": "次/分",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a327dd6f8e7dc96cfb20eba9",
       "indicatorId": "ind_adb053a2c98beccafff79c6c",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_24c8e92112b656faa12479ab",
       "sourceFieldIds": [],
       "label": "本人最希望改善的内容",
       "type": "textarea",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "规律进餐，减少夜间醒来，持续记录血糖与体重",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "规律进餐，减少夜间醒来，持续记录血糖与体重",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {
        "zone": "baseline-focus"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1a561122772d22b09c78924c",
       "indicatorId": "ind_0467fdaa8c17870ead0258d8",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_a75af7c96d86c3638331eee5",
       "sourceFieldIds": [],
       "label": "诉求影响日常天数",
       "type": "number",
       "definitionUnit": "天/周",
       "unit": "天/周",
       "options": [],
       "value": "3",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "天/周",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {
        "zone": "baseline-focus"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6e9fef9fbf8f837641aad60f",
       "indicatorId": "ind_e394e14c37b662ca181e0246",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_921b95da83ec2ca0e40a6a60",
       "sourceFieldIds": [],
       "label": "近期不适",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无",
        "有"
       ],
       "value": "无",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_240b86b9a28c7cf13d5353c8",
         "label": "不适内容",
         "type": "textarea",
         "unit": "",
         "options": [],
         "when": "有",
         "raw": "不适内容"
        },
        {
         "id": "attr_e63b37a08a397bd4c41a195e",
         "label": "不适起始时间",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "有",
         "raw": "不适起始时间"
        },
        {
         "id": "attr_6148eb06b28b382a09d11a01",
         "label": "受影响天数",
         "type": "number",
         "unit": "天/周",
         "options": [],
         "when": "有",
         "raw": "受影响天数"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_240b86b9a28c7cf13d5353c8",
           "label": "不适内容",
           "type": "textarea",
           "unit": "",
           "options": [],
           "when": "有",
           "raw": "不适内容",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_e63b37a08a397bd4c41a195e",
           "label": "不适起始时间",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "有",
           "raw": "不适起始时间",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_6148eb06b28b382a09d11a01",
           "label": "受影响天数",
           "type": "number",
           "unit": "天/周",
           "options": [],
           "when": "有",
           "raw": "受影响天数",
           "value": "0",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "天/周",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_240b86b9a28c7cf13d5353c8",
         "label": "不适内容",
         "type": "textarea",
         "unit": "",
         "options": [],
         "when": "有",
         "raw": "不适内容",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_e63b37a08a397bd4c41a195e",
         "label": "不适起始时间",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "有",
         "raw": "不适起始时间",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_6148eb06b28b382a09d11a01",
         "label": "受影响天数",
         "type": "number",
         "unit": "天/周",
         "options": [],
         "when": "有",
         "raw": "受影响天数",
         "value": "0",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "天/周",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {
        "zone": "baseline-focus"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_97c65f1a232c4e47d783734f",
       "indicatorId": "ind_e98e6598333962dad304ce31",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_bf89e6bf4cfe978ef5748d33",
       "sourceFieldIds": [
        "acfld_972c03d8998b"
       ],
       "label": "测量日期",
       "type": "date",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "2026-09-21",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2026-09-21",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {
        "zone": "baseline-body-context"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_c59063af6b13e4641fdb3201",
       "indicatorId": "ind_6aa33029182632c8d4889ed8",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_2fb9e000a45d819a3b1a8607",
       "sourceFieldIds": [
        "acfld_972c03d8998b"
       ],
       "label": "测量时间",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "07:30",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "07:30",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {
        "zone": "baseline-body-context"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fbb39160db22682ae868d522",
       "indicatorId": "ind_5964183885c7e6213da985c8",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_05b277994a61380912205be8",
       "sourceFieldIds": [
        "acfld_972c03d8998b"
       ],
       "label": "测量场景",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "家庭",
        "外部体检",
        "其他"
       ],
       "value": "家庭",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "家庭",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {
        "zone": "baseline-body-context"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a2b8d1de79725685c5c2373e",
       "indicatorId": "ind_16eee44d89cd5c5e6712904f",
       "formId": "acf_cccc31aacd5e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_0a82ff4bbebd1d52b8b8672a",
       "sourceFieldIds": [
        "acfld_972c03d8998b"
       ],
       "label": "测量体位",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "坐位，静息后测量",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "坐位，静息后测量",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档记录；已有同次数据直接复用。",
       "presentation": {
        "zone": "baseline-body-context"
       },
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_3d1dad159a73",
     "title": "既有健康状况与生活基线表",
     "direction": "2型糖尿病",
     "formId": "acf_3d1dad159a73",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 首次建档；本人情况或已有外部结论变化时更新。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_c18aa9c63bba",
       "indicatorId": "ind_t2dm_confirmed_history",
       "formId": "acf_3d1dad159a73",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_de775799063d8c69ffd47ed0",
       "sourceFieldIds": [
        "acfld_36559f2702f9",
        "acfld_e5766482b933"
       ],
       "label": "是否已确诊2型糖尿病",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "是",
        "否"
       ],
       "value": "是",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "是",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档；本人情况或已有外部结论变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f2097a7563b8",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_3d1dad159a73",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_02108c4ba0f2895b0735cf8d",
       "sourceFieldIds": [
        "acfld_090194aead48"
       ],
       "label": "本人不适",
       "type": "multiselect",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无",
        "多饮",
        "多食",
        "多尿",
        "视物模糊",
        "感染",
        "手脚麻木",
        "下肢浮肿",
        "体重明显下降",
        "其他"
       ],
       "value": [
        "无"
       ],
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        },
        {
         "id": "onset_at",
         "label": "不适起始时间",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "无"
         ],
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "onset_at",
           "label": "不适起始时间",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "onset_at",
         "label": "不适起始时间",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；本人情况或已有外部结论变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0bc9ed021771",
       "indicatorId": "ind_9ec7af373647",
       "formId": "acf_3d1dad159a73",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_b8bdea826b0674b6f4406560",
       "sourceFieldIds": [
        "acfld_1e1a74c134ea"
       ],
       "label": "低血糖经历",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无",
        "偶尔",
        "频繁",
        "未明确"
       ],
       "value": "无",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档；本人情况或已有外部结论变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_703d55963dc8",
       "indicatorId": "ind_620f95416802",
       "formId": "acf_3d1dad159a73",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_5e098eccf1bb0b95225bc821",
       "sourceFieldIds": [
        "acfld_26f47bc60c1a"
       ],
       "label": "自我记录能力",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "独立",
        "需协助",
        "血糖记录",
        "饮食计量",
        "已有用药执行",
        "其他"
       ],
       "value": "独立",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "独立",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；本人情况或已有外部结论变化时更新。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_80b7e48156fc",
     "title": "已有检验结果记录表",
     "direction": "2型糖尿病",
     "formId": "acf_80b7e48156fc",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_79b0976ad2ec",
       "indicatorId": "ind_5c294bf17773",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_377dbdbc6d93f3c3ea3ca7ac",
       "sourceFieldIds": [
        "acfld_3d0d1aabe23f"
       ],
       "label": "总胆固醇（TC）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "4.8",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4.8",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b6cf5c7d1206",
       "indicatorId": "ind_103bbdd9d2b5",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_e2fbaf94de084d8edd624422",
       "sourceFieldIds": [
        "acfld_10f1d1656d0e"
       ],
       "label": "甘油三酯（TG）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "1.3",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1.3",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9d054fc72b26",
       "indicatorId": "ind_0bb70b79a5ad",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_476c18ba2a4b1601b1d1ca39",
       "sourceFieldIds": [
        "acfld_f3fd5a73af46"
       ],
       "label": "低密度脂蛋白胆固醇（LDL-C）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "2.6",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2.6",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_09d96b914bd4",
       "indicatorId": "ind_42ee0b2e679a",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_8acfa31541a111bbd2acb4dc",
       "sourceFieldIds": [
        "acfld_34fd86a2788e"
       ],
       "label": "高密度脂蛋白胆固醇（HDL-C）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "1.4",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1.4",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d466f741df2f",
       "indicatorId": "ind_16022e0c64b6",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_af6022a110c4502dbaaf677d",
       "sourceFieldIds": [
        "acfld_b35643ed4b47"
       ],
       "label": "空腹血糖",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "8.4",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "8.4",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_c9dd2a34693e",
       "indicatorId": "ind_86bfd9314c9e",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_253728a05612e57f88001406",
       "sourceFieldIds": [
        "acfld_e1fc96346114"
       ],
       "label": "血清肌酐",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "μmol/L",
       "options": [],
       "value": "68",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "68",
         "unit": "μmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "μmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "μmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0737d9bc763a",
       "indicatorId": "ind_1ea62dd4dad9",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_6019a1bd62a667efe68968b1",
       "sourceFieldIds": [
        "acfld_964c6a4ab346"
       ],
       "label": "尿蛋白",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "阴性",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "阴性",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "定性",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "定性",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4a5feae146a1",
       "indicatorId": "ind_e0df1ca4d38b",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_34628420dfab83f4dfdf84cf",
       "sourceFieldIds": [
        "acfld_689a5f796faa"
       ],
       "label": "尿糖",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "阴性",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "阴性",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "定性",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "定性",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e33fcf90052d",
       "indicatorId": "ind_01a40b1654d7",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_9489b97edf34f424af059b5a",
       "sourceFieldIds": [
        "acfld_21dc83b1386b"
       ],
       "label": "尿酮体",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "阴性",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "阴性",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "定性",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "定性",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_eafab3c87658",
       "indicatorId": "ind_5beebd48603d",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_0af0866f83ea0518dc703aa2",
       "sourceFieldIds": [
        "acfld_6e788f416085"
       ],
       "label": "尿潜血",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "阴性",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "阴性",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "定性",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "定性",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0cae72d56f20",
       "indicatorId": "ind_283e09f8cbc9",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_77406e78679699fb8b42b1c9",
       "sourceFieldIds": [
        "acfld_7bb9e39a2621"
       ],
       "label": "糖化血红蛋白（HbA1c）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "%",
       "options": [],
       "value": "7.8",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7.8",
         "unit": "%",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "%",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "%",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_304c0a319487",
       "indicatorId": "ind_c1b4fe334a51",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_ea9c634fc1d0949cd89b8823",
       "sourceFieldIds": [
        "acfld_da7afee2f70b"
       ],
       "label": "尿白蛋白肌酐比（UACR）",
       "type": "text",
       "definitionUnit": "原报告单位",
       "unit": "mg/g",
       "options": [],
       "value": "12",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "12",
         "unit": "mg/g",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mg/g",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mg/g",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b19b286fc75f",
       "indicatorId": "ind_898f9e3ecb1a",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_4dbcbe906a4d3f4b6e75c781",
       "sourceFieldIds": [
        "acfld_d4d82e476c05"
       ],
       "label": "餐后血糖",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "11.8",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "postmeal_interval",
         "label": "实际餐后间隔",
         "options": [],
         "raw": "保留原记录，不默认为固定2小时。",
         "type": "text",
         "unit": ""
        },
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "11.8",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "postmeal_interval",
           "label": "实际餐后间隔",
           "options": [],
           "raw": "保留原记录，不默认为固定2小时。",
           "type": "text",
           "unit": "",
           "value": "2小时（原记录）",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "postmeal_interval",
         "label": "实际餐后间隔",
         "options": [],
         "raw": "保留原记录，不默认为固定2小时。",
         "type": "text",
         "unit": "",
         "value": "2小时（原记录）",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f61416954465",
       "indicatorId": "ind_3e3ed876434a",
       "formId": "acf_80b7e48156fc",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_1ad0f4889427dc4df37ef1fa",
       "sourceFieldIds": [
        "acfld_97b0d28e541c"
       ],
       "label": "估算肾小球滤过率（eGFR）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mL/min/1.73m²",
       "options": [],
       "value": "86",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "86",
         "unit": "mL/min/1.73m²",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mL/min/1.73m²",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mL/min/1.73m²",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；每次有新报告时更新。医学检测日期按已有外部安排填写。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_af9ee4709542",
     "title": "已有检查结论与复查安排表",
     "direction": "2型糖尿病",
     "formId": "acf_af9ee4709542",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 建档登记已有资料；有新结论或外部安排时更新。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_4c9dd47d7dc9",
       "indicatorId": "ind_7a154061745c",
       "formId": "acf_af9ee4709542",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_10365f83ce2dea7b91ca1f3f",
       "sourceFieldIds": [
        "acfld_5d8f76823606"
       ],
       "label": "已有足背动脉搏动结果",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "已有体检记录：双侧可触及",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已有体检记录：双侧可触及",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档登记已有资料；有新结论或外部安排时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_56066b6ed9b2",
       "indicatorId": "ind_2b76b47f0e50",
       "formId": "acf_af9ee4709542",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_5625fd04368777839f6049a2",
       "sourceFieldIds": [
        "acfld_35e15ea01c72"
       ],
       "label": "CGM血糖目标范围内时间比例（TIR）",
       "type": "number",
       "definitionUnit": "%",
       "unit": "%",
       "options": [],
       "value": "72",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "72",
         "unit": "%",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档登记已有资料；有新结论或外部安排时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d464d51d43c5",
       "indicatorId": "ind_e6c3cb9fef9f",
       "formId": "acf_af9ee4709542",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_86758df8eed022eb1635f381",
       "sourceFieldIds": [
        "acfld_35e15ea01c72"
       ],
       "label": "CGM低于目标范围时间比例（TBR）",
       "type": "number",
       "definitionUnit": "%",
       "unit": "%",
       "options": [],
       "value": "1",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "%",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档登记已有资料；有新结论或外部安排时更新。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_337d05778449",
     "title": "基线身体指标表",
     "direction": "体重管理",
     "formId": "acf_337d05778449",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_04c6991ebf2f",
       "indicatorId": "ind_cd82de3f4a0b",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_beef92af129bfd3f56a79134",
       "sourceFieldIds": [
        "acfld_ad9157ade86f",
        "acfld_ce4c154686fe"
       ],
       "label": "收缩压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "138",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        },
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "138",
         "unit": "mmHg",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "measurement_side",
           "label": "测量侧别",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "左侧",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "左侧",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4158ba81e5a3",
       "indicatorId": "ind_065532444dca",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_729731e691a3ed981e5843c4",
       "sourceFieldIds": [
        "acfld_ad9157ade86f",
        "acfld_ce4c154686fe"
       ],
       "label": "舒张压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "86",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        },
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "86",
         "unit": "mmHg",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "measurement_side",
           "label": "测量侧别",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "左侧",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "左侧",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_69d7827b5b6f",
       "indicatorId": "ind_5f1e61a642db",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_725adcbdea5416c264193b70",
       "sourceFieldIds": [
        "acfld_ac56fdd585cf"
       ],
       "label": "心率",
       "type": "number",
       "definitionUnit": "次/分",
       "unit": "次/分",
       "options": [],
       "value": "72",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "72",
         "unit": "次/分",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b3ecd5e24a15",
       "indicatorId": "ind_2763b73dd129",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_f2f5235893803a163c1bb3ea",
       "sourceFieldIds": [
        "acfld_7cd6b6084ed9"
       ],
       "label": "身高",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "160",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "160",
         "unit": "cm",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a0ecd40af5f9",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d941ac9130571b0a936113ac",
       "sourceFieldIds": [
        "acfld_81bb932cf865"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "72.5",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "72.5",
         "unit": "kg",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_df9f787350cf",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_47e3974dc489588833af5ba7",
       "sourceFieldIds": [
        "acfld_bd2d5a7a029e"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "28.3",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "28.3",
         "unit": "kg/m²",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2e6f8afa9240",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_42b4b8c86563dec04ec340e4",
       "sourceFieldIds": [
        "acfld_499959dff6c3"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "91",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "91",
         "unit": "cm",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7e904934b06e",
       "indicatorId": "ind_f0aabb2881d4",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_ee32c6a794d786b7df7f8d09",
       "sourceFieldIds": [
        "acfld_48bd695d9f91"
       ],
       "label": "体温",
       "type": "number",
       "definitionUnit": "℃",
       "unit": "℃",
       "options": [],
       "value": "36.5",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "36.5",
         "unit": "℃",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_581c0f25e4d5",
       "indicatorId": "ind_fab473645825",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_e02a700c2add79c48d8b8d32",
       "sourceFieldIds": [
        "acfld_ac56fdd585cf"
       ],
       "label": "脉率",
       "type": "number",
       "definitionUnit": "次/分",
       "unit": "次/分",
       "options": [],
       "value": "72",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "72",
         "unit": "次/分",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5c14aa9880df",
       "indicatorId": "ind_80339509c01c",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_a3dc4e1b94a30bdb14f737a3",
       "sourceFieldIds": [
        "acfld_def15354988d"
       ],
       "label": "呼吸频率",
       "type": "number",
       "definitionUnit": "次/分",
       "unit": "次/分",
       "options": [],
       "value": "18",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "18",
         "unit": "次/分",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_c89d68df0d97c5ab47734a05",
       "indicatorId": "ind_adb053a2c98beccafff79c6c",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_e6795dcb571e4f38c70384c6",
       "sourceFieldIds": [],
       "label": "本人最希望改善的内容",
       "type": "textarea",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "规律进餐，减少夜间醒来，持续记录血糖与体重",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "规律进餐，减少夜间醒来，持续记录血糖与体重",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {
        "zone": "baseline-focus"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f7aaf041cea5c6c5e57f7bfe",
       "indicatorId": "ind_0467fdaa8c17870ead0258d8",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_2f698876167dcc65853e2750",
       "sourceFieldIds": [],
       "label": "诉求影响日常天数",
       "type": "number",
       "definitionUnit": "天/周",
       "unit": "天/周",
       "options": [],
       "value": "3",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "天/周",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {
        "zone": "baseline-focus"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0d73922020de3e95f2aed21f",
       "indicatorId": "ind_e394e14c37b662ca181e0246",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_0b14e325bd5463779d92f8c7",
       "sourceFieldIds": [],
       "label": "近期不适",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无",
        "有"
       ],
       "value": "无",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_240b86b9a28c7cf13d5353c8",
         "label": "不适内容",
         "type": "textarea",
         "unit": "",
         "options": [],
         "when": "有",
         "raw": "不适内容"
        },
        {
         "id": "attr_e63b37a08a397bd4c41a195e",
         "label": "不适起始时间",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "有",
         "raw": "不适起始时间"
        },
        {
         "id": "attr_6148eb06b28b382a09d11a01",
         "label": "受影响天数",
         "type": "number",
         "unit": "天/周",
         "options": [],
         "when": "有",
         "raw": "受影响天数"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_240b86b9a28c7cf13d5353c8",
           "label": "不适内容",
           "type": "textarea",
           "unit": "",
           "options": [],
           "when": "有",
           "raw": "不适内容",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_e63b37a08a397bd4c41a195e",
           "label": "不适起始时间",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "有",
           "raw": "不适起始时间",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_6148eb06b28b382a09d11a01",
           "label": "受影响天数",
           "type": "number",
           "unit": "天/周",
           "options": [],
           "when": "有",
           "raw": "受影响天数",
           "value": "0",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "天/周",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_240b86b9a28c7cf13d5353c8",
         "label": "不适内容",
         "type": "textarea",
         "unit": "",
         "options": [],
         "when": "有",
         "raw": "不适内容",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_e63b37a08a397bd4c41a195e",
         "label": "不适起始时间",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "有",
         "raw": "不适起始时间",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_6148eb06b28b382a09d11a01",
         "label": "受影响天数",
         "type": "number",
         "unit": "天/周",
         "options": [],
         "when": "有",
         "raw": "受影响天数",
         "value": "0",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "天/周",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {
        "zone": "baseline-focus"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3acc989c59db0bf1a650abc9",
       "indicatorId": "ind_e98e6598333962dad304ce31",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d98df5b209b866735e6f6ab4",
       "sourceFieldIds": [
        "acfld_23edd515709c"
       ],
       "label": "测量日期",
       "type": "date",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "2026-09-21",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2026-09-21",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {
        "zone": "baseline-body-context"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4ac928fb026f1d7f32b4c6b0",
       "indicatorId": "ind_6aa33029182632c8d4889ed8",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_388135dfd71a74936a76323d",
       "sourceFieldIds": [
        "acfld_23edd515709c"
       ],
       "label": "测量时间",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "07:30",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "07:30",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {
        "zone": "baseline-body-context"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b81ccfe11435c2bbcf70cb4e",
       "indicatorId": "ind_5964183885c7e6213da985c8",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_192a2a5aabe3ce04b26a2de5",
       "sourceFieldIds": [
        "acfld_23edd515709c"
       ],
       "label": "测量场景",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "家庭",
        "外部体检",
        "其他"
       ],
       "value": "家庭",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "家庭",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {
        "zone": "baseline-body-context"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_094bdf0d01f63b1dc6eb9618",
       "indicatorId": "ind_16eee44d89cd5c5e6712904f",
       "formId": "acf_337d05778449",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d0cdc3b8feb56b91254504c9",
       "sourceFieldIds": [
        "acfld_23edd515709c"
       ],
       "label": "测量体位",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "坐位，静息后测量",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "坐位，静息后测量",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档；已有同次测量直接复用，其他数据按实际测量日期记录。",
       "presentation": {
        "zone": "baseline-body-context"
       },
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_442f1ecd29d1",
     "title": "健康状况与病种基线记录表",
     "direction": "体重管理",
     "formId": "acf_442f1ecd29d1",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 建档填写；本人情况或外部已有结论变化时更新。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_791cb691f38c",
       "indicatorId": "ind_51b10a63a60b",
       "formId": "acf_442f1ecd29d1",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_e295c33c30eaaba3ce76ee53",
       "sourceFieldIds": [
        "acfld_912b1c5d10d5",
        "acfld_9771d5d4f3c6"
       ],
       "label": "已有疾病",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "糖尿病",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "糖尿病",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档填写；本人情况或外部已有结论变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6e8a277c5246",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_442f1ecd29d1",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_dfb8e2ff3907553f6062c7ee",
       "sourceFieldIds": [
        "acfld_692d2cbe5459"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "72.5",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "72.5",
         "unit": "kg",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档填写；本人情况或外部已有结论变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e99181a9b160",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_442f1ecd29d1",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_234f7ad92d1b98e9e153e663",
       "sourceFieldIds": [
        "acfld_becb45e91359"
       ],
       "label": "本人不适",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "无",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "onset_at",
         "label": "不适起始时间",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "onset_at",
           "label": "不适起始时间",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "onset_at",
         "label": "不适起始时间",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档填写；本人情况或外部已有结论变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b5770d1a460d",
       "indicatorId": "ind_620f95416802",
       "formId": "acf_442f1ecd29d1",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_5c5de52b30f277509c5b4991",
       "sourceFieldIds": [
        "acfld_381c68ae0bd2"
       ],
       "label": "自我记录能力",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "独立",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "独立",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档填写；本人情况或外部已有结论变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f38db6111cf1",
       "indicatorId": "ind_b3f3a0059172",
       "formId": "acf_442f1ecd29d1",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_4232b68c721e177c87b98219",
       "sourceFieldIds": [
        "acfld_699e55923874"
       ],
       "label": "已有体重类别",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "已有资料记录：肥胖",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已有资料记录：肥胖",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "改善生活习惯，持续记录体重",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档填写；本人情况或外部已有结论变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_48415f2999a6",
       "indicatorId": "ind_f170ff1192d6",
       "formId": "acf_442f1ecd29d1",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_9593d6e838503749959e5387",
       "sourceFieldIds": [
        "acfld_9934cc7384e5"
       ],
       "label": "体脂率",
       "type": "number",
       "definitionUnit": "%",
       "unit": "%",
       "options": [],
       "value": "35",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "35",
         "unit": "%",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档填写；本人情况或外部已有结论变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_afefe303d0ce",
       "indicatorId": "ind_1731a8949eda",
       "formId": "acf_442f1ecd29d1",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_1c116dc33f09d7a2dfcd8e4f",
       "sourceFieldIds": [
        "acfld_9934cc7384e5"
       ],
       "label": "肌肉量",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "39.2",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "39.2",
         "unit": "kg",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档填写；本人情况或外部已有结论变化时更新。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_459371854dc6",
     "title": "已有检验结果记录表",
     "direction": "体重管理",
     "formId": "acf_459371854dc6",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_c83fa887f5e8",
       "indicatorId": "ind_5c294bf17773",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_c15ff4a4665fa57b6df1974c",
       "sourceFieldIds": [
        "acfld_ec0d1b20c983"
       ],
       "label": "总胆固醇（TC）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "4.8",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4.8",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6afa6c717033",
       "indicatorId": "ind_103bbdd9d2b5",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_a7c415abfe623ecdd7f8b4da",
       "sourceFieldIds": [
        "acfld_0430cfda7841"
       ],
       "label": "甘油三酯（TG）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "1.3",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1.3",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_964015fb359a",
       "indicatorId": "ind_0bb70b79a5ad",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_2cd065cdb7aa4feba42b4372",
       "sourceFieldIds": [
        "acfld_eec4a743912e"
       ],
       "label": "低密度脂蛋白胆固醇（LDL-C）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "2.6",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2.6",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9946bf1e3c56",
       "indicatorId": "ind_42ee0b2e679a",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d070325276b9f2febfebf2a1",
       "sourceFieldIds": [
        "acfld_e06b245c697c"
       ],
       "label": "高密度脂蛋白胆固醇（HDL-C）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "1.4",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1.4",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_964b91ecc63c",
       "indicatorId": "ind_16022e0c64b6",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_cc3f2ce170ed2fc5418daffb",
       "sourceFieldIds": [
        "acfld_cf8fb0149487"
       ],
       "label": "空腹血糖",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "8.4",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "8.4",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f31766e96d7d",
       "indicatorId": "ind_86bfd9314c9e",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_22bf3b1f6702ab9c1f895355",
       "sourceFieldIds": [
        "acfld_765726a02ccb"
       ],
       "label": "血清肌酐",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "μmol/L",
       "options": [],
       "value": "68",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "68",
         "unit": "μmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "μmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "μmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f92f846ff749",
       "indicatorId": "ind_e66049bfd333",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_605b466a6a866e665e717c4c",
       "sourceFieldIds": [
        "acfld_90d0a080f44d"
       ],
       "label": "血尿素",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "5.2",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5.2",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_cd874a8654a5",
       "indicatorId": "ind_12dcc5001606",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_8da0f21f818026e7d48cde28",
       "sourceFieldIds": [
        "acfld_b05d4edbe504"
       ],
       "label": "血钾",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "4.2",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4.2",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f2d87014782d",
       "indicatorId": "ind_cdb991f1b74a",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_578728d789222212971d6356",
       "sourceFieldIds": [
        "acfld_b2f9bc5b5e78"
       ],
       "label": "血钠",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "140",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "140",
         "unit": "mmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_646e716c0cec",
       "indicatorId": "ind_b3ae6ed659f8",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_0437169743cc60a9f2691c55",
       "sourceFieldIds": [
        "acfld_33d7f3b3d86c"
       ],
       "label": "血红蛋白",
       "type": "text",
       "definitionUnit": "g/L",
       "unit": "g/L",
       "options": [],
       "value": "128",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "128",
         "unit": "g/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "g/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "g/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_c66f76373744",
       "indicatorId": "ind_601acf6b82bf",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_1a8429e922fe72416daf7bbe",
       "sourceFieldIds": [
        "acfld_ff38f9391d10"
       ],
       "label": "白细胞计数",
       "type": "text",
       "definitionUnit": "×10⁹/L",
       "unit": "×10⁹/L",
       "options": [],
       "value": "5.6",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5.6",
         "unit": "×10⁹/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "×10⁹/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "×10⁹/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_57baf868578c",
       "indicatorId": "ind_e59387b0e01c",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_5afba88d9a9cc4056555e630",
       "sourceFieldIds": [
        "acfld_0260e6b1a475"
       ],
       "label": "血小板计数",
       "type": "text",
       "definitionUnit": "×10⁹/L",
       "unit": "×10⁹/L",
       "options": [],
       "value": "220",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "220",
         "unit": "×10⁹/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "×10⁹/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "×10⁹/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_079d95d20c23",
       "indicatorId": "ind_1ea62dd4dad9",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d466ca747e5a2931d3f9280c",
       "sourceFieldIds": [
        "acfld_c1f87ccf0aa8"
       ],
       "label": "尿蛋白",
       "type": "text",
       "definitionUnit": "原报告单位",
       "unit": "定性",
       "options": [],
       "value": "阴性",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "阴性",
         "unit": "定性",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "定性",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "定性",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_73b50b4b33f9",
       "indicatorId": "ind_e0df1ca4d38b",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_7719f9a7eef0d44b30684c32",
       "sourceFieldIds": [
        "acfld_bb3990f7a6ff"
       ],
       "label": "尿糖",
       "type": "text",
       "definitionUnit": "原报告单位",
       "unit": "定性",
       "options": [],
       "value": "阴性",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "阴性",
         "unit": "定性",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "定性",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "定性",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0e5eede594ff",
       "indicatorId": "ind_01a40b1654d7",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_2237c73bc1ea86749d46c050",
       "sourceFieldIds": [
        "acfld_0575315daa78"
       ],
       "label": "尿酮体",
       "type": "text",
       "definitionUnit": "原报告单位",
       "unit": "定性",
       "options": [],
       "value": "阴性",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "阴性",
         "unit": "定性",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "定性",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "定性",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_cc44b537c6f6",
       "indicatorId": "ind_5beebd48603d",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_227e89efdb5e383aa74f3bda",
       "sourceFieldIds": [
        "acfld_873837d2f64e"
       ],
       "label": "尿潜血",
       "type": "text",
       "definitionUnit": "原报告单位",
       "unit": "定性",
       "options": [],
       "value": "阴性",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "阴性",
         "unit": "定性",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "定性",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "定性",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3a9fb5243705",
       "indicatorId": "ind_b11f9104cd78",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_7cb08af34de3c01ee2a54d9e",
       "sourceFieldIds": [
        "acfld_f53c16131f3a"
       ],
       "label": "谷丙转氨酶（ALT）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "U/L",
       "options": [],
       "value": "22",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "22",
         "unit": "U/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "U/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "U/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6c7585102af1",
       "indicatorId": "ind_b62ba567350a",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_9ac66df7c12c37471c29dc71",
       "sourceFieldIds": [
        "acfld_3e564c309067"
       ],
       "label": "谷草转氨酶（AST）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "U/L",
       "options": [],
       "value": "21",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "21",
         "unit": "U/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "U/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "U/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_208bb1c8cf6e",
       "indicatorId": "ind_d965b5a6c98a",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d9f6549277cf84d1cf4691fc",
       "sourceFieldIds": [
        "acfld_c62d053834fe"
       ],
       "label": "白蛋白",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "g/L",
       "options": [],
       "value": "42",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "42",
         "unit": "g/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "g/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "g/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_84d3a631cf75",
       "indicatorId": "ind_ea34c0ab629f",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_7fa5b426b3252a891754ee19",
       "sourceFieldIds": [
        "acfld_0cd7a6eeaf0c"
       ],
       "label": "总胆红素",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "μmol/L",
       "options": [],
       "value": "12",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "12",
         "unit": "μmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "μmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "μmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_88c2dc3b0ebf",
       "indicatorId": "ind_39fea5ae5dc2",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d1c03b1aaeaa71c26b25062d",
       "sourceFieldIds": [
        "acfld_c6b83d31ec41"
       ],
       "label": "结合胆红素",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "μmol/L",
       "options": [],
       "value": "3",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "μmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "μmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "μmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4e2a3b7b4aba",
       "indicatorId": "ind_be6ba4642787",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_dc33ac7055dba696d4bef112",
       "sourceFieldIds": [
        "acfld_e5d746c473ce"
       ],
       "label": "尿微量白蛋白",
       "type": "text",
       "definitionUnit": "原报告单位",
       "unit": "mg/L",
       "options": [],
       "value": "10",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "10",
         "unit": "mg/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mg/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mg/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4ea04dd19f45",
       "indicatorId": "ind_283e09f8cbc9",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_12bbd4281308979b8a9c9b9a",
       "sourceFieldIds": [
        "acfld_2fb230b1d0e6"
       ],
       "label": "糖化血红蛋白（HbA1c）",
       "type": "text",
       "definitionUnit": "%",
       "unit": "%",
       "options": [],
       "value": "7.8",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7.8",
         "unit": "%",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "%",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "%",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3a56f4d12a15",
       "indicatorId": "ind_3e3ed876434a",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d9652b1d99b723553f81845d",
       "sourceFieldIds": [
        "acfld_91139a78d323"
       ],
       "label": "估算肾小球滤过率（eGFR）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mL/min/1.73m²",
       "options": [],
       "value": "86",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "86",
         "unit": "mL/min/1.73m²",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "mL/min/1.73m²",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "mL/min/1.73m²",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_39b8e66c7a51",
       "indicatorId": "ind_aa25e1ccbf11",
       "formId": "acf_459371854dc6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_e9ca2ca74602dc4cdc4336c6",
       "sourceFieldIds": [
        "acfld_d9c90fe96d81"
       ],
       "label": "血尿酸（SUA）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "μmol/L",
       "options": [],
       "value": "315",
       "date": "2026-09-21",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "315",
         "unit": "μmol/L",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_a03001d8a7050b6e1c669ae8",
           "label": "检查日期",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "检查日期",
           "value": "2026-09-21",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_4e241038ee81a6e402936254",
           "label": "报告来源",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "报告来源",
           "value": "本人提供的既有体检报告",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_68262c7666e0f5300eaf6e8b",
           "label": "实际单位",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际单位",
           "value": "μmol/L",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_edef1635d3b26ff688ea2e67",
           "label": "原报告参考范围",
           "type": "text",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "原报告参考范围",
           "value": "原报告未标注",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_a03001d8a7050b6e1c669ae8",
         "label": "检查日期",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "检查日期",
         "value": "2026-09-21",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_4e241038ee81a6e402936254",
         "label": "报告来源",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "报告来源",
         "value": "本人提供的既有体检报告",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_68262c7666e0f5300eaf6e8b",
         "label": "实际单位",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际单位",
         "value": "μmol/L",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_edef1635d3b26ff688ea2e67",
         "label": "原报告参考范围",
         "type": "text",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "原报告参考范围",
         "value": "原报告未标注",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档登记已有报告；有新报告时更新。各项医学复查按外部已有日期，未提供留空。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_1a85f111bf9c",
     "title": "已有体检与检查结果记录表",
     "direction": "体重管理",
     "formId": "acf_1a85f111bf9c",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 建档复用已有年度体检及相关检查；有新结果时更新，仅填写适用且已提供的项目。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_7149a012ed89",
       "indicatorId": "ind_7c72fce045b2",
       "formId": "acf_1a85f111bf9c",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_990bdbb2488398561ac501e6",
       "sourceFieldIds": [
        "acfld_4762acc70cfa"
       ],
       "label": "口腔情况",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "正常",
        "缺齿",
        "龋齿",
        "义齿",
        "无",
        "有"
       ],
       "value": "义齿",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "义齿",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档复用已有年度体检及相关检查；有新结果时更新，仅填写适用且已提供的项目。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_11c1fbcdba46",
       "indicatorId": "ind_98e6e9ab69b2",
       "formId": "acf_1a85f111bf9c",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_504cd658004467e105c2a7fb",
       "sourceFieldIds": [
        "acfld_f331eb98a130"
       ],
       "label": "裸眼视力",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "左0.6，右0.6",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "左0.6，右0.6",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档复用已有年度体检及相关检查；有新结果时更新，仅填写适用且已提供的项目。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ecd77cfff4c0",
       "indicatorId": "ind_c290d1fcb3de",
       "formId": "acf_1a85f111bf9c",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_2a613488b8c880f8ccf066b7",
       "sourceFieldIds": [
        "acfld_f331eb98a130"
       ],
       "label": "矫正视力",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "左0.8，右0.8",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "左0.8，右0.8",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档复用已有年度体检及相关检查；有新结果时更新，仅填写适用且已提供的项目。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_58b1cf3ecf7f",
       "indicatorId": "ind_8e65ec9c3252",
       "formId": "acf_1a85f111bf9c",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_1750f6818422dbbe8430258b",
       "sourceFieldIds": [
        "acfld_75543435db86"
       ],
       "label": "听力情况",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "日常交谈可听清",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "日常交谈可听清",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档复用已有年度体检及相关检查；有新结果时更新，仅填写适用且已提供的项目。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_39de32d843a6",
       "indicatorId": "ind_d7337773ff97",
       "formId": "acf_1a85f111bf9c",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_33f385add3662b9edff50f03",
       "sourceFieldIds": [
        "acfld_75543435db86"
       ],
       "label": "运动功能",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "听见",
        "听不清",
        "可完成",
        "需协助"
       ],
       "value": "可完成",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "可完成",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档复用已有年度体检及相关检查；有新结果时更新，仅填写适用且已提供的项目。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_598436204247",
       "indicatorId": "ind_c7ec3950d4a8",
       "formId": "acf_1a85f111bf9c",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_f0776627cdb5dee7f469b6cf",
       "sourceFieldIds": [
        "acfld_4eb8fde757da"
       ],
       "label": "下肢水肿情况",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "无",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档复用已有年度体检及相关检查；有新结果时更新，仅填写适用且已提供的项目。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_87fcc5d8f41f",
     "title": "适用人群与近期健康记录表",
     "direction": "体重管理",
     "formId": "acf_87fcc5d8f41f",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 建档填写；仅填写本人适用内容，已有信息变化时更新。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_75595d733f26",
       "indicatorId": "ind_401723a26372",
       "formId": "acf_87fcc5d8f41f",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_1d67a589969bebaec439a73c",
       "sourceFieldIds": [
        "acfld_f537c9145da1"
       ],
       "label": "职业暴露史",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "无",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档填写；仅填写本人适用内容，已有信息变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_954f45e476dc",
       "indicatorId": "ind_341e3348f53b",
       "formId": "acf_87fcc5d8f41f",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_322280098b9adc5c41769d17",
       "sourceFieldIds": [
        "acfld_2758c14a2ae9"
       ],
       "label": "老年人健康自评",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "基本满意",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "基本满意",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档填写；仅填写本人适用内容，已有信息变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ab47e98d8e8e",
       "indicatorId": "ind_fe6a6867f1fa",
       "formId": "acf_87fcc5d8f41f",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_3c27ae8bccb57052f6b5a06f",
       "sourceFieldIds": [
        "acfld_c919f0ebdc16"
       ],
       "label": "生活自理能力",
       "type": "text",
       "definitionUnit": "分",
       "unit": "分",
       "options": [],
       "value": "0",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "分",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档填写；仅填写本人适用内容，已有信息变化时更新。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_72a14115f8af",
     "title": "基线身体指标记录表",
     "direction": "睡眠管理",
     "formId": "acf_72a14115f8af",
     "templateId": "sleep_standard",
     "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_afa172eaec28",
       "indicatorId": "ind_cd82de3f4a0b",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_49d35c829ef17fce9a3f8b6c",
       "sourceFieldIds": [
        "acfld_3b383ec0a5f4"
       ],
       "label": "收缩压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "138",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        },
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "138",
         "unit": "mmHg",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "measurement_side",
           "label": "测量侧别",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "左侧",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "左侧",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5d0fe2ac67bb",
       "indicatorId": "ind_065532444dca",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_8a177935c7567330e6c2f4cd",
       "sourceFieldIds": [
        "acfld_3b383ec0a5f4"
       ],
       "label": "舒张压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "86",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        },
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "86",
         "unit": "mmHg",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "measurement_side",
           "label": "测量侧别",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "左侧",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "左侧",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_cfce659a079e",
       "indicatorId": "ind_5f1e61a642db",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_24b70b1ec40fa35c549b6a94",
       "sourceFieldIds": [
        "acfld_ec8d52f61a87"
       ],
       "label": "心率",
       "type": "number",
       "definitionUnit": "次/分",
       "unit": "次/分",
       "options": [],
       "value": "72",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "72",
         "unit": "次/分",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6413284e546f",
       "indicatorId": "ind_2763b73dd129",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_aab317e14a2e7a15c1da12b7",
       "sourceFieldIds": [
        "acfld_5742dcfdf3b4"
       ],
       "label": "身高",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "160",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "160",
         "unit": "cm",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f80907bf1893",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_bf4d92ebfff1eb9eafd0d02b",
       "sourceFieldIds": [
        "acfld_5742dcfdf3b4"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "72.5",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "72.5",
         "unit": "kg",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fa2eecf9fa7d",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_b0fa41fe59438c50ce1bc112",
       "sourceFieldIds": [
        "acfld_28e6adad2d44"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "28.3",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "28.3",
         "unit": "kg/m²",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f6717b9c7483",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_123e6a52050525cf55e50f96",
       "sourceFieldIds": [
        "acfld_28e6adad2d44"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "91",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "91",
         "unit": "cm",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f056ec194dbe",
       "indicatorId": "ind_f0aabb2881d4",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_79aa059dc34a1f37a4d3acc4",
       "sourceFieldIds": [
        "acfld_ec8d52f61a87"
       ],
       "label": "体温",
       "type": "number",
       "definitionUnit": "℃",
       "unit": "℃",
       "options": [],
       "value": "36.5",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "36.5",
         "unit": "℃",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5f6bf07e1f8d",
       "indicatorId": "ind_fab473645825",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_e4e3fb300bed47cd24522278",
       "sourceFieldIds": [
        "acfld_ec8d52f61a87"
       ],
       "label": "脉率",
       "type": "number",
       "definitionUnit": "次/分",
       "unit": "次/分",
       "options": [],
       "value": "72",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "72",
         "unit": "次/分",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_942c9a5ff561",
       "indicatorId": "ind_80339509c01c",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_397ad196869b281bf0fe1dff",
       "sourceFieldIds": [
        "acfld_ec8d52f61a87"
       ],
       "label": "呼吸频率",
       "type": "number",
       "definitionUnit": "次/分",
       "unit": "次/分",
       "options": [],
       "value": "18",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "18",
         "unit": "次/分",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_be3dbdfd22d54d420bcd8c14",
           "label": "实际测量日期时间",
           "type": "datetime",
           "unit": "",
           "options": [],
           "when": "answered",
           "raw": "实际测量日期时间",
           "value": "2026-09-21T07:30",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_be3dbdfd22d54d420bcd8c14",
         "label": "实际测量日期时间",
         "type": "datetime",
         "unit": "",
         "options": [],
         "when": "answered",
         "raw": "实际测量日期时间",
         "value": "2026-09-21T07:30",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_18d91b33b2cde012f3665498",
       "indicatorId": "ind_adb053a2c98beccafff79c6c",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_5e41fa90ea86360d06dd2a80",
       "sourceFieldIds": [],
       "label": "本人最希望改善的内容",
       "type": "textarea",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "规律进餐，减少夜间醒来，持续记录血糖与体重",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "规律进餐，减少夜间醒来，持续记录血糖与体重",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {
        "zone": "baseline-focus"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f48401ba158515def10c667d",
       "indicatorId": "ind_0467fdaa8c17870ead0258d8",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_5108963df54d8897d336d0f5",
       "sourceFieldIds": [],
       "label": "诉求影响日常天数",
       "type": "number",
       "definitionUnit": "天/周",
       "unit": "天/周",
       "options": [],
       "value": "3",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "天/周",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {
        "zone": "baseline-focus"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_acdafb06775a4b14db3583b8",
       "indicatorId": "ind_e394e14c37b662ca181e0246",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_e276753c4909aec9ebf4ce4a",
       "sourceFieldIds": [],
       "label": "近期不适",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无",
        "有"
       ],
       "value": "无",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_240b86b9a28c7cf13d5353c8",
         "label": "不适内容",
         "type": "textarea",
         "unit": "",
         "options": [],
         "when": "有",
         "raw": "不适内容"
        },
        {
         "id": "attr_e63b37a08a397bd4c41a195e",
         "label": "不适起始时间",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "有",
         "raw": "不适起始时间"
        },
        {
         "id": "attr_6148eb06b28b382a09d11a01",
         "label": "受影响天数",
         "type": "number",
         "unit": "天/周",
         "options": [],
         "when": "有",
         "raw": "受影响天数"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "attr_240b86b9a28c7cf13d5353c8",
           "label": "不适内容",
           "type": "textarea",
           "unit": "",
           "options": [],
           "when": "有",
           "raw": "不适内容",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_e63b37a08a397bd4c41a195e",
           "label": "不适起始时间",
           "type": "date",
           "unit": "",
           "options": [],
           "when": "有",
           "raw": "不适起始时间",
           "value": "不适用（本人无此项记录）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "attr_6148eb06b28b382a09d11a01",
           "label": "受影响天数",
           "type": "number",
           "unit": "天/周",
           "options": [],
           "when": "有",
           "raw": "受影响天数",
           "value": "0",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "天/周",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_240b86b9a28c7cf13d5353c8",
         "label": "不适内容",
         "type": "textarea",
         "unit": "",
         "options": [],
         "when": "有",
         "raw": "不适内容",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_e63b37a08a397bd4c41a195e",
         "label": "不适起始时间",
         "type": "date",
         "unit": "",
         "options": [],
         "when": "有",
         "raw": "不适起始时间",
         "value": "不适用（本人无此项记录）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "attr_6148eb06b28b382a09d11a01",
         "label": "受影响天数",
         "type": "number",
         "unit": "天/周",
         "options": [],
         "when": "有",
         "raw": "受影响天数",
         "value": "0",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "天/周",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {
        "zone": "baseline-focus"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_38fb982b5b847cd9f80917d8",
       "indicatorId": "ind_e98e6598333962dad304ce31",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_ef6adf41a031c9c46dd10130",
       "sourceFieldIds": [
        "acfld_110150822378"
       ],
       "label": "测量日期",
       "type": "date",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "2026-09-21",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2026-09-21",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {
        "zone": "baseline-body-context"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b7e9dbba7d4aba5558b3f6cf",
       "indicatorId": "ind_6aa33029182632c8d4889ed8",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_4720cfcaff2f20e99dc7c3a8",
       "sourceFieldIds": [
        "acfld_110150822378"
       ],
       "label": "测量时间",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "07:30",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "07:30",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {
        "zone": "baseline-body-context"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b66a8cd97028a634894a1a9d",
       "indicatorId": "ind_5964183885c7e6213da985c8",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_c26b642708fd01b2f5830922",
       "sourceFieldIds": [
        "acfld_110150822378"
       ],
       "label": "测量场景",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "家庭",
        "外部体检",
        "其他"
       ],
       "value": "家庭",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "家庭",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {
        "zone": "baseline-body-context"
       },
       "occurrences": []
      },
      {
       "fieldRefId": "iref_278f944400f2fc6d5c855236",
       "indicatorId": "ind_16eee44d89cd5c5e6712904f",
       "formId": "acf_72a14115f8af",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_aeb06e708e39892cbc162821",
       "sourceFieldIds": [
        "acfld_110150822378"
       ],
       "label": "测量体位",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "坐位，静息后测量",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [
        "用户确认的基本档案与基线整合方案，2026-11-05"
       ],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "坐位，静息后测量",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 首次建档复用已有同次测量；各指标记实际测量日期。",
       "presentation": {
        "zone": "baseline-body-context"
       },
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_71a6ec5dcd83",
     "title": "睡眠基线记录表",
     "direction": "睡眠管理",
     "formId": "acf_71a6ec5dcd83",
     "templateId": "sleep_standard",
     "frequency": "频次 建档记录；有新的外部已有结果时更新。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_d8ef3a677312",
       "indicatorId": "ind_cefd6697fc00",
       "formId": "acf_71a6ec5dcd83",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_6a76cdb360b64ef12bef6cc7",
       "sourceFieldIds": [
        "acfld_45bc247a2add",
        "acfld_95a3bfda6794"
       ],
       "label": "睡眠困扰",
       "type": "multiselect",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "入睡慢",
        "夜间易醒",
        "早醒",
        "睡眠不足",
        "睡眠过多",
        "作息不规律",
        "多梦惊醒",
        "白天困倦",
        "其他"
       ],
       "value": [
        "夜间易醒",
        "睡眠不足"
       ],
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        },
        {
         "id": "affected_nights",
         "label": "各类困扰受影响天数",
         "options": [],
         "raw": "",
         "type": "number",
         "unit": "天/周或原记录单位"
        },
        {
         "id": "sleep_detail",
         "label": "其他睡眠困扰说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "夜间易醒",
          "睡眠不足"
         ],
         "unit": "",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          },
          {
           "id": "affected_nights",
           "label": "各类困扰受影响天数",
           "options": [],
           "raw": "",
           "type": "number",
           "unit": "天/周或原记录单位",
           "value": "2",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "天/周或原记录单位",
           "date": "2026-09-21"
          },
          {
           "id": "sleep_detail",
           "label": "其他睡眠困扰说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        },
        {
         "id": "affected_nights",
         "label": "各类困扰受影响天数",
         "options": [],
         "raw": "",
         "type": "number",
         "unit": "天/周或原记录单位",
         "value": "2",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "天/周或原记录单位",
         "date": "2026-09-21"
        },
        {
         "id": "sleep_detail",
         "label": "其他睡眠困扰说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档记录；有新的外部已有结果时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_45c91fc4a2ba",
       "indicatorId": "ind_e5783487323e",
       "formId": "acf_71a6ec5dcd83",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_6387dfce512a51aec43a8403",
       "sourceFieldIds": [
        "acfld_3064bb035196"
       ],
       "label": "睡眠自评",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "好",
        "一般",
        "差"
       ],
       "value": "一般",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "一般",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录；有新的外部已有结果时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_94107d859781",
       "indicatorId": "ind_c044e3f6fc7f",
       "formId": "acf_71a6ec5dcd83",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_78bf3daafad6f661575c37f2",
       "sourceFieldIds": [
        "acfld_df5666e6c1b8"
       ],
       "label": "就寝时刻",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "22:30",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "22:30",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录；有新的外部已有结果时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4aff0ceb3f15",
       "indicatorId": "ind_59182228096c",
       "formId": "acf_71a6ec5dcd83",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_847abf6b762d8c1979c82e81",
       "sourceFieldIds": [
        "acfld_df5666e6c1b8"
       ],
       "label": "起床时刻",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "06:30",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "06:30",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录；有新的外部已有结果时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0ed91d41e1e3",
       "indicatorId": "ind_7b3972555047",
       "formId": "acf_71a6ec5dcd83",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_a41837514b5ebb59e5e7ebd2",
       "sourceFieldIds": [
        "acfld_df5666e6c1b8"
       ],
       "label": "轮班情况",
       "type": "text",
       "definitionUnit": "分钟/日",
       "unit": "分钟/日",
       "options": [],
       "value": "不轮班",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "不轮班",
         "unit": "分钟/日",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录；有新的外部已有结果时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_342bf55fed60",
       "indicatorId": "ind_f280a24cf354",
       "formId": "acf_71a6ec5dcd83",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_70fd5cc1e8548b4f54257984",
       "sourceFieldIds": [
        "acfld_df5666e6c1b8"
       ],
       "label": "日间补觉时长",
       "type": "number",
       "definitionUnit": "分钟/日",
       "unit": "分钟/日",
       "options": [],
       "value": "20",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟/日",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录；有新的外部已有结果时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fd8e9fff2776",
       "indicatorId": "ind_d9cc5371f254",
       "formId": "acf_71a6ec5dcd83",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_02aa8e12d6987b4850a11af6",
       "sourceFieldIds": [
        "acfld_29396509772d"
       ],
       "label": "打鼾情况",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "家属描述：偶尔打鼾",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "家属描述：偶尔打鼾",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录；有新的外部已有结果时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_de35d1160ef1",
       "indicatorId": "ind_1c26271a3630",
       "formId": "acf_71a6ec5dcd83",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_59093cb6f08912b7bde65fda",
       "sourceFieldIds": [
        "acfld_29396509772d"
       ],
       "label": "憋醒或呼吸间歇情况",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "本人及家属未观察到",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "本人及家属未观察到",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录；有新的外部已有结果时更新。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_4f2d6530e716",
     "title": "既有健康资料与适用人群记录表",
     "direction": "睡眠管理",
     "formId": "acf_4f2d6530e716",
     "templateId": "sleep_standard",
     "frequency": "频次 建档复用已有资料；有新结果时更新，未提供或不适用项目留空。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_e65b12ddd08f",
       "indicatorId": "ind_51b10a63a60b",
       "formId": "acf_4f2d6530e716",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_f03f6f36150f416bf654dd67",
       "sourceFieldIds": [
        "acfld_1534d9538504",
        "acfld_d0607963fcdd"
       ],
       "label": "已有疾病",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "糖尿病",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "糖尿病",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档复用已有资料；有新结果时更新，未提供或不适用项目留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3d60334eb934",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_4f2d6530e716",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_af442d318ce50c92a030ace9",
       "sourceFieldIds": [
        "acfld_8f1b8044e11c"
       ],
       "label": "本人不适",
       "type": "multiselect",
       "definitionUnit": "天/周",
       "unit": "天/周",
       "options": [
        "无",
        "有"
       ],
       "value": [
        "无"
       ],
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "affected_days",
         "label": "受影响天数",
         "options": [],
         "raw": "",
         "type": "number",
         "unit": "天/周或原观察期"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "无"
         ],
         "unit": "天/周",
         "date": "2026-09-21",
         "supplements": [
          {
           "id": "affected_days",
           "label": "受影响天数",
           "options": [],
           "raw": "",
           "type": "number",
           "unit": "天/周或原观察期",
           "value": "0",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "天/周或原观察期",
           "date": "2026-09-21"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "affected_days",
         "label": "受影响天数",
         "options": [],
         "raw": "",
         "type": "number",
         "unit": "天/周或原观察期",
         "value": "0",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "天/周或原观察期",
         "date": "2026-09-21"
        }
       ],
       "frequency": "频次 建档复用已有资料；有新结果时更新，未提供或不适用项目留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0898926fc944",
       "indicatorId": "ind_401723a26372",
       "formId": "acf_4f2d6530e716",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_8df31dd9a0a348cfb9196019",
       "sourceFieldIds": [
        "acfld_14dd9fbc381e"
       ],
       "label": "职业暴露史",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "无",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档复用已有资料；有新结果时更新，未提供或不适用项目留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_dc03c6b18165",
       "indicatorId": "ind_c28713745b93",
       "formId": "acf_4f2d6530e716",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_67459c13fa9065e5ee236258",
       "sourceFieldIds": [
        "acfld_21c25c35e783"
       ],
       "label": "PHQ-9原得分",
       "type": "number",
       "definitionUnit": "分",
       "unit": "分",
       "options": [],
       "value": "4",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4",
         "unit": "分",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档复用已有资料；有新结果时更新，未提供或不适用项目留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2f2b05a41b07",
       "indicatorId": "ind_cf80c713de13",
       "formId": "acf_4f2d6530e716",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_3eeff0430b167435f9d0032d",
       "sourceFieldIds": [
        "acfld_21c25c35e783"
       ],
       "label": "GAD-7原得分",
       "type": "number",
       "definitionUnit": "分",
       "unit": "分",
       "options": [],
       "value": "3",
       "date": "2026-09-21",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "分",
         "date": "2026-09-21",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档复用已有资料；有新结果时更新，未提供或不适用项目留空。",
       "presentation": {},
       "occurrences": []
      }
     ]
    }
   ]
  },
  {
   "id": "03",
   "number": 3,
   "title": "风险等级与管理安排",
   "summary": "本阶段以规律进餐、持续记录和逐步改善生活习惯为重点，每周三与健康管理师回顾一次。",
   "confirmedAt": "2026-10-26",
   "version": 2,
   "groups": [
    {
     "id": "acf_72370db626ae",
     "title": "管理类别与服务安排表",
     "direction": "2型糖尿病",
     "formId": "acf_72370db626ae",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 进入本档时记录；已有管理类别或服务安排变化时更新。\n（常规管理）非医疗联系建议每2个月1次，全年6次。\n（强化管理）非医疗联系建议每月1次，全年12次。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_acc8cdd76613",
       "indicatorId": "ind_16022e0c64b6",
       "formId": "acf_72370db626ae",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_fe9320c4a42a0b13f2422990",
       "sourceFieldIds": [
        "acfld_ce7300bc2163"
       ],
       "label": "空腹血糖",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "7.2",
       "date": "2026-10-22",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_05e5b28c7217",
         "label": "已有血糖目标",
         "options": [],
         "raw": "已有血糖目标；空腹 单位；餐后 小时 单位；HbA1c %；已有目标日期",
         "type": "text",
         "unit": "%、小时"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7.2",
         "unit": "mmol/L",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "attr_05e5b28c7217",
           "label": "已有血糖目标",
           "options": [],
           "raw": "已有血糖目标；空腹 单位；餐后 小时 单位；HbA1c %；已有目标日期",
           "type": "text",
           "unit": "%、小时",
           "value": "已有安排：空腹7.0 mmol/L；餐后2小时10.0 mmol/L；HbA1c 7.0%；记录日期2026-10-01",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "%、小时",
           "date": "2026-10-22"
          }
         ]
        },
        "target": {
         "label": "已有目标",
         "value": "7.0",
         "unit": "mmol/L",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "attr_05e5b28c7217",
           "label": "已有血糖目标",
           "options": [],
           "raw": "已有血糖目标；空腹 单位；餐后 小时 单位；HbA1c %；已有目标日期",
           "type": "text",
           "unit": "%、小时",
           "value": "已有安排：空腹7.0 mmol/L；餐后2小时10.0 mmol/L；HbA1c 7.0%；记录日期2026-10-01",
           "notApplicable": false,
           "role": "target",
           "recordedUnit": "%、小时",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_05e5b28c7217",
         "label": "已有血糖目标",
         "options": [],
         "raw": "已有血糖目标；空腹 单位；餐后 小时 单位；HbA1c %；已有目标日期",
         "type": "text",
         "unit": "%、小时",
         "value": "已有安排：空腹7.0 mmol/L；餐后2小时10.0 mmol/L；HbA1c 7.0%；记录日期2026-10-01",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "%、小时",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 进入本档时记录；已有管理类别或服务安排变化时更新。\n（常规管理）非医疗联系建议每2个月1次，全年6次。\n（强化管理）非医疗联系建议每月1次，全年12次。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_87d82347eec2",
       "indicatorId": "ind_283e09f8cbc9",
       "formId": "acf_72370db626ae",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_150b230cfff1b478de6147bf",
       "sourceFieldIds": [
        "acfld_ce7300bc2163"
       ],
       "label": "糖化血红蛋白（HbA1c）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "%",
       "options": [],
       "value": "7.4",
       "date": "2026-10-26",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_c3b8e8485989",
         "label": "已有血糖目标",
         "options": [],
         "raw": "已有血糖目标；空腹 单位；餐后 小时 单位；HbA1c %；已有目标日期",
         "type": "text",
         "unit": "%、小时"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7.4",
         "unit": "%",
         "date": "2026-10-26",
         "supplements": [
          {
           "id": "attr_c3b8e8485989",
           "label": "已有血糖目标",
           "options": [],
           "raw": "已有血糖目标；空腹 单位；餐后 小时 单位；HbA1c %；已有目标日期",
           "type": "text",
           "unit": "%、小时",
           "value": "已有安排：空腹7.0 mmol/L；餐后2小时10.0 mmol/L；HbA1c 7.0%；记录日期2026-10-01",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "%、小时",
           "date": "2026-10-26"
          }
         ]
        },
        "target": {
         "label": "已有目标",
         "value": "7.0",
         "unit": "%",
         "date": "2026-10-26",
         "supplements": [
          {
           "id": "attr_c3b8e8485989",
           "label": "已有血糖目标",
           "options": [],
           "raw": "已有血糖目标；空腹 单位；餐后 小时 单位；HbA1c %；已有目标日期",
           "type": "text",
           "unit": "%、小时",
           "value": "已有安排：空腹7.0 mmol/L；餐后2小时10.0 mmol/L；HbA1c 7.0%；记录日期2026-10-01",
           "notApplicable": false,
           "role": "target",
           "recordedUnit": "%、小时",
           "date": "2026-10-26"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_c3b8e8485989",
         "label": "已有血糖目标",
         "options": [],
         "raw": "已有血糖目标；空腹 单位；餐后 小时 单位；HbA1c %；已有目标日期",
         "type": "text",
         "unit": "%、小时",
         "value": "已有安排：空腹7.0 mmol/L；餐后2小时10.0 mmol/L；HbA1c 7.0%；记录日期2026-10-01",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "%、小时",
         "date": "2026-10-26"
        }
       ],
       "frequency": "频次 进入本档时记录；已有管理类别或服务安排变化时更新。\n（常规管理）非医疗联系建议每2个月1次，全年6次。\n（强化管理）非医疗联系建议每月1次，全年12次。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e34151c52667",
       "indicatorId": "ind_898f9e3ecb1a",
       "formId": "acf_72370db626ae",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_07c136151ebaac1b055973ac",
       "sourceFieldIds": [
        "acfld_ce7300bc2163"
       ],
       "label": "餐后血糖",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "9.5",
       "date": "2026-10-22",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_b164aa6eec46",
         "label": "已有血糖目标",
         "options": [],
         "raw": "已有血糖目标；空腹 单位；餐后 小时 单位；HbA1c %；已有目标日期",
         "type": "text",
         "unit": "%、小时"
        },
        {
         "id": "postmeal_interval",
         "label": "实际餐后间隔",
         "options": [],
         "raw": "保留原记录，不默认为固定2小时。",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "9.5",
         "unit": "mmol/L",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "attr_b164aa6eec46",
           "label": "已有血糖目标",
           "options": [],
           "raw": "已有血糖目标；空腹 单位；餐后 小时 单位；HbA1c %；已有目标日期",
           "type": "text",
           "unit": "%、小时",
           "value": "已有安排：空腹7.0 mmol/L；餐后2小时10.0 mmol/L；HbA1c 7.0%；记录日期2026-10-01",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "%、小时",
           "date": "2026-10-22"
          },
          {
           "id": "postmeal_interval",
           "label": "实际餐后间隔",
           "options": [],
           "raw": "保留原记录，不默认为固定2小时。",
           "type": "text",
           "unit": "",
           "value": "2小时（原记录）",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        },
        "target": {
         "label": "已有目标",
         "value": "10.0",
         "unit": "mmol/L",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "attr_b164aa6eec46",
           "label": "已有血糖目标",
           "options": [],
           "raw": "已有血糖目标；空腹 单位；餐后 小时 单位；HbA1c %；已有目标日期",
           "type": "text",
           "unit": "%、小时",
           "value": "已有安排：空腹7.0 mmol/L；餐后2小时10.0 mmol/L；HbA1c 7.0%；记录日期2026-10-01",
           "notApplicable": false,
           "role": "target",
           "recordedUnit": "%、小时",
           "date": "2026-10-22"
          },
          {
           "id": "postmeal_interval",
           "label": "实际餐后间隔",
           "options": [],
           "raw": "保留原记录，不默认为固定2小时。",
           "type": "text",
           "unit": "",
           "value": "2小时（原记录）",
           "notApplicable": false,
           "role": "target",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_b164aa6eec46",
         "label": "已有血糖目标",
         "options": [],
         "raw": "已有血糖目标；空腹 单位；餐后 小时 单位；HbA1c %；已有目标日期",
         "type": "text",
         "unit": "%、小时",
         "value": "已有安排：空腹7.0 mmol/L；餐后2小时10.0 mmol/L；HbA1c 7.0%；记录日期2026-10-01",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "%、小时",
         "date": "2026-10-22"
        },
        {
         "id": "postmeal_interval",
         "label": "实际餐后间隔",
         "options": [],
         "raw": "保留原记录，不默认为固定2小时。",
         "type": "text",
         "unit": "",
         "value": "2小时（原记录）",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 进入本档时记录；已有管理类别或服务安排变化时更新。\n（常规管理）非医疗联系建议每2个月1次，全年6次。\n（强化管理）非医疗联系建议每月1次，全年12次。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d4203809728f",
       "indicatorId": "ind_92f724aa873e",
       "formId": "acf_72370db626ae",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_1f0040cb4e861ce194925874",
       "sourceFieldIds": [
        "acfld_93796b3b4a7d"
       ],
       "label": "2型糖尿病管理类别",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "常规管理",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "常规管理",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 进入本档时记录；已有管理类别或服务安排变化时更新。\n（常规管理）非医疗联系建议每2个月1次，全年6次。\n（强化管理）非医疗联系建议每月1次，全年12次。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_66c80b3d7651",
     "title": "管理类别与本阶段安排表",
     "direction": "体重管理",
     "formId": "acf_66c80b3d7651",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 启用本档时填写；已有分类 目标或安排变化时更新。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_75840c6445e8",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_66c80b3d7651",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_46c32224aca103136371468c",
       "sourceFieldIds": [
        "acfld_8282b1036cd8"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "71.4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [
        {
         "id": "attr_f0a63b008779",
         "label": "本阶段体重目标",
         "options": [],
         "raw": "本阶段体重目标；当前 kg 目标 kg；约定复核日期",
         "type": "text",
         "unit": "kg"
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "71.4",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "attr_f0a63b008779",
           "label": "本阶段体重目标",
           "options": [],
           "raw": "本阶段体重目标；当前 kg 目标 kg；约定复核日期",
           "type": "text",
           "unit": "kg",
           "value": "71.0",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "kg",
           "date": "2026-10-22"
          }
         ]
        },
        "target": {
         "label": "已有目标",
         "value": "71.0",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "attr_f0a63b008779",
           "label": "本阶段体重目标",
           "options": [],
           "raw": "本阶段体重目标；当前 kg 目标 kg；约定复核日期",
           "type": "text",
           "unit": "kg",
           "value": "71.0",
           "notApplicable": false,
           "role": "target",
           "recordedUnit": "kg",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "attr_f0a63b008779",
         "label": "本阶段体重目标",
         "options": [],
         "raw": "本阶段体重目标；当前 kg 目标 kg；约定复核日期",
         "type": "text",
         "unit": "kg",
         "value": "71.0",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "kg",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 启用本档时填写；已有分类 目标或安排变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_dc5ca052f473",
       "indicatorId": "ind_fe1dcc33f84b",
       "formId": "acf_66c80b3d7651",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_ba9ab79ad195ee17c7e429e4",
       "sourceFieldIds": [
        "acfld_9191c8dcd0fe"
       ],
       "label": "体重管理类别",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "常规管理",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "常规管理",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 启用本档时填写；已有分类 目标或安排变化时更新。",
       "presentation": {},
       "occurrences": []
      }
     ]
    }
   ]
  },
  {
   "id": "04",
   "number": 4,
   "title": "生活干预",
   "summary": "规律进餐，记录食物份量；保持作息，关注本人感受。",
   "confirmedAt": "2026-10-26",
   "version": 2,
   "groups": [
    {
     "id": "acf_97a8f9c504db",
     "title": "饮食营养与食品安全记录表",
     "direction": "2型糖尿病",
     "formId": "acf_97a8f9c504db",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
     "previewCount": 4,
     "fields": [
      {
       "fieldRefId": "iref_61e28a1331c9",
       "indicatorId": "ind_3ae59684d803",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_0fb8c57cc260109b47335143",
       "sourceFieldIds": [
        "acfld_1edc9881eae3"
       ],
       "label": "蔬菜摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "400",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "400",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "400",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6ade896f6b8c",
       "indicatorId": "ind_79dc68ad64a6",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_908dc5ac1ebf33f97daaf598",
       "sourceFieldIds": [
        "acfld_fac1422c61f4"
       ],
       "label": "水果摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "150",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "150",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a6d7d4f1f290",
       "indicatorId": "ind_1b29c014d51f",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_df26f902206b1809058ca163",
       "sourceFieldIds": [
        "acfld_24da8c9ff9f3"
       ],
       "label": "食盐摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "5",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b223facb6740",
       "indicatorId": "ind_4e866426cba5",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_250e7dd4d7bede4e2427e1e6",
       "sourceFieldIds": [
        "acfld_24da8c9ff9f3"
       ],
       "label": "烹调油摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "25",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "25",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "25",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7bb87498d7b1",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_dd3331340494536499aa1c77",
       "sourceFieldIds": [
        "acfld_3b2a08cfcc3c"
       ],
       "label": "本人不适",
       "type": "multiselect",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无相关问题",
        "有",
        "不详"
       ],
       "value": [
        "无相关问题"
       ],
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "无相关问题"
         ],
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_02049f3baafa",
       "indicatorId": "ind_a4e6253ce5c0",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_d8ff21f24d7d2c67295f91df",
       "sourceFieldIds": [
        "acfld_9fe5a0a20299"
       ],
       "label": "漏餐频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e036ea1d80da",
       "indicatorId": "ind_97059317483e",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_4536fb3fdf90e84047ac71fc",
       "sourceFieldIds": [
        "acfld_e75c41c4f5ab"
       ],
       "label": "蛋摄入量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "g/日",
       "options": [],
       "value": "50",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "50",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_972050360801",
       "indicatorId": "ind_3d8d1bb993ad",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_de27bd7254f7c9e3088b186b",
       "sourceFieldIds": [
        "acfld_6c2df543d088"
       ],
       "label": "饮水量",
       "type": "number",
       "definitionUnit": "mL/日",
       "unit": "mL/日",
       "options": [],
       "value": "1500",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1500",
         "unit": "mL/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_64a2030ba62a",
       "indicatorId": "ind_6a46172e4a1b",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_86602abeae217b57eebdcbb1",
       "sourceFieldIds": [
        "acfld_549ea3bb52b3"
       ],
       "label": "含糖饮料饮用量",
       "type": "number",
       "definitionUnit": "mL/日",
       "unit": "mL/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "mL/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_209186798811",
       "indicatorId": "ind_b6aebc9f88bd",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_7d1afbdb38aaf274ced8be3a",
       "sourceFieldIds": [
        "acfld_3b2a08cfcc3c"
       ],
       "label": "食品安全情况",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "生熟分开，充分加热；核对食品保质期",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "生熟分开，充分加热；核对食品保质期",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_813a2f8d956d",
       "indicatorId": "ind_936a97924e05",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_29a9978a690cff431bc568f2",
       "sourceFieldIds": [
        "acfld_aa0a00ee9934"
       ],
       "label": "早餐主食摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "75",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "75",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "75",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a31d64071d44",
       "indicatorId": "ind_1d7f731f4144",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_2e96d19388ce2c4609a62370",
       "sourceFieldIds": [
        "acfld_aa0a00ee9934"
       ],
       "label": "午餐主食摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "100",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "100",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "100",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_acc789a53f23",
       "indicatorId": "ind_ca01ea417e09",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_80e7c5f02a16f51a1d3e5302",
       "sourceFieldIds": [
        "acfld_aa0a00ee9934"
       ],
       "label": "晚餐主食摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "75",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "75",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "75",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_306f7e433817",
       "indicatorId": "ind_2526ea5a2812",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_1b5d9c116dbf6ff1c6fe45a2",
       "sourceFieldIds": [
        "acfld_aa0a00ee9934"
       ],
       "label": "全谷物摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "50",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "50",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "50",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3c2ecf181add",
       "indicatorId": "ind_f60b5ed92b49",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_eef096f08387fe3d08254fbc",
       "sourceFieldIds": [
        "acfld_9fe5a0a20299"
       ],
       "label": "加餐情况",
       "type": "text",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_bb68759d52b5",
       "indicatorId": "ind_8e7ebe793bea",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_0745a55f8b7dc33129c6ee25",
       "sourceFieldIds": [
        "acfld_1edc9881eae3"
       ],
       "label": "深色蔬菜摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "200",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "200",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "200",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_bef950fea582",
       "indicatorId": "ind_09d08b789aa0",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_5afc63e56c557814819196bb",
       "sourceFieldIds": [
        "acfld_e75c41c4f5ab"
       ],
       "label": "奶摄入量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "mL/日",
       "options": [],
       "value": "250",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "250",
         "unit": "mL/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_8293a29cd362",
       "indicatorId": "ind_0cd9a8819b57",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_8c09e4ff878e53a7ec623f42",
       "sourceFieldIds": [
        "acfld_e75c41c4f5ab"
       ],
       "label": "肉摄入量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "g/日",
       "options": [],
       "value": "50",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "50",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a299153cb427",
       "indicatorId": "ind_f0ce920c3ae7",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_c66721bca7fe0309a907d232",
       "sourceFieldIds": [
        "acfld_e75c41c4f5ab"
       ],
       "label": "鱼摄入量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "g/日",
       "options": [],
       "value": "50",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "50",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2e9696591409",
       "indicatorId": "ind_9538bf99d33e",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_e0517bf80924ab16f901a71f",
       "sourceFieldIds": [
        "acfld_e75c41c4f5ab"
       ],
       "label": "豆类摄入量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "g/日",
       "options": [],
       "value": "25",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "25",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6415db306c39",
       "indicatorId": "ind_18281a2c4ab3",
       "formId": "acf_97a8f9c504db",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_3e6e0ab17e7adcdb8c599ee7",
       "sourceFieldIds": [
        "acfld_549ea3bb52b3"
       ],
       "label": "甜食食用量",
       "type": "text",
       "definitionUnit": "mL/日",
       "unit": "mL/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "mL/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；有已有适用安排时记录下次目标。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_6f18d9f5be0b",
     "title": "睡眠与作息记录表",
     "direction": "2型糖尿病",
     "formId": "acf_6f18d9f5be0b",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 建档及每次随访回顾近7日。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_73cd6c814a84",
       "indicatorId": "ind_c044e3f6fc7f",
       "formId": "acf_6f18d9f5be0b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_a6f225679711938430ea1a77",
       "sourceFieldIds": [
        "acfld_af6dc62209b4"
       ],
       "label": "就寝时刻",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "22:30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "22:30",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_8b6800903c08",
       "indicatorId": "ind_59182228096c",
       "formId": "acf_6f18d9f5be0b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_8efbb1c987b3d0708246a371",
       "sourceFieldIds": [
        "acfld_af6dc62209b4"
       ],
       "label": "起床时刻",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "06:30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "06:30",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_430308808a0b",
       "indicatorId": "ind_a68bb6e79f3d",
       "formId": "acf_6f18d9f5be0b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_335a768df3676e86f4292a4e",
       "sourceFieldIds": [
        "acfld_3ce92f925d59"
       ],
       "label": "夜间睡眠时长",
       "type": "number",
       "definitionUnit": "小时/晚",
       "unit": "小时/晚",
       "options": [],
       "value": "6.8",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "6.8",
         "unit": "小时/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_8e8c83d736a8",
       "indicatorId": "ind_ed684282a259",
       "formId": "acf_6f18d9f5be0b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_7007fb95d1d02d2215ee8e43",
       "sourceFieldIds": [
        "acfld_451cec351553"
       ],
       "label": "夜间醒来次数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/晚",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_476ca6b734df",
       "indicatorId": "ind_d827a6f87dcd",
       "formId": "acf_6f18d9f5be0b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_9f543594ec668924d5aaee2a",
       "sourceFieldIds": [
        "acfld_dec95f883a9f"
       ],
       "label": "日间困倦",
       "type": "text",
       "definitionUnit": "天/周",
       "unit": "天/周",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_77db46909fe4",
     "title": "吸烟与饮酒记录表",
     "direction": "2型糖尿病",
     "formId": "acf_77db46909fe4",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 建档及每次随访回顾近7日；戒烟状态变化时更新。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_a3e6ea697972",
       "indicatorId": "ind_ff94095249ee",
       "formId": "acf_77db46909fe4",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_05bdd47ba2924cbc0482ea7f",
       "sourceFieldIds": [
        "acfld_392814d30422"
       ],
       "label": "吸烟状态",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "从不",
        "已戒",
        "目前吸烟",
        "无",
        "有"
       ],
       "value": "已戒",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已戒",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；戒烟状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fc20ad15180d",
       "indicatorId": "ind_ad8d94f5a1e2",
       "formId": "acf_77db46909fe4",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_3591da50d612c58020e56a3e",
       "sourceFieldIds": [
        "acfld_3aae033bed31"
       ],
       "label": "日吸烟量",
       "type": "number",
       "definitionUnit": "支/日",
       "unit": "支/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "0",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；戒烟状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fec0aca4099e",
       "indicatorId": "ind_53394bf4c037",
       "formId": "acf_77db46909fe4",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_037551fb4680c7cdb00840a1",
       "sourceFieldIds": [
        "acfld_ef2c0160657c"
       ],
       "label": "饮酒状态",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "原记录",
       "options": [],
       "value": "已戒",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已戒",
         "unit": "原记录",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；戒烟状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a5b450edf0a5",
       "indicatorId": "ind_b1bc4cb2b32e",
       "formId": "acf_77db46909fe4",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_ccd0b627471ca1b7215b9bb4",
       "sourceFieldIds": [
        "acfld_ef2c0160657c"
       ],
       "label": "饮用酒种类",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "原记录",
       "options": [],
       "value": "本期不饮酒",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "本期不饮酒",
         "unit": "原记录",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；戒烟状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6a3094a3d3f7",
       "indicatorId": "ind_8694ad26a73c",
       "formId": "acf_77db46909fe4",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_e2d08fc0702f96a4fd145116",
       "sourceFieldIds": [
        "acfld_ef2c0160657c"
       ],
       "label": "酒精度",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "%vol",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "%vol",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；戒烟状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b8ee511efe02",
       "indicatorId": "ind_ef98cb46c5fa",
       "formId": "acf_77db46909fe4",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_b3ff7f4f53b7797748ef2ddb",
       "sourceFieldIds": [
        "acfld_ef2c0160657c"
       ],
       "label": "每次饮酒量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "mL/次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "mL/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；戒烟状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ed5a6bca489a",
       "indicatorId": "ind_e9acf9d5252f",
       "formId": "acf_77db46909fe4",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_927aaaa3f1049d1cae3b9101",
       "sourceFieldIds": [
        "acfld_ef2c0160657c"
       ],
       "label": "饮酒频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/周",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；戒烟状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_63910a8bc9ec",
       "indicatorId": "ind_ef50c21a079b",
       "formId": "acf_77db46909fe4",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_01b81ff9705499535fdabd95",
       "sourceFieldIds": [
        "acfld_392814d30422"
       ],
       "label": "电子烟使用情况",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "未使用",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "未使用",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；戒烟状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_278f33b298cd",
       "indicatorId": "ind_db226dbef494",
       "formId": "acf_77db46909fe4",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_3f74143decd92f393fe5a184",
       "sourceFieldIds": [
        "acfld_66261bf6dd2e"
       ],
       "label": "二手烟暴露",
       "type": "text",
       "definitionUnit": "天/周",
       "unit": "天/周",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；戒烟状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2f80c8f8015c",
       "indicatorId": "ind_e64f81128d21",
       "formId": "acf_77db46909fe4",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_1b75e439887bb19f3a493636",
       "sourceFieldIds": [
        "acfld_4844451f08db"
       ],
       "label": "戒烟持续时间",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "7年",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7年",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；戒烟状态变化时更新。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_2a7f3f4d1be8",
     "title": "饮食营养与食品安全记录表",
     "direction": "体重管理",
     "formId": "acf_2a7f3f4d1be8",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
     "previewCount": 4,
     "fields": [
      {
       "fieldRefId": "iref_59d0dc8fd95d",
       "indicatorId": "ind_3ae59684d803",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_39045484fb4dba5131c416e2",
       "sourceFieldIds": [
        "acfld_9d4b91ee9b88"
       ],
       "label": "蔬菜摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "400",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "400",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0943308c2f87",
       "indicatorId": "ind_79dc68ad64a6",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_a281d376602f636437052aa4",
       "sourceFieldIds": [
        "acfld_9d4b91ee9b88"
       ],
       "label": "水果摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "150",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "150",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_49a6ec9ae63f",
       "indicatorId": "ind_1b29c014d51f",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_758ecfd1d7181d23833eec9c",
       "sourceFieldIds": [
        "acfld_33a63d000e25"
       ],
       "label": "食盐摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b08707f4f7ea",
       "indicatorId": "ind_4e866426cba5",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_6fae6c0be2d1445bf1cedd6f",
       "sourceFieldIds": [
        "acfld_33a63d000e25"
       ],
       "label": "烹调油摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "25",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "25",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_8545756f08a4",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_882fc2eddfd9d911a4385cdb",
       "sourceFieldIds": [
        "acfld_07dcbe157ae7"
       ],
       "label": "本人不适",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "无",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7ecc091585ac",
       "indicatorId": "ind_a4e6253ce5c0",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d525fe80606eed2e18703964",
       "sourceFieldIds": [
        "acfld_160ed88a7cb3"
       ],
       "label": "漏餐频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/周",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_351ce18c71b2",
       "indicatorId": "ind_97059317483e",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_9a857c8a219d5c7e099360fc",
       "sourceFieldIds": [
        "acfld_77a52e23fcd6"
       ],
       "label": "蛋摄入量",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "50",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "50",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4d9506246c59",
       "indicatorId": "ind_6a46172e4a1b",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_9a7da09b273416f990bef5dc",
       "sourceFieldIds": [
        "acfld_cab7b5b95ea9"
       ],
       "label": "含糖饮料饮用量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "mL/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "mL/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5bf1ec1d383e",
       "indicatorId": "ind_b6aebc9f88bd",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_535eeefa35a9ab5e4ee493a0",
       "sourceFieldIds": [
        "acfld_07dcbe157ae7"
       ],
       "label": "食品安全情况",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "生熟分开，充分加热",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "生熟分开，充分加热",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_cb70e42ec45d",
       "indicatorId": "ind_8e7ebe793bea",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_8918562a6b648657b8ad80ac",
       "sourceFieldIds": [
        "acfld_9d4b91ee9b88"
       ],
       "label": "深色蔬菜摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "200",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "200",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4ead4bee6c02",
       "indicatorId": "ind_0cd9a8819b57",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_5a73b1a5977765587554020f",
       "sourceFieldIds": [
        "acfld_77a52e23fcd6"
       ],
       "label": "肉摄入量",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "50",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "50",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_73b1677268ad",
       "indicatorId": "ind_f0ce920c3ae7",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_676628620ae5cf6fe7a71b68",
       "sourceFieldIds": [
        "acfld_77a52e23fcd6"
       ],
       "label": "鱼摄入量",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "50",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "50",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_85ecf26a3ac4",
       "indicatorId": "ind_18281a2c4ab3",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_56648d935b43ac24332ca314",
       "sourceFieldIds": [
        "acfld_cab7b5b95ea9"
       ],
       "label": "甜食食用量",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "g/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0bf54cdb2298",
       "indicatorId": "ind_679f5bbb142a",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_96bf729e3bceed321d41990a",
       "sourceFieldIds": [
        "acfld_5c5fb2ded643"
       ],
       "label": "饮食习惯",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "实际计量",
        "估计",
        "生重",
        "熟重",
        "荤素均衡",
        "荤食为主",
        "素食为主",
        "嗜盐",
        "嗜油",
        "嗜糖"
       ],
       "value": "荤素均衡",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "荤素均衡",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1c7dcd616e38",
       "indicatorId": "ind_bafbf3077dde",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_22c85c23acbe3fa405d04c5a",
       "sourceFieldIds": [
        "acfld_518d7f5a7e15"
       ],
       "label": "低脂奶摄入量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "mL/日",
       "options": [],
       "value": "250",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "250",
         "unit": "mL/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f6ed1ac8835f",
       "indicatorId": "ind_85d2f45f9c2f",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_22284566dcda1573ed9804d2",
       "sourceFieldIds": [
        "acfld_830c18bd9151"
       ],
       "label": "薯类摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "75",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "75",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7b5dbab0f444",
       "indicatorId": "ind_27ad94cd219c",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_054cfebb84e9f702abc2882c",
       "sourceFieldIds": [
        "acfld_518d7f5a7e15"
       ],
       "label": "大豆摄入量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "g/日",
       "options": [],
       "value": "25",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "25",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_caa5b9599ce7",
       "indicatorId": "ind_71831a660bad",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_bd87e320e5c1bfd7788c4a3c",
       "sourceFieldIds": [
        "acfld_33a63d000e25"
       ],
       "label": "坚果摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "10",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "10",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_01ddf3e6270c",
       "indicatorId": "ind_945703e9402d",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_b6be41d01304af842374d864",
       "sourceFieldIds": [
        "acfld_cab7b5b95ea9"
       ],
       "label": "零食食用频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/周",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5ee488947972",
       "indicatorId": "ind_bed4ae099a77",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_bb9b198cb2582239fdee79e0",
       "sourceFieldIds": [
        "acfld_160ed88a7cb3"
       ],
       "label": "吃早餐天数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_52fa7f1e0c93",
       "indicatorId": "ind_ec1b9b530c49",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_9d5a81e660966fe5be3bece1",
       "sourceFieldIds": [
        "acfld_160ed88a7cb3"
       ],
       "label": "夜宵频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/周",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fb7863aec623",
       "indicatorId": "ind_fc887639d8b0",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_71bd5b64adec32c649e95e86",
       "sourceFieldIds": [
        "acfld_160ed88a7cb3"
       ],
       "label": "每次进餐时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/次",
       "options": [],
       "value": "25",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "25",
         "unit": "分钟/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4b9d078e7e18",
       "indicatorId": "ind_4bfe0c8eceb2",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_370c2407a6212105bb6adb8b",
       "sourceFieldIds": [
        "acfld_e8f6032851bb"
       ],
       "label": "饥饱感",
       "type": "select",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [
        "适量",
        "常过饱",
        "常饥饿",
        "无",
        "有"
       ],
       "value": "适量",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "适量",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9daded6630ea",
       "indicatorId": "ind_2d8380c40abb",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_6b12e74e1a8e5001700464c0",
       "sourceFieldIds": [
        "acfld_e8f6032851bb"
       ],
       "label": "失控进食频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e230cec4a19a",
       "indicatorId": "ind_89e4842bb8c2",
       "formId": "acf_2a7f3f4d1be8",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_67bb54234e99f4fcd3efb5f9",
       "sourceFieldIds": [
        "acfld_e8f6032851bb"
       ],
       "label": "极端节食情况",
       "type": "text",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "无",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日通常量；已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_4702812e46e0",
     "title": "睡眠与作息记录表",
     "direction": "体重管理",
     "formId": "acf_4702812e46e0",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 建档及每次随访回顾近7日。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_e1d950ca9a29",
       "indicatorId": "ind_c044e3f6fc7f",
       "formId": "acf_4702812e46e0",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_7c02acb92fbd658c4dfd9c20",
       "sourceFieldIds": [
        "acfld_c4fcbda331e8"
       ],
       "label": "就寝时刻",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "22:30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "22:30",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_01439ca9d793",
       "indicatorId": "ind_59182228096c",
       "formId": "acf_4702812e46e0",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d6155d1d2bfd16ef39721ee7",
       "sourceFieldIds": [
        "acfld_c4fcbda331e8"
       ],
       "label": "起床时刻",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "06:30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "06:30",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ebcc81b66f66",
       "indicatorId": "ind_a68bb6e79f3d",
       "formId": "acf_4702812e46e0",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_1e9ff3e497c1867506151099",
       "sourceFieldIds": [
        "acfld_6b24b5653aff"
       ],
       "label": "夜间睡眠时长",
       "type": "number",
       "definitionUnit": "小时/晚",
       "unit": "小时/晚",
       "options": [],
       "value": "6.8",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "6.8",
         "unit": "小时/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7ca77021a9aa",
       "indicatorId": "ind_ed684282a259",
       "formId": "acf_4702812e46e0",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_04fde2d2d3c287713d47dba7",
       "sourceFieldIds": [
        "acfld_c5ac4173402b"
       ],
       "label": "夜间醒来次数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/晚",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4d41b3318438",
       "indicatorId": "ind_d827a6f87dcd",
       "formId": "acf_4702812e46e0",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_a1658e60242e78f9885fae42",
       "sourceFieldIds": [
        "acfld_c5ac4173402b"
       ],
       "label": "日间困倦",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_548989a0fc1a",
     "title": "吸烟与饮酒记录表",
     "direction": "体重管理",
     "formId": "acf_548989a0fc1a",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_7dc88f431e86",
       "indicatorId": "ind_ff94095249ee",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_dcd72e8a6fb64c4327ad3c71",
       "sourceFieldIds": [
        "acfld_3ee1db1dbcb2"
       ],
       "label": "吸烟状态",
       "type": "select",
       "definitionUnit": "支/日",
       "unit": "支/日",
       "options": [
        "从不",
        "已戒",
        "吸烟",
        "无",
        "有"
       ],
       "value": "已戒",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已戒",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "已戒",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3053f1ed2321",
       "indicatorId": "ind_ad8d94f5a1e2",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_0ba737919270246f4370178f",
       "sourceFieldIds": [
        "acfld_3ee1db1dbcb2"
       ],
       "label": "日吸烟量",
       "type": "number",
       "definitionUnit": "支/日",
       "unit": "支/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "0",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9af793fde1ff",
       "indicatorId": "ind_6076fc7f5902",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d8db5f0591d6007aa9c35052",
       "sourceFieldIds": [
        "acfld_a7ca52e25892"
       ],
       "label": "开始吸烟年龄",
       "type": "number",
       "definitionUnit": "岁",
       "unit": "岁",
       "options": [],
       "value": "30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "30",
         "unit": "岁",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a47617881cd2",
       "indicatorId": "ind_5dd69a715596",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_186f3130d863bf93e72d7e3d",
       "sourceFieldIds": [
        "acfld_a7ca52e25892"
       ],
       "label": "戒烟年龄",
       "type": "number",
       "definitionUnit": "岁",
       "unit": "岁",
       "options": [],
       "value": "60",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "60",
         "unit": "岁",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a6ac06bf9917",
       "indicatorId": "ind_53394bf4c037",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_351fb5bfa911fbf27b6cead0",
       "sourceFieldIds": [
        "acfld_29307b51d832"
       ],
       "label": "饮酒状态",
       "type": "select",
       "definitionUnit": "岁",
       "unit": "岁",
       "options": [
        "从不",
        "偶尔",
        "经常",
        "每天",
        "未戒",
        "已戒"
       ],
       "value": "已戒",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已戒",
         "unit": "岁",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b86d3f215e85",
       "indicatorId": "ind_b1bc4cb2b32e",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_f4a3ed68d88e8209f5f6a646",
       "sourceFieldIds": [
        "acfld_ed47046e70b0"
       ],
       "label": "饮用酒种类",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "原记录",
       "options": [],
       "value": "本期不饮酒",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "本期不饮酒",
         "unit": "原记录",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e7cb99aa92c8",
       "indicatorId": "ind_8694ad26a73c",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_1d377f77b6a4acec216f0fc4",
       "sourceFieldIds": [
        "acfld_ed47046e70b0"
       ],
       "label": "酒精度",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "%vol",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "%vol",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_95ee96ccaad2",
       "indicatorId": "ind_ef98cb46c5fa",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_a7e0bf03f95523635fc42d97",
       "sourceFieldIds": [
        "acfld_ed47046e70b0"
       ],
       "label": "每次饮酒量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "mL/次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "mL/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5b65fda8d8a4",
       "indicatorId": "ind_e9acf9d5252f",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_8947247d70779d2d8e463f4e",
       "sourceFieldIds": [
        "acfld_ed47046e70b0"
       ],
       "label": "饮酒频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/周",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_537234bebc66",
       "indicatorId": "ind_63afee3f2f67",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_6aa2a24d9b5825858244e01d",
       "sourceFieldIds": [
        "acfld_29307b51d832"
       ],
       "label": "开始饮酒年龄",
       "type": "number",
       "definitionUnit": "岁",
       "unit": "岁",
       "options": [],
       "value": "35",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "35",
         "unit": "岁",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6bbfebb213cb",
       "indicatorId": "ind_c263faab4d46",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_bc73aa5bff2abc2ec22da0a5",
       "sourceFieldIds": [
        "acfld_29307b51d832"
       ],
       "label": "戒酒年龄",
       "type": "number",
       "definitionUnit": "岁",
       "unit": "岁",
       "options": [],
       "value": "60",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "60",
         "unit": "岁",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b99de97f0733",
       "indicatorId": "ind_275020c81701",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_e8ae01a8fe1cce3d3b21e747",
       "sourceFieldIds": [
        "acfld_cf05cc500c89"
       ],
       "label": "近一年醉酒情况",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无",
        "有",
        "不详"
       ],
       "value": "无",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e77178e55fc4",
       "indicatorId": "ind_ef50c21a079b",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_89e757156bd59ceb0455b956",
       "sourceFieldIds": [
        "acfld_3ee1db1dbcb2"
       ],
       "label": "电子烟使用情况",
       "type": "text",
       "definitionUnit": "支/日",
       "unit": "支/日",
       "options": [],
       "value": "未使用",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "未使用",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "未使用",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e8fdd3534578",
       "indicatorId": "ind_db226dbef494",
       "formId": "acf_548989a0fc1a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_8ba554fb7a60b5b1e9364f36",
       "sourceFieldIds": [
        "acfld_5c083f9559aa"
       ],
       "label": "二手烟暴露",
       "type": "text",
       "definitionUnit": "天/周",
       "unit": "天/周",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录习惯及年龄；每次随访回顾近7日用量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_de96ed86b9db",
     "title": "每日睡眠日记",
     "direction": "睡眠管理",
     "formId": "acf_de96ed86b9db",
     "templateId": "sleep_standard",
     "frequency": "频次 连续记录7天；每晚情况于次日起床后填写，需要时复制续记。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_4db997e9e4a5",
       "indicatorId": "ind_c044e3f6fc7f",
       "formId": "acf_de96ed86b9db",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_9762a81c436efbd138178e13",
       "sourceFieldIds": [
        "acfld_1efb41aacb7d"
       ],
       "label": "就寝时刻",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "22:30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "22:30",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 连续记录7天；每晚情况于次日起床后填写，需要时复制续记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d1462cb43d6c",
       "indicatorId": "ind_59182228096c",
       "formId": "acf_de96ed86b9db",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_4105b5c1056c3e668300e739",
       "sourceFieldIds": [
        "acfld_1efb41aacb7d"
       ],
       "label": "起床时刻",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "06:30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "06:30",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 连续记录7天；每晚情况于次日起床后填写，需要时复制续记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fa9eff66b90e",
       "indicatorId": "ind_a68bb6e79f3d",
       "formId": "acf_de96ed86b9db",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_22c5a998c49f2f83fd147414",
       "sourceFieldIds": [
        "acfld_e52a7a076b46"
       ],
       "label": "夜间睡眠时长",
       "type": "number",
       "definitionUnit": "小时/晚",
       "unit": "小时/晚",
       "options": [],
       "value": "6.8",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "6.8",
         "unit": "小时/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 连续记录7天；每晚情况于次日起床后填写，需要时复制续记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ddf68f00e5a9",
       "indicatorId": "ind_abfdee91901b",
       "formId": "acf_de96ed86b9db",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_78e15969057c3ade0847b5dd",
       "sourceFieldIds": [
        "acfld_03bce0e02cc6"
       ],
       "label": "入睡耗时",
       "type": "number",
       "definitionUnit": "分钟",
       "unit": "分钟",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 连续记录7天；每晚情况于次日起床后填写，需要时复制续记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0d4c15b0a1e2",
       "indicatorId": "ind_ed684282a259",
       "formId": "acf_de96ed86b9db",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_0e7774655ffe37cf83a543ee",
       "sourceFieldIds": [
        "acfld_5aee39c924b3"
       ],
       "label": "夜间醒来次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 连续记录7天；每晚情况于次日起床后填写，需要时复制续记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_544d5e76b955",
       "indicatorId": "ind_d827a6f87dcd",
       "formId": "acf_de96ed86b9db",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_434160e5a602b956db46fa5c",
       "sourceFieldIds": [
        "acfld_381a3ecb2616"
       ],
       "label": "日间困倦",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 连续记录7天；每晚情况于次日起床后填写，需要时复制续记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5de040ef914e",
       "indicatorId": "ind_37628131134e",
       "formId": "acf_de96ed86b9db",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_079a494d9d10f1ddd0eb284e",
       "sourceFieldIds": [
        "acfld_de414cd22017"
       ],
       "label": "午睡时长",
       "type": "number",
       "definitionUnit": "分钟",
       "unit": "分钟",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 连续记录7天；每晚情况于次日起床后填写，需要时复制续记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_90451197e98f",
       "indicatorId": "ind_4af64c24b1bf",
       "formId": "acf_de96ed86b9db",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_566af8b1aa69b17efb09868e",
       "sourceFieldIds": [
        "acfld_560210696502"
       ],
       "label": "再次入睡耗时",
       "type": "number",
       "definitionUnit": "分钟",
       "unit": "分钟",
       "options": [],
       "value": "10",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "10",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 连续记录7天；每晚情况于次日起床后填写，需要时复制续记。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_0a1a65676d37",
     "title": "饮食营养与食品安全记录表",
     "direction": "睡眠管理",
     "formId": "acf_0a1a65676d37",
     "templateId": "sleep_standard",
     "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
     "previewCount": 4,
     "fields": [
      {
       "fieldRefId": "iref_4711217a778a",
       "indicatorId": "ind_3ae59684d803",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_5c5bf388db1da288ae11538c",
       "sourceFieldIds": [
        "acfld_29eed7f37283"
       ],
       "label": "蔬菜摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "400",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "400",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_660c364ce246",
       "indicatorId": "ind_79dc68ad64a6",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_d4e372c2c307903758973cbb",
       "sourceFieldIds": [
        "acfld_29eed7f37283"
       ],
       "label": "水果摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "150",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "150",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_218e501084a2",
       "indicatorId": "ind_1b29c014d51f",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_d58a1b0a91b982cf8dbf55bf",
       "sourceFieldIds": [
        "acfld_6ed3e1ab9105"
       ],
       "label": "食盐摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0b546ac101cd",
       "indicatorId": "ind_4e866426cba5",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_aac401c701d3f55e053d40f2",
       "sourceFieldIds": [
        "acfld_6ed3e1ab9105"
       ],
       "label": "烹调油摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "25",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "25",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_eb40d847dec5",
       "indicatorId": "ind_a4e6253ce5c0",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_71163ec1ac0ed6588afe8bf4",
       "sourceFieldIds": [
        "acfld_9a310cb6ee67"
       ],
       "label": "漏餐频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7c5d6910b413",
       "indicatorId": "ind_3d8d1bb993ad",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_f8ffaaf51113b10a962d7553",
       "sourceFieldIds": [
        "acfld_28123db4e76e"
       ],
       "label": "饮水量",
       "type": "number",
       "definitionUnit": "mL/日",
       "unit": "mL/日",
       "options": [],
       "value": "1500",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1500",
         "unit": "mL/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1eb0d212c9b8",
       "indicatorId": "ind_6a46172e4a1b",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_996cb6b361c7346ee652f558",
       "sourceFieldIds": [
        "acfld_6ed3e1ab9105"
       ],
       "label": "含糖饮料饮用量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "mL/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "mL/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_c7b10dd8af50",
       "indicatorId": "ind_b6aebc9f88bd",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_f830c463177f8105fbd83c4c",
       "sourceFieldIds": [
        "acfld_03ce064d39b7"
       ],
       "label": "食品安全情况",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "生熟分开，充分加热；核对食品保质期",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "生熟分开，充分加热；核对食品保质期",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ba75187e60b5",
       "indicatorId": "ind_8e7ebe793bea",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_5db0915b8e992d078cda23e8",
       "sourceFieldIds": [
        "acfld_29eed7f37283"
       ],
       "label": "深色蔬菜摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "200",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "200",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_96d1652627b0",
       "indicatorId": "ind_09d08b789aa0",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_273dc9ba454d42504f784399",
       "sourceFieldIds": [
        "acfld_47dd93741ce3"
       ],
       "label": "奶摄入量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "mL/日",
       "options": [],
       "value": "250",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "250",
         "unit": "mL/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2e9de72443cd",
       "indicatorId": "ind_9538bf99d33e",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_4fc396d40962cd645c0e8473",
       "sourceFieldIds": [
        "acfld_47dd93741ce3"
       ],
       "label": "豆类摄入量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "g/日",
       "options": [],
       "value": "25",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "25",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ac24a9b704df",
       "indicatorId": "ind_18281a2c4ab3",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_eae183336e2a1483b6b67e27",
       "sourceFieldIds": [
        "acfld_6ed3e1ab9105"
       ],
       "label": "甜食食用量",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "g/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4455171cce8c",
       "indicatorId": "ind_679f5bbb142a",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_d89b8c5dd4e38980fdf31896",
       "sourceFieldIds": [
        "acfld_6920a8c309cb"
       ],
       "label": "饮食习惯",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "荤素均衡",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "荤素均衡",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_cc2978e7cb43",
       "indicatorId": "ind_251992c49958",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_7841623a0c125ee4258926f4",
       "sourceFieldIds": [
        "acfld_9a310cb6ee67"
       ],
       "label": "睡前进食频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f977293a1121",
       "indicatorId": "ind_a8f8a5de2afc",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_61acdef2d34bde67f6806c47",
       "sourceFieldIds": [
        "acfld_47dd93741ce3"
       ],
       "label": "主食摄入量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "g/日",
       "options": [],
       "value": "250",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "250",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_8447befab280",
       "indicatorId": "ind_6b14f1d6e796",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_f81289e0fb17f1f1e58eeab7",
       "sourceFieldIds": [
        "acfld_28123db4e76e"
       ],
       "label": "茶饮用量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "mL/日",
       "options": [],
       "value": "200",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "200",
         "unit": "mL/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_da07e1ae5dff",
       "indicatorId": "ind_6aaf8e73cdec",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_a4b2a3c94aac9efcc33a9435",
       "sourceFieldIds": [
        "acfld_28123db4e76e"
       ],
       "label": "咖啡饮用量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "杯/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "杯/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6be22e2bc5d1",
       "indicatorId": "ind_c964c569fbe2",
       "formId": "acf_0a1a65676d37",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_7a62ffe18dc199b953384690",
       "sourceFieldIds": [
        "acfld_28123db4e76e"
       ],
       "label": "咖啡每杯容量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "mL/杯",
       "options": [],
       "value": "200",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "200",
         "unit": "mL/杯",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日通常量；食物量注明生重或熟重，已有饮食限制沿用原安排。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_940aaabb3dd6",
     "title": "作息与居家环境记录表",
     "direction": "睡眠管理",
     "formId": "acf_940aaabb3dd6",
     "templateId": "sleep_standard",
     "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_bd651d0bf29f",
       "indicatorId": "ind_c044e3f6fc7f",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_9e9ad815085583c230bf726c",
       "sourceFieldIds": [
        "acfld_98df7401ea5e"
       ],
       "label": "就寝时刻",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "22:30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "lights_off_time",
         "label": "关灯准备入睡时刻",
         "options": [],
         "raw": "与上床时刻分别保留，不互相覆盖。",
         "type": "time",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "22:30",
         "unit": "",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "lights_off_time",
           "label": "关灯准备入睡时刻",
           "options": [],
           "raw": "与上床时刻分别保留，不互相覆盖。",
           "type": "time",
           "unit": "",
           "value": "22:45",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "lights_off_time",
         "label": "关灯准备入睡时刻",
         "options": [],
         "raw": "与上床时刻分别保留，不互相覆盖。",
         "type": "time",
         "unit": "",
         "value": "22:45",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_df1faaf942b7",
       "indicatorId": "ind_59182228096c",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_ea3eb77e10069d09035fa4a2",
       "sourceFieldIds": [
        "acfld_98df7401ea5e"
       ],
       "label": "起床时刻",
       "type": "time",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "06:30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "06:30",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6df463508b2c",
       "indicatorId": "ind_a68bb6e79f3d",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_401cc94815078570164e77fd",
       "sourceFieldIds": [
        "acfld_5f0120be981a"
       ],
       "label": "夜间睡眠时长",
       "type": "number",
       "definitionUnit": "小时/晚",
       "unit": "小时/晚",
       "options": [],
       "value": "6.8",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "6.8",
         "unit": "小时/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ee645bad0e50",
       "indicatorId": "ind_abfdee91901b",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_37f56acc7ec34f8f445d54f1",
       "sourceFieldIds": [
        "acfld_c282845a8185"
       ],
       "label": "入睡耗时",
       "type": "number",
       "definitionUnit": "分钟",
       "unit": "分钟",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_49c41c8d2e1a",
       "indicatorId": "ind_ed684282a259",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_2edc43ad69212df1b829ec01",
       "sourceFieldIds": [
        "acfld_c282845a8185"
       ],
       "label": "夜间醒来次数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/晚",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_362ddf140680",
       "indicatorId": "ind_37628131134e",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_897d1697b54376689521d521",
       "sourceFieldIds": [
        "acfld_5f0120be981a"
       ],
       "label": "午睡时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/日",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_74d5856191fa",
       "indicatorId": "ind_4af64c24b1bf",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_adb38a19db2959f41b87b57c",
       "sourceFieldIds": [
        "acfld_c282845a8185"
       ],
       "label": "再次入睡耗时",
       "type": "number",
       "definitionUnit": "分钟",
       "unit": "分钟",
       "options": [],
       "value": "10",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "10",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_8de25c4e53e8",
       "indicatorId": "ind_bde25c323bf5",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_2dfc57f9224f15c293c727b4",
       "sourceFieldIds": [
        "acfld_5f0120be981a"
       ],
       "label": "醒后恢复感",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "原记录",
       "options": [],
       "value": "醒后基本有精神",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "醒后基本有精神",
         "unit": "原记录",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_784b89c2b043",
       "indicatorId": "ind_440afb15cf06",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_02d9d78826f9dc0f82bbfca8",
       "sourceFieldIds": [
        "acfld_90e39db68640"
       ],
       "label": "睡前屏幕使用时长",
       "type": "number",
       "definitionUnit": "分钟",
       "unit": "分钟",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_24fb2fca336f",
       "indicatorId": "ind_d483f4c694b7",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_0c7d609a46dd70da840b046f",
       "sourceFieldIds": [
        "acfld_8a83a3ba06b4"
       ],
       "label": "睡眠环境",
       "type": "text",
       "definitionUnit": "次/日",
       "unit": "次/日",
       "options": [],
       "value": "安静、遮光，夜间保持通风",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "安静、遮光，夜间保持通风",
         "unit": "次/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_8d628ce0c7d4",
       "indicatorId": "ind_206b38ae2793",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_b385ddee9b69891b393fc4f7",
       "sourceFieldIds": [
        "acfld_8a83a3ba06b4"
       ],
       "label": "居室通风频次",
       "type": "number",
       "definitionUnit": "次/日",
       "unit": "次/日",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_c7cceb758e4d",
       "indicatorId": "ind_4d34a1938119",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_ba736eafdeb61645e07846d0",
       "sourceFieldIds": [
        "acfld_91509e3c9862"
       ],
       "label": "室温",
       "type": "number",
       "definitionUnit": "℃",
       "unit": "℃",
       "options": [],
       "value": "24",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "24",
         "unit": "℃",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_955e0cb69d4c",
       "indicatorId": "ind_9b331be8923c",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_e5c4877ba117f2f8149786e2",
       "sourceFieldIds": [
        "acfld_91509e3c9862"
       ],
       "label": "相对湿度",
       "type": "number",
       "definitionUnit": "%",
       "unit": "%",
       "options": [],
       "value": "55",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "55",
         "unit": "%",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fbeaf385e67a",
       "indicatorId": "ind_65968f42033e",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_bee62857822c0af5ab302c22",
       "sourceFieldIds": [
        "acfld_06b1220be13f"
       ],
       "label": "衣着适宜情况",
       "type": "text",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "随温度增减衣物，活动后及时更换汗湿衣物",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "随温度增减衣物，活动后及时更换汗湿衣物",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f95ce4b44210",
       "indicatorId": "ind_8562594a988c",
       "formId": "acf_940aaabb3dd6",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_b6025cd778e4d9208a6f7377",
       "sourceFieldIds": [
        "acfld_06b1220be13f"
       ],
       "label": "卧具清洁干燥情况",
       "type": "text",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "每周更换床品，保持干燥",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "每周更换床品，保持干燥",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访回顾近7日；实际环境测量注明日期，未测留空。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_9e6292b04928",
     "title": "吸烟与饮酒记录表",
     "direction": "睡眠管理",
     "formId": "acf_9e6292b04928",
     "templateId": "sleep_standard",
     "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_ea40015a1946",
       "indicatorId": "ind_ff94095249ee",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_f7641a31d54ede82b14ec5ab",
       "sourceFieldIds": [
        "acfld_b979406b2c1d"
       ],
       "label": "吸烟状态",
       "type": "select",
       "definitionUnit": "原记录单位",
       "unit": "支/日",
       "options": [
        "从不",
        "已戒",
        "吸烟",
        "无",
        "有"
       ],
       "value": "已戒",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已戒",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_37a1d52c1fb7",
       "indicatorId": "ind_ad8d94f5a1e2",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_b2ed550956ac6d5b1094d28e",
       "sourceFieldIds": [
        "acfld_b979406b2c1d"
       ],
       "label": "日吸烟量",
       "type": "number",
       "definitionUnit": "支/日",
       "unit": "支/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_27c174a5c657",
       "indicatorId": "ind_6076fc7f5902",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_3ffcf38c50f9dae093097216",
       "sourceFieldIds": [
        "acfld_b39aa07294ad"
       ],
       "label": "开始吸烟年龄",
       "type": "number",
       "definitionUnit": "岁",
       "unit": "岁",
       "options": [],
       "value": "30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "30",
         "unit": "岁",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_456e0385c3e2",
       "indicatorId": "ind_5dd69a715596",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_9813fa07edc32f9a860071f5",
       "sourceFieldIds": [
        "acfld_b39aa07294ad"
       ],
       "label": "戒烟年龄",
       "type": "number",
       "definitionUnit": "岁",
       "unit": "岁",
       "options": [],
       "value": "60",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "60",
         "unit": "岁",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d44f414d4fe2",
       "indicatorId": "ind_53394bf4c037",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_e70d1604231250884bd6cfd6",
       "sourceFieldIds": [
        "acfld_f2113780f125"
       ],
       "label": "饮酒状态",
       "type": "text",
       "definitionUnit": "岁",
       "unit": "岁",
       "options": [],
       "value": "已戒",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已戒",
         "unit": "岁",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e7e1c176fe4e",
       "indicatorId": "ind_b1bc4cb2b32e",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_ee91808da2410646c5f4b668",
       "sourceFieldIds": [
        "acfld_0d2d08715376"
       ],
       "label": "饮用酒种类",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "原记录",
       "options": [],
       "value": "本期不饮酒",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "本期不饮酒",
         "unit": "原记录",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_c03bc75ea150",
       "indicatorId": "ind_8694ad26a73c",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_883b1ca334574cc83561e24b",
       "sourceFieldIds": [
        "acfld_0d2d08715376"
       ],
       "label": "酒精度",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "%vol",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "%vol",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1b6368c2b44a",
       "indicatorId": "ind_ef98cb46c5fa",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_fbcc128d647a30e7a8efc1fd",
       "sourceFieldIds": [
        "acfld_0d2d08715376"
       ],
       "label": "每次饮酒量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "mL/次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "mL/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_961382fd4913",
       "indicatorId": "ind_e9acf9d5252f",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_87310bc1dad36263c9db9698",
       "sourceFieldIds": [
        "acfld_0d2d08715376"
       ],
       "label": "饮酒频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/周",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ac2bccca37dd",
       "indicatorId": "ind_63afee3f2f67",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_8da11bdcb09266e45f54f168",
       "sourceFieldIds": [
        "acfld_f2113780f125"
       ],
       "label": "开始饮酒年龄",
       "type": "number",
       "definitionUnit": "岁",
       "unit": "岁",
       "options": [],
       "value": "35",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "35",
         "unit": "岁",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2437088e5077",
       "indicatorId": "ind_c263faab4d46",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_b6849b1202a79046173632d5",
       "sourceFieldIds": [
        "acfld_f2113780f125"
       ],
       "label": "戒酒年龄",
       "type": "number",
       "definitionUnit": "岁",
       "unit": "岁",
       "options": [],
       "value": "60",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "60",
         "unit": "岁",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6c424323d7f1",
       "indicatorId": "ind_275020c81701",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_7ca4ead3b92ce4b83fa45cea",
       "sourceFieldIds": [
        "acfld_0d2d08715376"
       ],
       "label": "近一年醉酒情况",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "次/年",
       "options": [],
       "value": "无",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "次/年",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_40d285985631",
       "indicatorId": "ind_ef50c21a079b",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_ff24234bee9dc9d59247b71d",
       "sourceFieldIds": [
        "acfld_b979406b2c1d"
       ],
       "label": "电子烟使用情况",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "原记录",
       "options": [],
       "value": "未使用",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "未使用",
         "unit": "原记录",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a609078b17de",
       "indicatorId": "ind_db226dbef494",
       "formId": "acf_9e6292b04928",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_18ea50791fed8d3a07a27dd9",
       "sourceFieldIds": [
        "acfld_b979406b2c1d"
       ],
       "label": "二手烟暴露",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档记录既往习惯；随访回顾近7日实际量，状态变化时更新。",
       "presentation": {},
       "occurrences": []
      }
     ]
    }
   ]
  },
  {
   "id": "05",
   "number": 5,
   "title": "运动干预",
   "summary": "沿用本人已有适宜活动及抗阻活动安排，记录每周时长、频次和实际感受。",
   "confirmedAt": "2026-10-26",
   "version": 2,
   "groups": [
    {
     "id": "acf_b150cf04600c",
     "title": "一般身体活动记录表",
     "direction": "2型糖尿病",
     "formId": "acf_b150cf04600c",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 每次实际活动记录或汇总近7日；每次随访复核。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_4ba80815d391",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_b150cf04600c",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_71a9f23440433ef9f8e85038",
       "sourceFieldIds": [
        "acfld_6a539e9b0b34"
       ],
       "label": "本人不适",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "无",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次实际活动记录或汇总近7日；每次随访复核。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_da458baed303",
       "indicatorId": "ind_a45b28cc2b01",
       "formId": "acf_b150cf04600c",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_d8358ef353e3ae257b3e2d58",
       "sourceFieldIds": [
        "acfld_2f9242c844a6"
       ],
       "label": "久坐时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "小时/日",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "小时/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次实际活动记录或汇总近7日；每次随访复核。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0fe0475d2284",
       "indicatorId": "ind_8c7b7463b261",
       "formId": "acf_b150cf04600c",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_9eca69bddeb16936fb08bf3e",
       "sourceFieldIds": [
        "acfld_2f9242c844a6"
       ],
       "label": "最长连续久坐时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟",
       "options": [],
       "value": "45",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "45",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次实际活动记录或汇总近7日；每次随访复核。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_06f1aa8b5ed3",
       "indicatorId": "ind_cdfc97a18659",
       "formId": "acf_b150cf04600c",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_1703336af635f7b81117adea",
       "sourceFieldIds": [
        "acfld_259a4c552f02"
       ],
       "label": "一般活动周总时长",
       "type": "number",
       "definitionUnit": "分钟/周",
       "unit": "分钟/周",
       "options": [],
       "value": "120",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "120",
         "unit": "分钟/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次实际活动记录或汇总近7日；每次随访复核。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b34de225c3cf",
       "indicatorId": "ind_850576bc20f1",
       "formId": "acf_b150cf04600c",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_8669cc3dac49e55a28e17686",
       "sourceFieldIds": [
        "acfld_3041e25a2a7d"
       ],
       "label": "一般活动项目",
       "type": "multiselect",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "步行",
        "骑行",
        "其他"
       ],
       "value": [
        "步行"
       ],
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "步行"
         ],
         "unit": "",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 每次实际活动记录或汇总近7日；每次随访复核。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_daa32bd051dd",
       "indicatorId": "ind_904c634bd1d6",
       "formId": "acf_b150cf04600c",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_69ab197d7d98b561218d4795",
       "sourceFieldIds": [
        "acfld_0f6421aa24f6"
       ],
       "label": "一般活动频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次实际活动记录或汇总近7日；每次随访复核。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5a36aebdf279",
       "indicatorId": "ind_069589661bfb",
       "formId": "acf_b150cf04600c",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_dc09ac4a725416e198094429",
       "sourceFieldIds": [
        "acfld_259a4c552f02"
       ],
       "label": "一般活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/次",
       "options": [],
       "value": "30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "30",
         "unit": "分钟/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次实际活动记录或汇总近7日；每次随访复核。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_97e4ad066861",
       "indicatorId": "ind_077737864e45",
       "formId": "acf_b150cf04600c",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_aad094b28849815a3db0b868",
       "sourceFieldIds": [
        "acfld_361506fb8aa1"
       ],
       "label": "活动费力感受",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "可正常交谈",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "可正常交谈",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次实际活动记录或汇总近7日；每次随访复核。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_e423d1689d4b",
     "title": "已有抗阻活动记录表",
     "direction": "2型糖尿病",
     "formId": "acf_e423d1689d4b",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 有已有适宜抗阻安排时填写；每次实际活动后记录，随访汇总。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_c301f2f4f5d2",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_e423d1689d4b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_ca41580a2a3af10a5d55351e",
       "sourceFieldIds": [
        "acfld_8dbb77843d3d"
       ],
       "label": "本人不适",
       "type": "multiselect",
       "definitionUnit": "次",
       "unit": "次",
       "options": [
        "无不适",
        "有不适"
       ],
       "value": [
        "无不适"
       ],
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "无不适"
         ],
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": [
          "无不适"
         ],
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 有已有适宜抗阻安排时填写；每次实际活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d0378973aaaf",
       "indicatorId": "ind_bfcc986ba21d",
       "formId": "acf_e423d1689d4b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_08898340ed8708b35f766e0c",
       "sourceFieldIds": [
        "acfld_d3f29547c4eb"
       ],
       "label": "抗阻活动项目",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "已有弹力带练习",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已有弹力带练习",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 有已有适宜抗阻安排时填写；每次实际活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_8a2e607ee04b",
       "indicatorId": "ind_5eee8bb0a514",
       "formId": "acf_e423d1689d4b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_4c33166766de588603aef0e5",
       "sourceFieldIds": [
        "acfld_d3f29547c4eb"
       ],
       "label": "抗阻活动器械",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "弹力带",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "弹力带",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 有已有适宜抗阻安排时填写；每次实际活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d00620fb1a48",
       "indicatorId": "ind_92dcf1b5cbdd",
       "formId": "acf_e423d1689d4b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_e8a6886f42155ae6bcdf89cd",
       "sourceFieldIds": [
        "acfld_17b1811dd7dc",
        "acfld_8dbb77843d3d"
       ],
       "label": "抗阻活动频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 有已有适宜抗阻安排时填写；每次实际活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_87b8d5451a79",
       "indicatorId": "ind_6ef722feaa4e",
       "formId": "acf_e423d1689d4b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_d9afcc3d085f0be20f9b22c8",
       "sourceFieldIds": [
        "acfld_17b1811dd7dc"
       ],
       "label": "抗阻活动每次组数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "组/次",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "组/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 有已有适宜抗阻安排时填写；每次实际活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5597335c6207",
       "indicatorId": "ind_5568acf35769",
       "formId": "acf_e423d1689d4b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_474c1a1e1dd6c06f2fad7850",
       "sourceFieldIds": [
        "acfld_17b1811dd7dc"
       ],
       "label": "抗阻活动每组重复次数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/组",
       "options": [],
       "value": "10",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "10",
         "unit": "次/组",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 有已有适宜抗阻安排时填写；每次实际活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_82161df1c347",
       "indicatorId": "ind_3bcfb7796158",
       "formId": "acf_e423d1689d4b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_4085f9d086f13d4c84a4c7e5",
       "sourceFieldIds": [
        "acfld_4f75f1db1582"
       ],
       "label": "抗阻活动实际负荷",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "本人已有轻阻力弹力带",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "本人已有轻阻力弹力带",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 有已有适宜抗阻安排时填写；每次实际活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_963f28d15988",
       "indicatorId": "ind_8b0abc4f13a8",
       "formId": "acf_e423d1689d4b",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_d1b2cb77ef9a4ea53f5af924",
       "sourceFieldIds": [
        "acfld_17b1811dd7dc"
       ],
       "label": "抗阻活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/次",
       "options": [],
       "value": "15",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "15",
         "unit": "分钟/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 有已有适宜抗阻安排时填写；每次实际活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_504c602204dd",
     "title": "一般身体活动记录表",
     "direction": "体重管理",
     "formId": "acf_504c602204dd",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_a3b6f618ce2a",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_b5e19f344beb61d6b414ec85",
       "sourceFieldIds": [
        "acfld_c11f607bb5c0"
       ],
       "label": "本人不适",
       "type": "multiselect",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无",
        "有"
       ],
       "value": [
        "无"
       ],
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "impact",
         "label": "对生活或活动的影响",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "无"
         ],
         "unit": "",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "impact",
           "label": "对生活或活动的影响",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "本期无影响",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "impact",
         "label": "对生活或活动的影响",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "本期无影响",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_85f58ddd6ca3",
       "indicatorId": "ind_618c23c0775e",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_41f4dc7f098cdbf8be119d04",
       "sourceFieldIds": [
        "acfld_ca3b1b100c8f"
       ],
       "label": "主动锻炼习惯",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "每天",
        "每周一次以上",
        "偶尔",
        "不锻炼"
       ],
       "value": "每周一次以上",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "每周一次以上",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_16f10e19e7aa",
       "indicatorId": "ind_a45b28cc2b01",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_9c2059ccc022ef57b3761a63",
       "sourceFieldIds": [
        "acfld_086dca745c70"
       ],
       "label": "久坐时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "小时/日",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "小时/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_48c3718faddb",
       "indicatorId": "ind_8c7b7463b261",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_410c4d829c1c0c7c1a80df35",
       "sourceFieldIds": [
        "acfld_086dca745c70"
       ],
       "label": "最长连续久坐时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟",
       "options": [],
       "value": "45",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "45",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6f6d03443fb7",
       "indicatorId": "ind_cdfc97a18659",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_a75ea3326019dbace78aaf93",
       "sourceFieldIds": [
        "acfld_cbf45825aeda"
       ],
       "label": "一般活动周总时长",
       "type": "number",
       "definitionUnit": "分钟/周",
       "unit": "分钟/周",
       "options": [],
       "value": "120",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "120",
         "unit": "分钟/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_983ccc8d7543",
       "indicatorId": "ind_069589661bfb",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_0f15093646e563620de6f92d",
       "sourceFieldIds": [
        "acfld_cbf45825aeda"
       ],
       "label": "一般活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/次",
       "options": [],
       "value": "30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "30",
         "unit": "分钟/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d930bfd2eb16",
       "indicatorId": "ind_077737864e45",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_2bbbb5ee051ce0fd271a0d3f",
       "sourceFieldIds": [
        "acfld_39b60eed45c2"
       ],
       "label": "活动费力感受",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "可以正常交谈",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "可以正常交谈",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_cf1f69fa4bb6",
       "indicatorId": "ind_86f1e7c70e09",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_5bc7bc548c1aa4868b0fc8b8",
       "sourceFieldIds": [
        "acfld_ca3b1b100c8f"
       ],
       "label": "主动锻炼持续年数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "3",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_98a9496b3f14",
       "indicatorId": "ind_9e2ec05ae89c",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_dff3d3219f03fb3d452b763e",
       "sourceFieldIds": [
        "acfld_cbf45825aeda"
       ],
       "label": "主动锻炼项目",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "原记录",
       "options": [],
       "value": "散步",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "散步",
         "unit": "原记录",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_efdfbd7b8db8",
       "indicatorId": "ind_1caf57865d0b",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_c6484111f051b4d7e919eac6",
       "sourceFieldIds": [
        "acfld_cbf45825aeda"
       ],
       "label": "主动锻炼天数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d571a17fbb10",
       "indicatorId": "ind_ec99de4813aa",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_a26abd37156e76758c7f976d",
       "sourceFieldIds": [
        "acfld_cbf45825aeda"
       ],
       "label": "每日主动锻炼次数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/日",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d6fc5de309e6",
       "indicatorId": "ind_da708cbd6961",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_7519a251fb4dd3b5bc33ddf5",
       "sourceFieldIds": [
        "acfld_3028dbeda3cd"
       ],
       "label": "工作及日常活动项目",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "原记录",
       "options": [],
       "value": "买菜、整理房间",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "买菜、整理房间",
         "unit": "原记录",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_cf53c2b78ca9",
       "indicatorId": "ind_f27791f305eb",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_affbf4ffa4885f18fdfda0d0",
       "sourceFieldIds": [
        "acfld_3028dbeda3cd"
       ],
       "label": "工作及日常活动天数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_8e88a75ac1d2",
       "indicatorId": "ind_886ee34b27d1",
       "formId": "acf_504c602204dd",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_daee90e823c26a4e0cf3406b",
       "sourceFieldIds": [
        "acfld_3028dbeda3cd"
       ],
       "label": "工作及日常活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/次",
       "options": [],
       "value": "30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "30",
         "unit": "分钟/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动记录或汇总近7日；每次随访回顾已有适宜活动。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_b63df9ddf28a",
     "title": "已有适宜抗阻活动记录表",
     "direction": "体重管理",
     "formId": "acf_b63df9ddf28a",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 已有适宜安排时填写；每次活动后记录，随访汇总。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_29c28528c9e9",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_b63df9ddf28a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_b2f2a0df40fbd27bfcf9659b",
       "sourceFieldIds": [
        "acfld_144707531809"
       ],
       "label": "本人不适",
       "type": "multiselect",
       "definitionUnit": "次",
       "unit": "次",
       "options": [
        "无不适",
        "有不适"
       ],
       "value": [
        "无不适"
       ],
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "无不适"
         ],
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": [
          "无不适"
         ],
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 已有适宜安排时填写；每次活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_eceab2af032c",
       "indicatorId": "ind_bfcc986ba21d",
       "formId": "acf_b63df9ddf28a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_003552a4cc8193ccb9762426",
       "sourceFieldIds": [
        "acfld_31c2c2af320d"
       ],
       "label": "抗阻活动项目",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "已有弹力带练习",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已有弹力带练习",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 已有适宜安排时填写；每次活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9b74adf69a7f",
       "indicatorId": "ind_5eee8bb0a514",
       "formId": "acf_b63df9ddf28a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_9b7f9d21ed4b524863948f20",
       "sourceFieldIds": [
        "acfld_31c2c2af320d"
       ],
       "label": "抗阻活动器械",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "弹力带",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "弹力带",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 已有适宜安排时填写；每次活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_051be25e8ce9",
       "indicatorId": "ind_92dcf1b5cbdd",
       "formId": "acf_b63df9ddf28a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_bd5f5c269b97771858b1e338",
       "sourceFieldIds": [
        "acfld_144707531809",
        "acfld_cdf49e244404"
       ],
       "label": "抗阻活动频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 已有适宜安排时填写；每次活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_56ccbb3d3797",
       "indicatorId": "ind_6ef722feaa4e",
       "formId": "acf_b63df9ddf28a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_059adbdd28cebe13c0f7f8ab",
       "sourceFieldIds": [
        "acfld_cdf49e244404"
       ],
       "label": "抗阻活动每次组数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "组/次",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "组/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 已有适宜安排时填写；每次活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a52c678c3f24",
       "indicatorId": "ind_5568acf35769",
       "formId": "acf_b63df9ddf28a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_855fe0f8f89dc620ed65235e",
       "sourceFieldIds": [
        "acfld_cdf49e244404"
       ],
       "label": "抗阻活动每组重复次数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/组",
       "options": [],
       "value": "10",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "10",
         "unit": "次/组",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 已有适宜安排时填写；每次活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_309f9495b5b4",
       "indicatorId": "ind_3bcfb7796158",
       "formId": "acf_b63df9ddf28a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_6ed647364d83c34d41db0168",
       "sourceFieldIds": [
        "acfld_7e8397883e7c"
       ],
       "label": "抗阻活动实际负荷",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "本人已有轻阻力弹力带",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "本人已有轻阻力弹力带",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 已有适宜安排时填写；每次活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a6181e46fd53",
       "indicatorId": "ind_8b0abc4f13a8",
       "formId": "acf_b63df9ddf28a",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_5b81bbc068a08778252bd631",
       "sourceFieldIds": [
        "acfld_cdf49e244404"
       ],
       "label": "抗阻活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/次",
       "options": [],
       "value": "15",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "15",
         "unit": "分钟/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 已有适宜安排时填写；每次活动后记录，随访汇总。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_640b089c9cbb",
     "title": "身体活动与抗阻活动记录表",
     "direction": "睡眠管理",
     "formId": "acf_640b089c9cbb",
     "templateId": "sleep_standard",
     "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_9d8f4f7e4119",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_5fdbab181897c1211361924f",
       "sourceFieldIds": [
        "acfld_501ae12ab9eb"
       ],
       "label": "本人不适",
       "type": "multiselect",
       "definitionUnit": "次",
       "unit": "次",
       "options": [
        "无不适",
        "有不适"
       ],
       "value": [
        "无不适"
       ],
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "无不适"
         ],
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": [
          "无不适"
         ],
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ec827e7879fe",
       "indicatorId": "ind_618c23c0775e",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_c9c56d0db9dae9e8d0e8c056",
       "sourceFieldIds": [
        "acfld_77f46f9c076e"
       ],
       "label": "主动锻炼习惯",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "每天",
        "每周一次以上",
        "偶尔",
        "不锻炼"
       ],
       "value": "每周一次以上",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "每周一次以上",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e254c32f3647",
       "indicatorId": "ind_a45b28cc2b01",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_e72d1db8f77ef5ffbaac3d3f",
       "sourceFieldIds": [
        "acfld_e24861b545e0"
       ],
       "label": "久坐时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "小时/日",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "小时/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b534e591e4e2",
       "indicatorId": "ind_8c7b7463b261",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_b4539d782fe9a09060a4f8ab",
       "sourceFieldIds": [
        "acfld_e24861b545e0"
       ],
       "label": "最长连续久坐时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟",
       "options": [],
       "value": "45",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "45",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d7c128d9544a",
       "indicatorId": "ind_fb7ffed44c43",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_5ba4f4389a9edfa56542722b",
       "sourceFieldIds": [
        "acfld_e24861b545e0"
       ],
       "label": "日常休息频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/日",
       "options": [],
       "value": "3",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "次/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9caed1bb63ed",
       "indicatorId": "ind_ab6b8c36711f",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_87a3447c1452ed936f9ca56a",
       "sourceFieldIds": [
        "acfld_434f59ad02d0"
       ],
       "label": "户外活动天数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_904b5bc9671c",
       "indicatorId": "ind_cdfc97a18659",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_bf69c1e9d2a1284f9228c3b3",
       "sourceFieldIds": [
        "acfld_53323efd0e02"
       ],
       "label": "一般活动周总时长",
       "type": "number",
       "definitionUnit": "分钟/周",
       "unit": "分钟/周",
       "options": [],
       "value": "120",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "120",
         "unit": "分钟/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_608bfbd6f112",
       "indicatorId": "ind_850576bc20f1",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_2e6049ea165b81f4b7ae9be6",
       "sourceFieldIds": [
        "acfld_53323efd0e02"
       ],
       "label": "一般活动项目",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "原记录",
       "options": [],
       "value": "步行",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "步行",
         "unit": "原记录",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3728a0adacaa",
       "indicatorId": "ind_069589661bfb",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_12c9612f670004684985ced9",
       "sourceFieldIds": [
        "acfld_53323efd0e02"
       ],
       "label": "一般活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/次",
       "options": [],
       "value": "30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "30",
         "unit": "分钟/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1e22d3738a94",
       "indicatorId": "ind_92dcf1b5cbdd",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_d8109a2aa10da1a313242570",
       "sourceFieldIds": [
        "acfld_501ae12ab9eb"
       ],
       "label": "抗阻活动频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f1184e115d66",
       "indicatorId": "ind_86f1e7c70e09",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_8372b9ed057fb34a501df5c5",
       "sourceFieldIds": [
        "acfld_77f46f9c076e"
       ],
       "label": "主动锻炼持续年数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "3",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fe7c4701ec67",
       "indicatorId": "ind_214d2ec5ae57",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_bf1d941725c73718c68651bb",
       "sourceFieldIds": [
        "acfld_434f59ad02d0"
       ],
       "label": "日常活动时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/日",
       "options": [],
       "value": "60",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "60",
         "unit": "分钟/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0a411f7d808a",
       "indicatorId": "ind_2af79caa4af7",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_ab416eb716d59a0fe7c00f3c",
       "sourceFieldIds": [
        "acfld_53323efd0e02"
       ],
       "label": "一般活动天数",
       "type": "number",
       "definitionUnit": "天/周",
       "unit": "天/周",
       "options": [],
       "value": "4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9717ceedfef2",
       "indicatorId": "ind_a25c77bc4587",
       "formId": "acf_640b089c9cbb",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_1ca2cd31cc77f84500bf149c",
       "sourceFieldIds": [
        "acfld_434f59ad02d0"
       ],
       "label": "户外活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/次",
       "options": [],
       "value": "30",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "30",
         "unit": "分钟/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次活动后记录或汇总近7日；按已有适宜安排记录。",
       "presentation": {},
       "occurrences": []
      }
     ]
    }
   ]
  },
  {
   "id": "06",
   "number": 6,
   "title": "心理支持",
   "summary": "每周与家人朋友保持联系，参与熟悉的社会活动；有需要时与真人心理咨询师沟通。",
   "confirmedAt": "2026-10-26",
   "version": 2,
   "groups": [
    {
     "id": "acf_c14038f7a887",
     "title": "心理与社会支持记录表",
     "direction": "2型糖尿病",
     "formId": "acf_c14038f7a887",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 建档及每次随访简要回顾近7日；发生真人咨询时追加。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_2488d6f219f2",
       "indicatorId": "ind_c437cf7887f9",
       "formId": "acf_c14038f7a887",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_bfd81469b37565e3d4cf6e7f",
       "sourceFieldIds": [
        "acfld_352e44c6e76a"
       ],
       "label": "社会活动频次",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访简要回顾近7日；发生真人咨询时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ce3c71cd126c",
       "indicatorId": "ind_09af2566ce59",
       "formId": "acf_c14038f7a887",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_2ae4b3ecbff448f977f80d67",
       "sourceFieldIds": [
        "acfld_98f556610278"
       ],
       "label": "真人心理咨询参与次数",
       "type": "select",
       "definitionUnit": "次",
       "unit": "次",
       "options": [
        "无需要",
        "需要",
        "已预约",
        "已参与"
       ],
       "value": "已参与",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已参与",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访简要回顾近7日；发生真人咨询时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_12db90dbcb15",
       "indicatorId": "ind_af541e0331b4",
       "formId": "acf_c14038f7a887",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_4bb70c98161900072016f729",
       "sourceFieldIds": [
        "acfld_b39027d9933d"
       ],
       "label": "放松或兴趣活动频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/周",
       "options": [],
       "value": "3",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访简要回顾近7日；发生真人咨询时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_cf576ecb9d7d",
       "indicatorId": "ind_37f6ee170018",
       "formId": "acf_c14038f7a887",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_feb89b4536a035b664c20294",
       "sourceFieldIds": [
        "acfld_b39027d9933d"
       ],
       "label": "放松或兴趣活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/次",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访简要回顾近7日；发生真人咨询时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_8eeb1bae644d",
       "indicatorId": "ind_0d7b284ab723",
       "formId": "acf_c14038f7a887",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_084f3dda516b24f33c29ef82",
       "sourceFieldIds": [
        "acfld_986ddce58090"
       ],
       "label": "本人心理感受",
       "type": "select",
       "definitionUnit": "天/周",
       "unit": "天/周",
       "options": [
        "良好",
        "一般",
        "较困扰"
       ],
       "value": "一般",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "一般",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访简要回顾近7日；发生真人咨询时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_072c30d733df",
       "indicatorId": "ind_540394b31b68",
       "formId": "acf_c14038f7a887",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_fbeb72e6db28913bba651663",
       "sourceFieldIds": [
        "acfld_7fac5b9654f6"
       ],
       "label": "主要心理困扰",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "担心不能坚持记录",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "担心不能坚持记录",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访简要回顾近7日；发生真人咨询时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ae384c22e35a",
       "indicatorId": "ind_7a41da4659cb",
       "formId": "acf_c14038f7a887",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_eb7b7e0c583182f59515b234",
       "sourceFieldIds": [
        "acfld_683b9aad119c"
       ],
       "label": "家人朋友支持频次",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "3",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访简要回顾近7日；发生真人咨询时追加。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_6049cdaff9cf",
     "title": "心理与家人社会支持记录表",
     "direction": "体重管理",
     "formId": "acf_6049cdaff9cf",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 建档及每次随访回顾近7日；真人咨询发生时追加。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_386cd981659b",
       "indicatorId": "ind_c437cf7887f9",
       "formId": "acf_6049cdaff9cf",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_e6cb297fc11ded4349c9fcf5",
       "sourceFieldIds": [
        "acfld_fd8897b1391e"
       ],
       "label": "社会活动频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；真人咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_dacfff188a1c",
       "indicatorId": "ind_09af2566ce59",
       "formId": "acf_6049cdaff9cf",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_b36e88e26a530b836957aad1",
       "sourceFieldIds": [
        "acfld_47e541665a6a"
       ],
       "label": "真人心理咨询参与次数",
       "type": "select",
       "definitionUnit": "次",
       "unit": "次",
       "options": [
        "无需要",
        "需要",
        "已预约",
        "已参与"
       ],
       "value": "已参与",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已参与",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；真人咨询发生时追加。",
       "presentation": {},
       "occurrences": [],
       "originalValue": "1",
       "originalUnit": "次"
      },
      {
       "fieldRefId": "iref_05303b7cb453",
       "indicatorId": "ind_af541e0331b4",
       "formId": "acf_6049cdaff9cf",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_8927df6943462ae89a748467",
       "sourceFieldIds": [
        "acfld_f481757dc7c8"
       ],
       "label": "放松或兴趣活动频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/周",
       "options": [],
       "value": "3",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；真人咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d692f19d5e16",
       "indicatorId": "ind_37f6ee170018",
       "formId": "acf_6049cdaff9cf",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_80345383ba23b372bd44958f",
       "sourceFieldIds": [
        "acfld_f481757dc7c8"
       ],
       "label": "放松或兴趣活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/次",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；真人咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_63c9133500dd",
       "indicatorId": "ind_0d7b284ab723",
       "formId": "acf_6049cdaff9cf",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_7e9111af66cfaf57063b5a59",
       "sourceFieldIds": [
        "acfld_d9b79bdd66ed"
       ],
       "label": "本人心理感受",
       "type": "text",
       "definitionUnit": "天/周",
       "unit": "天/周",
       "options": [],
       "value": "一般",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "一般",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；真人咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_25969836dc3e",
       "indicatorId": "ind_540394b31b68",
       "formId": "acf_6049cdaff9cf",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_42474835eb95316718876321",
       "sourceFieldIds": [
        "acfld_84d605f27c03"
       ],
       "label": "主要心理困扰",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "偶尔担心难以坚持记录",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "偶尔担心难以坚持记录",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；真人咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fbfbece7e827",
       "indicatorId": "ind_7a41da4659cb",
       "formId": "acf_6049cdaff9cf",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_dffc8c6f1c2f4a5577738481",
       "sourceFieldIds": [
        "acfld_fd8897b1391e"
       ],
       "label": "家人朋友支持频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "3",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及每次随访回顾近7日；真人咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_53cafe55a56a",
     "title": "情绪与家人社会支持记录表",
     "direction": "睡眠管理",
     "formId": "acf_53cafe55a56a",
     "templateId": "sleep_standard",
     "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_2a243865d85b",
       "indicatorId": "ind_f0bc632fddd5",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_2e0dc71a485f46303dcc5be0",
       "sourceFieldIds": [
        "acfld_31de369aaea0"
       ],
       "label": "情绪低落",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_27ae5fe8d33b",
       "indicatorId": "ind_d71aaf8187db",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_f91c464d2c4a24ea4c77b817",
       "sourceFieldIds": [
        "acfld_87ed7f08a1dd"
       ],
       "label": "紧张担忧",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d648ae91c6c4",
       "indicatorId": "ind_5ad7973ee7bf",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_fe31e3fed2a8070c6dafaead",
       "sourceFieldIds": [
        "acfld_e71ffeedb3d5"
       ],
       "label": "家人朋友交流频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "3",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_80969f514e1b",
       "indicatorId": "ind_c437cf7887f9",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_31365fd8469ea6ce254128fa",
       "sourceFieldIds": [
        "acfld_e71ffeedb3d5"
       ],
       "label": "社会活动频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5b18abeea7ae",
       "indicatorId": "ind_09af2566ce59",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_f3f0a8e79ff38696132a8e4c",
       "sourceFieldIds": [
        "acfld_c5fc26642685"
       ],
       "label": "真人心理咨询参与次数",
       "type": "select",
       "definitionUnit": "次",
       "unit": "次",
       "options": [
        "无需要",
        "需要",
        "已预约",
        "已参与"
       ],
       "value": "已参与",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "已参与",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_22fa60850e51",
       "indicatorId": "ind_ea483c799a04",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_4c7c36ff6864976079ad4d5d",
       "sourceFieldIds": [
        "acfld_de3a5e557296"
       ],
       "label": "情绪困扰",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b3779da50c74",
       "indicatorId": "ind_af541e0331b4",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_8159be7758dc556e58704092",
       "sourceFieldIds": [
        "acfld_11a5293725fd"
       ],
       "label": "放松或兴趣活动频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次/周",
       "options": [],
       "value": "3",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "3",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3ded368732c5",
       "indicatorId": "ind_37f6ee170018",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_c64326c5da9aada0d8b03310",
       "sourceFieldIds": [
        "acfld_11a5293725fd"
       ],
       "label": "放松或兴趣活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟/次",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟/次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ad26b86fd050",
       "indicatorId": "ind_82cb1425c740",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_f1383aa05750bd7c20822ddb",
       "sourceFieldIds": [
        "acfld_498af52730c1"
       ],
       "label": "兴趣下降",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b26c00633b5c",
       "indicatorId": "ind_25637606434d",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_163dbe1fdd4fb2d784d75d6e",
       "sourceFieldIds": [
        "acfld_c888f36cbd55"
       ],
       "label": "焦虑不安",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_13762769f9d6",
       "indicatorId": "ind_dfc1b3db218c",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_84769d0c961ed719e70b5e01",
       "sourceFieldIds": [
        "acfld_a966a0815515"
       ],
       "label": "易怒或缺乏耐心",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_af7fd3ef41db",
       "indicatorId": "ind_01b5d01511a9",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_cf238106101046a68a48e81b",
       "sourceFieldIds": [
        "acfld_a9a12d35f923"
       ],
       "label": "精神疲乏",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b4db6ca7dfe8",
       "indicatorId": "ind_d489fe140336",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_0c8abdb84e26480ba64d83e7",
       "sourceFieldIds": [
        "acfld_6e9e13369c79"
       ],
       "label": "注意力困难",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_bf2d0660486c",
       "indicatorId": "ind_2eb03d96bc1b",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_114adcadbc142beb49028808",
       "sourceFieldIds": [
        "acfld_e37f3e6051be"
       ],
       "label": "情绪与睡眠共同困扰",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "偶尔因担心睡眠而紧张，已向心理咨询师表达",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "偶尔因担心睡眠而紧张，已向心理咨询师表达",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_de913f2849cf",
       "indicatorId": "ind_91cbdd4cbc8e",
       "formId": "acf_53cafe55a56a",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_d813990256ddd33530172966",
       "sourceFieldIds": [
        "acfld_da862389ab58"
       ],
       "label": "主要压力来源",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "工作",
        "家庭",
        "健康担忧",
        "负性生活事件",
        "睡眠担忧",
        "其他"
       ],
       "value": "健康担忧",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "健康担忧",
         "unit": "",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 建档及随访记录近14天情绪，天数填0至14；支持活动回顾近7日，咨询发生时追加。",
       "presentation": {},
       "occurrences": []
      }
     ]
    }
   ]
  },
  {
   "id": "07",
   "number": 7,
   "title": "调理支持和服务组合",
   "summary": "参与已选非医疗养生活动，每次记录参与时长及本人感受。",
   "confirmedAt": "2026-10-26",
   "version": 2,
   "groups": [
    {
     "id": "acf_8ed9f1c6865e",
     "title": "一般养生及产品服务使用记录表",
     "direction": "2型糖尿病",
     "formId": "acf_8ed9f1c6865e",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 只记录本轮已选且已明确属于非医疗范围的项目；实际使用时记录。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_d985885cb550",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_8ed9f1c6865e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_b00e192ef8681a97924b81c3",
       "sourceFieldIds": [
        "acfld_fe207e57de91"
       ],
       "label": "本人不适",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "无",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 只记录本轮已选且已明确属于非医疗范围的项目；实际使用时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_05201a69f542",
       "indicatorId": "ind_762e42bda873",
       "formId": "acf_8ed9f1c6865e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_83068878d7b742b9bd9528ee",
       "sourceFieldIds": [
        "acfld_b2b6286bf088"
       ],
       "label": "非医疗养生活动频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 只记录本轮已选且已明确属于非医疗范围的项目；实际使用时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_8dcab329257a",
       "indicatorId": "ind_094a5b72e3ee",
       "formId": "acf_8ed9f1c6865e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_10cacd70bea3d92a1a8823b8",
       "sourceFieldIds": [
        "acfld_b2b6286bf088"
       ],
       "label": "非医疗养生活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 只记录本轮已选且已明确属于非医疗范围的项目；实际使用时记录。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_685e18b33547",
     "title": "一般养生及已选服务记录表",
     "direction": "体重管理",
     "formId": "acf_685e18b33547",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 已选且明确属于非医疗范围的项目使用时记录；随访汇总。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_47fc086c6b80",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_685e18b33547",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d9fec5f8d47fb520c2372b95",
       "sourceFieldIds": [
        "acfld_eab4f991e565"
       ],
       "label": "本人不适",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "无",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 已选且明确属于非医疗范围的项目使用时记录；随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2a974dca95c3",
       "indicatorId": "ind_762e42bda873",
       "formId": "acf_685e18b33547",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_b02386dc1d6fbca7ae80453a",
       "sourceFieldIds": [
        "acfld_2d6223e6c84e"
       ],
       "label": "非医疗养生活动频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 已选且明确属于非医疗范围的项目使用时记录；随访汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0f7039d7ce98",
       "indicatorId": "ind_094a5b72e3ee",
       "formId": "acf_685e18b33547",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_b4798084975ebcf755df3ca0",
       "sourceFieldIds": [
        "acfld_2d6223e6c84e"
       ],
       "label": "非医疗养生活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 已选且明确属于非医疗范围的项目使用时记录；随访汇总。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_4e36c94bebd9",
     "title": "一般养生与已选服务记录表",
     "direction": "睡眠管理",
     "formId": "acf_4e36c94bebd9",
     "templateId": "sleep_standard",
     "frequency": "频次 记录本轮已明确属于非医疗范围的生活支持或服务；每次实际参与时记录。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_b7d753e0cfda",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_4e36c94bebd9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_775a649546c525b821b57b73",
       "sourceFieldIds": [
        "acfld_6a0ef3bd3e9e"
       ],
       "label": "本人不适",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "无",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 记录本轮已明确属于非医疗范围的生活支持或服务；每次实际参与时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1b18e0e9e4aa",
       "indicatorId": "ind_762e42bda873",
       "formId": "acf_4e36c94bebd9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_4111698a4b7d1a4df2eee125",
       "sourceFieldIds": [
        "acfld_93696076c7aa"
       ],
       "label": "非医疗养生活动频次",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 记录本轮已明确属于非医疗范围的生活支持或服务；每次实际参与时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_99db0d91c6d7",
       "indicatorId": "ind_094a5b72e3ee",
       "formId": "acf_4e36c94bebd9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_57c10dfad6791ac1db30387a",
       "sourceFieldIds": [
        "acfld_93696076c7aa"
       ],
       "label": "非医疗养生活动每次时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "分钟",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 记录本轮已明确属于非医疗范围的生活支持或服务；每次实际参与时记录。",
       "presentation": {},
       "occurrences": []
      }
     ]
    }
   ]
  },
  {
   "id": "08",
   "number": 8,
   "title": "用药提醒",
   "summary": "每天08:00按已有用药安排提醒，不改变原药物、规格或用量。",
   "confirmedAt": "2026-10-26",
   "version": 2,
   "groups": [
    {
     "id": "acf_c47e5ce4caa6",
     "title": "已有用药安排与提醒执行表",
     "direction": "2型糖尿病",
     "formId": "acf_c47e5ce4caa6",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_50482627a2f0",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_770d29339a4a0a5989f448cd",
       "sourceFieldIds": [
        "acfld_247e27ea7b09"
       ],
       "label": "本人不适",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "无",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0f22219e2f49",
       "indicatorId": "ind_988ba79c4c8e",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_d9e1fb00cbee1ee0f5aa7622",
       "sourceFieldIds": [
        "acfld_bab5d6351cae"
       ],
       "label": "已有药物名称",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "二甲双胍缓释片",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "二甲双胍缓释片",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fc701158d1ee",
       "indicatorId": "ind_d92724aeca07",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_f76906643cd67f613b91d01b",
       "sourceFieldIds": [
        "acfld_7a34a1931801"
       ],
       "label": "已有用药途径或用法",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "原用药记录：口服",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "原用药记录：口服",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_10d731a0bec1",
       "indicatorId": "ind_7ca887e13a86",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_56c16b8bd28e9be8c046d1c8",
       "sourceFieldIds": [
        "acfld_7a34a1931801"
       ],
       "label": "已有药物每次剂量",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "原用药记录：0.5 g",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "原用药记录：0.5 g",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_bc5e382df345",
       "indicatorId": "ind_8a7e8c4e4759",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_c43fdfcc9aaeee00d18605e9",
       "sourceFieldIds": [
        "acfld_7a34a1931801"
       ],
       "label": "已有用药每日次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0592d0258e86",
       "indicatorId": "ind_34d55b6178b4",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_970731e6da36b2b7a07a8dcc",
       "sourceFieldIds": [
        "acfld_1dfdc70c9825"
       ],
       "label": "用药实际执行状态",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "本期均已确认服用",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "本期均已确认服用",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_cc889f4d5ca0",
       "indicatorId": "ind_320bc349efeb",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_056de975b707c57fa66b10ee",
       "sourceFieldIds": [
        "acfld_a1b6136364eb"
       ],
       "label": "用药应执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_717cdd72d3bd",
       "indicatorId": "ind_89600ab46023",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_aecc378e6c700024817e7c02",
       "sourceFieldIds": [
        "acfld_a1b6136364eb"
       ],
       "label": "用药已执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_da923102d4ed",
       "indicatorId": "ind_eebc13e78910",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_b8e0fd0e892e316e2c5a812e",
       "sourceFieldIds": [
        "acfld_a1b6136364eb"
       ],
       "label": "用药确认遗漏次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_175a1e7253a0",
       "indicatorId": "ind_88e6eea3fc7f",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_4df86ff87393544c729588c1",
       "sourceFieldIds": [
        "acfld_a1b6136364eb"
       ],
       "label": "用药未确认次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f3d26e2f6066",
       "indicatorId": "ind_43574f1b1f51",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_e07cb67a6ee4e63e234ee623",
       "sourceFieldIds": [
        "acfld_d46cd24b3fff"
       ],
       "label": "用药执行困难原因",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "遗忘",
        "担心不适",
        "获取不便",
        "其他"
       ],
       "value": "遗忘",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "遗忘",
         "unit": "",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2128d883a02b",
       "indicatorId": "ind_0ecbf2c2c66b",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_6e96c8b8acbb7839072e90bf",
       "sourceFieldIds": [
        "acfld_bab5d6351cae"
       ],
       "label": "已有药物规格",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "0.5 g/片",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0.5 g/片",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5c63b8af640c",
       "indicatorId": "ind_18e19a54f085",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_08b3ecbe0faf62cb361590b9",
       "sourceFieldIds": [
        "acfld_243769d5cf2b"
       ],
       "label": "已有胰岛素种类",
       "type": "text",
       "definitionUnit": "IU",
       "unit": "IU",
       "options": [],
       "value": "未使用胰岛素",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "未使用胰岛素",
         "unit": "IU",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6f31c0b14483",
       "indicatorId": "ind_5d12bff7e867",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_f739f7a3e95217ffd9c2113e",
       "sourceFieldIds": [
        "acfld_243769d5cf2b"
       ],
       "label": "已有胰岛素每次剂量",
       "type": "text",
       "definitionUnit": "IU",
       "unit": "IU",
       "options": [],
       "value": "不适用（未使用胰岛素）",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "不适用（未使用胰岛素）",
         "unit": "IU",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_10386965bc51",
       "indicatorId": "ind_f52f2927c3d9",
       "formId": "acf_c47e5ce4caa6",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_bb1a8466704423adbcdb2ae1",
       "sourceFieldIds": [
        "acfld_a1b6136364eb"
       ],
       "label": "用药执行规律性",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "本周按已有安排完成7次",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "本周按已有安排完成7次",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种药物分别记录，本表可复制；按现有外部医嘱建立和更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_5b775d4faa98",
     "title": "已有用药及提醒执行记录表",
     "direction": "体重管理",
     "formId": "acf_5b775d4faa98",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_184457a67697",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_acb7810360ba3900ff592095",
       "sourceFieldIds": [
        "acfld_584c877e5c62"
       ],
       "label": "本人不适",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "无",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_079458d5cae7",
       "indicatorId": "ind_988ba79c4c8e",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_4a84a262d18bbffd63d92f37",
       "sourceFieldIds": [
        "acfld_b281fcd20a28"
       ],
       "label": "已有药物名称",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "二甲双胍缓释片",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "二甲双胍缓释片",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f2b918e4cc3d",
       "indicatorId": "ind_d92724aeca07",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_f9451c470413d9ae88a0b9fc",
       "sourceFieldIds": [
        "acfld_57dad4156b26"
       ],
       "label": "已有用药途径或用法",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "原用药记录：口服",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "原用药记录：口服",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_798397995f90",
       "indicatorId": "ind_7ca887e13a86",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_4385dfad8466a472148b9238",
       "sourceFieldIds": [
        "acfld_57dad4156b26"
       ],
       "label": "已有药物每次剂量",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "原用药记录：0.5 g",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "原用药记录：0.5 g",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e905d390588d",
       "indicatorId": "ind_8a7e8c4e4759",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_af71b7fd716590eecc82c9de",
       "sourceFieldIds": [
        "acfld_57dad4156b26"
       ],
       "label": "已有用药每日次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_940b52c90c49",
       "indicatorId": "ind_320bc349efeb",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_ad7a85e97f73492ca28f36bc",
       "sourceFieldIds": [
        "acfld_265653008911"
       ],
       "label": "用药应执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5f7cba1b7c85",
       "indicatorId": "ind_89600ab46023",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_341a9e9938eca6e6cf0fcf45",
       "sourceFieldIds": [
        "acfld_265653008911"
       ],
       "label": "用药已执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_01fd3c5ca90d",
       "indicatorId": "ind_eebc13e78910",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_8c8425121a4c2032bc4a9597",
       "sourceFieldIds": [
        "acfld_265653008911"
       ],
       "label": "用药确认遗漏次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ffbe846e2fa9",
       "indicatorId": "ind_88e6eea3fc7f",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_7f0b4c4bf78a3a0de9233ed5",
       "sourceFieldIds": [
        "acfld_265653008911"
       ],
       "label": "用药未确认次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_17577900bd14",
       "indicatorId": "ind_43574f1b1f51",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_cd223a099d39234b2c57ea72",
       "sourceFieldIds": [
        "acfld_6388c45ecd0d"
       ],
       "label": "用药执行困难原因",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "遗忘",
        "获取不便",
        "担心不适",
        "其他"
       ],
       "value": "遗忘",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "遗忘",
         "unit": "",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_218089ad2f2b",
       "indicatorId": "ind_0ecbf2c2c66b",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_66b327c10d9c077ab6cf1141",
       "sourceFieldIds": [
        "acfld_b281fcd20a28"
       ],
       "label": "已有药物规格",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "0.5 g/片",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0.5 g/片",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f858baa8c9f6",
       "indicatorId": "ind_f52f2927c3d9",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_db5ef29fca1ec44a24d84601",
       "sourceFieldIds": [
        "acfld_265653008911"
       ],
       "label": "用药执行规律性",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "本周按已有安排完成7次",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "本周按已有安排完成7次",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0c3121891c99",
       "indicatorId": "ind_8d267e293dd2",
       "formId": "acf_5b775d4faa98",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_b89fbb4c0c7c7911e9fd774e",
       "sourceFieldIds": [
        "acfld_50d9065b2971"
       ],
       "label": "已有用药持续时间",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "2年（本人提供）",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2年（本人提供）",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱已有变化时更新，实际执行时记录。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_c92655c14261",
     "title": "已有用药与提醒执行记录表",
     "direction": "睡眠管理",
     "formId": "acf_c92655c14261",
     "templateId": "sleep_standard",
     "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_3a6848b161f9",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_51fc1e9aa4a9bf35ec361119",
       "sourceFieldIds": [
        "acfld_4187932575c7"
       ],
       "label": "本人不适",
       "type": "multiselect",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "遗忘",
        "获取不便",
        "担心不适",
        "其他"
       ],
       "value": [
        "遗忘"
       ],
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": [
          "遗忘"
         ],
         "unit": "",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7f7e17125f16",
       "indicatorId": "ind_988ba79c4c8e",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_4a5a19e4d59f218dc4e5738e",
       "sourceFieldIds": [
        "acfld_b01a397a2497"
       ],
       "label": "已有药物名称",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "二甲双胍缓释片",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "二甲双胍缓释片",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_883ec3675293",
       "indicatorId": "ind_d92724aeca07",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_7c0dc6ebcdda6eeeaa7b84b1",
       "sourceFieldIds": [
        "acfld_d39d3e313e0c"
       ],
       "label": "已有用药途径或用法",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "原用药记录：口服",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "原用药记录：口服",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5cff8533ea2e",
       "indicatorId": "ind_7ca887e13a86",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_b93c34b1f9e14dd1912d4c30",
       "sourceFieldIds": [
        "acfld_d39d3e313e0c"
       ],
       "label": "已有药物每次剂量",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "原用药记录：0.5 g",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "原用药记录：0.5 g",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_96dbe6910c90",
       "indicatorId": "ind_8a7e8c4e4759",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_25bb5a73abb9a93ab7f3d119",
       "sourceFieldIds": [
        "acfld_d39d3e313e0c"
       ],
       "label": "已有用药每日次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ff714b65399d",
       "indicatorId": "ind_320bc349efeb",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_9d7ef1f06989e009ada91028",
       "sourceFieldIds": [
        "acfld_b0c402c36f62"
       ],
       "label": "用药应执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_c443eefe4853",
       "indicatorId": "ind_89600ab46023",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_94db3a2fc28ff12d25cf8814",
       "sourceFieldIds": [
        "acfld_b0c402c36f62"
       ],
       "label": "用药已执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ab53058b70a4",
       "indicatorId": "ind_eebc13e78910",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_e0fb60633c41f7c990f995fb",
       "sourceFieldIds": [
        "acfld_b0c402c36f62"
       ],
       "label": "用药确认遗漏次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d496cc288cee",
       "indicatorId": "ind_88e6eea3fc7f",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_19a6425ecc5ff037d5a2a7e6",
       "sourceFieldIds": [
        "acfld_b0c402c36f62"
       ],
       "label": "用药未确认次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_97228dc1bf3d",
       "indicatorId": "ind_43574f1b1f51",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_779fbe6c2d6a13d2176c8abf",
       "sourceFieldIds": [
        "acfld_4187932575c7"
       ],
       "label": "用药执行困难原因",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "遗忘",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "遗忘",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_01f077582b70",
       "indicatorId": "ind_0ecbf2c2c66b",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_0c8aabe321ba9e7f175008eb",
       "sourceFieldIds": [
        "acfld_b01a397a2497"
       ],
       "label": "已有药物规格",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "0.5 g/片",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0.5 g/片",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_359bf7f8c9d9",
       "indicatorId": "ind_f52f2927c3d9",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_823911329ef80faeef6679b3",
       "sourceFieldIds": [
        "acfld_b0c402c36f62"
       ],
       "label": "用药执行规律性",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "本周按已有安排完成7次",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "本周按已有安排完成7次",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_dcfbf53eebcc",
       "indicatorId": "ind_8d267e293dd2",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_8caf143745aee33f9437b305",
       "sourceFieldIds": [
        "acfld_9c95b415b2d3"
       ],
       "label": "已有用药持续时间",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "2年（本人提供）",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2年（本人提供）",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6d5d6e9f2276",
       "indicatorId": "ind_553e1f3feecb",
       "formId": "acf_c92655c14261",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_c1b49dc078a985e8ccff5f3e",
       "sourceFieldIds": [
        "acfld_89cfbc8918a5"
       ],
       "label": "已有用药类别",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "既有口服降糖药记录",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "既有口服降糖药记录",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每种现有药物分别填写，可复制；外部医嘱变化时更新，实际执行逐次记录或汇总。",
       "presentation": {},
       "occurrences": []
      }
     ]
    }
   ]
  },
  {
   "id": "09",
   "number": 9,
   "title": "健康教育",
   "summary": "本周学习饮食记录与规律作息，和健康管理师核对是否掌握记录方法。",
   "confirmedAt": "2026-10-26",
   "version": 2,
   "groups": [
    {
     "id": "acf_d241ed55a0df",
     "title": "教育参与与技能掌握记录表",
     "direction": "2型糖尿病",
     "formId": "acf_d241ed55a0df",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 随随访开展；每次教育或技能核对时记录。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_67c8ad9a295f",
       "indicatorId": "ind_e0e384e3ddff",
       "formId": "acf_d241ed55a0df",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_6e0c4977e62b23fbe9275fdc",
       "sourceFieldIds": [
        "acfld_f1037d204b87"
       ],
       "label": "健康教育主题",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "饮食记录、规律作息与已有用药提醒",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "饮食记录、规律作息与已有用药提醒",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 随随访开展；每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_898ddae47def",
       "indicatorId": "ind_0eeda56018c5",
       "formId": "acf_d241ed55a0df",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_df8a0d46149abe821a11e9c4",
       "sourceFieldIds": [
        "acfld_fa66b42826c0"
       ],
       "label": "健康教育形式",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "线上教育",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "线上教育",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 随随访开展；每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_02d6bd45a30a",
       "indicatorId": "ind_35f537d1923c",
       "formId": "acf_d241ed55a0df",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_56d348344a3f7c7e21ec81f7",
       "sourceFieldIds": [
        "acfld_bd778075302b"
       ],
       "label": "健康知识或技能掌握情况",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "能记录饮食和血糖；继续巩固份量估计",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "能记录饮食和血糖；继续巩固份量估计",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 随随访开展；每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7b4f81eaceb4",
       "indicatorId": "ind_32456b6f3dd0",
       "formId": "acf_d241ed55a0df",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_34808ba4a228d073a50cd687",
       "sourceFieldIds": [
        "acfld_20043419623b"
       ],
       "label": "健康教育已核对项数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 随随访开展；每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f0cbfd9aee58",
       "indicatorId": "ind_98eb6cf6b6fc",
       "formId": "acf_d241ed55a0df",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_1ccbde657ff5def9cf847d86",
       "sourceFieldIds": [
        "acfld_20043419623b"
       ],
       "label": "健康教育已掌握项数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 随随访开展；每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_c877f5c533d2",
       "indicatorId": "ind_7319e7397213",
       "formId": "acf_d241ed55a0df",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_4de52a5efd2028e3a2f97d4f",
       "sourceFieldIds": [
        "acfld_f819568a5b90"
       ],
       "label": "本人健康教育参与次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 随随访开展；每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d9a21d53451b",
       "indicatorId": "ind_46f7b019745e",
       "formId": "acf_d241ed55a0df",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_7ba3dc8e2f20b87cf63993fc",
       "sourceFieldIds": [
        "acfld_f819568a5b90"
       ],
       "label": "家属健康教育参与次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 随随访开展；每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e9e2fde0af6d",
       "indicatorId": "ind_ab5fb43d5a39",
       "formId": "acf_d241ed55a0df",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_52a706c8c099ea04156f4a35",
       "sourceFieldIds": [
        "acfld_20043419623b"
       ],
       "label": "健康教育未掌握项数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 随随访开展；每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_dd9b6c95df63",
     "title": "健康教育与技能掌握记录表",
     "direction": "体重管理",
     "formId": "acf_dd9b6c95df63",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 每次教育及技能核对时记录。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_35e28a85d667",
       "indicatorId": "ind_e0e384e3ddff",
       "formId": "acf_dd9b6c95df63",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_983bda3eba1feeb0a2480071",
       "sourceFieldIds": [
        "acfld_89b6b80b9a08"
       ],
       "label": "健康教育主题",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "饮食记录与规律作息",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "饮食记录与规律作息",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育及技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_95b8dd5836bb",
       "indicatorId": "ind_0eeda56018c5",
       "formId": "acf_dd9b6c95df63",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_da89ef67166c93ec36de1afa",
       "sourceFieldIds": [
        "acfld_8de26ee26a91"
       ],
       "label": "健康教育形式",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "线上教育",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "线上教育",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育及技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_84b2aa0a5032",
       "indicatorId": "ind_35f537d1923c",
       "formId": "acf_dd9b6c95df63",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_89bf807f3ea7bb108a56906b",
       "sourceFieldIds": [
        "acfld_6b40634dbcd2"
       ],
       "label": "健康知识或技能掌握情况",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "会记录，需巩固份量估计",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "会记录，需巩固份量估计",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育及技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7674cc651c5a",
       "indicatorId": "ind_32456b6f3dd0",
       "formId": "acf_dd9b6c95df63",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_2afd53ca8323246c49f1225a",
       "sourceFieldIds": [
        "acfld_2777aee3b351"
       ],
       "label": "健康教育已核对项数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育及技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_28f8fa89d72e",
       "indicatorId": "ind_98eb6cf6b6fc",
       "formId": "acf_dd9b6c95df63",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_b270769101928c5d2b8f7924",
       "sourceFieldIds": [
        "acfld_2777aee3b351"
       ],
       "label": "健康教育已掌握项数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育及技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ebc5078e70e5",
       "indicatorId": "ind_7319e7397213",
       "formId": "acf_dd9b6c95df63",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_04f62eab5bf052c88bc7e7d6",
       "sourceFieldIds": [
        "acfld_699671b65c4e"
       ],
       "label": "本人健康教育参与次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育及技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_867f329f694d",
       "indicatorId": "ind_46f7b019745e",
       "formId": "acf_dd9b6c95df63",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_71285cf0891b9acafad2adb3",
       "sourceFieldIds": [
        "acfld_699671b65c4e"
       ],
       "label": "家属健康教育参与次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育及技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_98e6edba9935",
       "indicatorId": "ind_f7b038d5cd7a",
       "formId": "acf_dd9b6c95df63",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_e2e66d4ffa6e307366e143de",
       "sourceFieldIds": [
        "acfld_2777aee3b351"
       ],
       "label": "健康教育需再教项数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育及技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_02bfdb776c16",
       "indicatorId": "ind_87940c41f34f",
       "formId": "acf_dd9b6c95df63",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_32671dc3928321173a0cf03c",
       "sourceFieldIds": [
        "acfld_2777aee3b351"
       ],
       "label": "健康教育未确认项数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育及技能核对时记录。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_961af96a9786",
     "title": "健康教育与技能掌握记录表",
     "direction": "睡眠管理",
     "formId": "acf_961af96a9786",
     "templateId": "sleep_standard",
     "frequency": "频次 每次教育或技能核对时记录。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_3fae4b6966de",
       "indicatorId": "ind_e0e384e3ddff",
       "formId": "acf_961af96a9786",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_2c0247a4ef3c0abbc472a95e",
       "sourceFieldIds": [
        "acfld_ee3d7dd0b850"
       ],
       "label": "健康教育主题",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "饮食记录、规律作息与已有用药提醒",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "饮食记录、规律作息与已有用药提醒",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7c325be31805",
       "indicatorId": "ind_0eeda56018c5",
       "formId": "acf_961af96a9786",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_fb079dbfb40ba38935d18bd1",
       "sourceFieldIds": [
        "acfld_c1e0ec156008"
       ],
       "label": "健康教育形式",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "线上教育",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "线上教育",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_467fd91418c8",
       "indicatorId": "ind_35f537d1923c",
       "formId": "acf_961af96a9786",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_9fdb7e120e22652d51277ab6",
       "sourceFieldIds": [
        "acfld_1d1775fe2763"
       ],
       "label": "健康知识或技能掌握情况",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "能记录饮食和血糖；继续巩固份量估计",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "能记录饮食和血糖；继续巩固份量估计",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6bac05eea218",
       "indicatorId": "ind_32456b6f3dd0",
       "formId": "acf_961af96a9786",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_786fe0eb4c37658a1d9a5a7e",
       "sourceFieldIds": [
        "acfld_4b6fdd227b10"
       ],
       "label": "健康教育已核对项数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1600199df063",
       "indicatorId": "ind_98eb6cf6b6fc",
       "formId": "acf_961af96a9786",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_747b5b488a60ee23486113a8",
       "sourceFieldIds": [
        "acfld_4b6fdd227b10"
       ],
       "label": "健康教育已掌握项数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ad9afa71420e",
       "indicatorId": "ind_7319e7397213",
       "formId": "acf_961af96a9786",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_a2605e447c9b79127b9cc84c",
       "sourceFieldIds": [
        "acfld_1dd29e12949e"
       ],
       "label": "本人健康教育参与次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f00f9743ac65",
       "indicatorId": "ind_46f7b019745e",
       "formId": "acf_961af96a9786",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_7b6fe6b3f390bf2453cd9500",
       "sourceFieldIds": [
        "acfld_1dd29e12949e"
       ],
       "label": "家属健康教育参与次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_018c7a266360",
       "indicatorId": "ind_785b7d29c531",
       "formId": "acf_961af96a9786",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_ae3592ee335cb40a92324075",
       "sourceFieldIds": [
        "acfld_4b6fdd227b10"
       ],
       "label": "健康教育待补讲项数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 每次教育或技能核对时记录。",
       "presentation": {},
       "occurrences": []
      }
     ]
    }
   ]
  },
  {
   "id": "10",
   "number": 10,
   "title": "持续监测和本档随访",
   "summary": "本期继续回顾血糖、身体记录和作息；下次随访为10月28日。",
   "confirmedAt": "2026-10-26",
   "version": 2,
   "groups": [
    {
     "id": "acf_74b83a52699e",
     "title": "家庭血糖与相关情境记录表",
     "direction": "2型糖尿病",
     "formId": "acf_74b83a52699e",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 按已有外部监测安排逐次记录；随访汇总已有数据，不要求重复测量。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_0f5e649c66fe",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_74b83a52699e",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_b7b1e3a7ebc4f6b40f04c1ce",
       "sourceFieldIds": [
        "acfld_d12fe297d42e"
       ],
       "label": "本人不适",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "无",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 按已有外部监测安排逐次记录；随访汇总已有数据，不要求重复测量。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_659040898fe7",
     "title": "身体指标趋势记录表",
     "direction": "2型糖尿病",
     "formId": "acf_659040898fe7",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 体重建议每周记录，腰围建议每月记录；血压和脉搏按实际测量记录。BMI由身高体重计算。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_e69f5b484aeb",
       "indicatorId": "ind_cd82de3f4a0b",
       "formId": "acf_659040898fe7",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_5ac7102e9425a64945ca2b58",
       "sourceFieldIds": [
        "acfld_ca9ca3f22e17"
       ],
       "label": "收缩压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "132",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "132",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周记录，腰围建议每月记录；血压和脉搏按实际测量记录。BMI由身高体重计算。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5844e60bf341",
       "indicatorId": "ind_065532444dca",
       "formId": "acf_659040898fe7",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_0e7170b8b9cb64abf6211e46",
       "sourceFieldIds": [
        "acfld_ca9ca3f22e17"
       ],
       "label": "舒张压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "81",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "81",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周记录，腰围建议每月记录；血压和脉搏按实际测量记录。BMI由身高体重计算。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f8c6f1a74c42",
       "indicatorId": "ind_2763b73dd129",
       "formId": "acf_659040898fe7",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_ae345e0c0518a29c8d13633b",
       "sourceFieldIds": [
        "acfld_e2e3ae2b355c"
       ],
       "label": "身高",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "160",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "160",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周记录，腰围建议每月记录；血压和脉搏按实际测量记录。BMI由身高体重计算。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_dce651412d40",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_659040898fe7",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_aabae446032de6b9b583139c",
       "sourceFieldIds": [
        "acfld_d5f69e37ce2d"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "71.4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "71.4",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周记录，腰围建议每月记录；血压和脉搏按实际测量记录。BMI由身高体重计算。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5605c766a0b7",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_659040898fe7",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_9a3589f019abf6f33a9ecdd7",
       "sourceFieldIds": [
        "acfld_ddabda485d36"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "27.9",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "27.9",
         "unit": "kg/m²",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周记录，腰围建议每月记录；血压和脉搏按实际测量记录。BMI由身高体重计算。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b19e05ed88b3",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_659040898fe7",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_0ba26249c6c573bc00c17ae4",
       "sourceFieldIds": [
        "acfld_a4c9c45b3fa8"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "88",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "88",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周记录，腰围建议每月记录；血压和脉搏按实际测量记录。BMI由身高体重计算。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_46a6d41cb37a",
     "title": "2型糖尿病随访记录表",
     "direction": "2型糖尿病",
     "formId": "acf_46a6d41cb37a",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_be7c5fed1ae5",
       "indicatorId": "ind_cd82de3f4a0b",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_9a0df070464c9b6f858576aa",
       "sourceFieldIds": [
        "acfld_da72643b8de8"
       ],
       "label": "收缩压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "132",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "132",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1b91c9e88896",
       "indicatorId": "ind_065532444dca",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_6d94735be155dbebb793e3ea",
       "sourceFieldIds": [
        "acfld_da72643b8de8"
       ],
       "label": "舒张压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "81",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "81",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9755a86bad76",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_e46f848e74ab96519ec39ff8",
       "sourceFieldIds": [
        "acfld_da72643b8de8"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "71.4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "71.4",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6bdff9dd46ae",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_5a3762ed97c162ddd2e9f6cd",
       "sourceFieldIds": [
        "acfld_da72643b8de8"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "27.9",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "27.9",
         "unit": "kg/m²",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_34b1939fe453",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_24c1375243aa4c3757b9e384",
       "sourceFieldIds": [
        "acfld_da72643b8de8"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "88",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "88",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_06df1041d316",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_664cc2214f4f86d25d7e92ca",
       "sourceFieldIds": [
        "acfld_19a8eb3b9cbe",
        "acfld_f2ea8a0075b5"
       ],
       "label": "本人不适",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a0dbd39aa7fa",
       "indicatorId": "ind_16022e0c64b6",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_0391d07eeb0d735559838e95",
       "sourceFieldIds": [
        "acfld_42d7f3cd55bd"
       ],
       "label": "空腹血糖",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "7.2",
       "date": "2026-10-22",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7.2",
         "unit": "mmol/L",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_71b9b9364f22",
       "indicatorId": "ind_283e09f8cbc9",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_32fb6921c57a773801df3e78",
       "sourceFieldIds": [
        "acfld_42d7f3cd55bd"
       ],
       "label": "糖化血红蛋白（HbA1c）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "%",
       "options": [],
       "value": "7.4",
       "date": "2026-10-26",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7.4",
         "unit": "%",
         "date": "2026-10-26",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_631ca5f1219d",
       "indicatorId": "ind_9ec7af373647",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_2bd17797c726d721dd77ef07",
       "sourceFieldIds": [
        "acfld_f2ea8a0075b5"
       ],
       "label": "低血糖经历",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无",
        "偶尔",
        "频繁",
        "未明确"
       ],
       "value": "无",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_65d440a03651",
       "indicatorId": "ind_898f9e3ecb1a",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_2e7ed08904b4fe99bbb1db6b",
       "sourceFieldIds": [
        "acfld_42d7f3cd55bd"
       ],
       "label": "餐后血糖",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "9.5",
       "date": "2026-10-22",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "postmeal_interval",
         "label": "实际餐后间隔",
         "options": [],
         "raw": "保留原记录，不默认为固定2小时。",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "9.5",
         "unit": "mmol/L",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "postmeal_interval",
           "label": "实际餐后间隔",
           "options": [],
           "raw": "保留原记录，不默认为固定2小时。",
           "type": "text",
           "unit": "",
           "value": "2小时（原记录）",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "postmeal_interval",
         "label": "实际餐后间隔",
         "options": [],
         "raw": "保留原记录，不默认为固定2小时。",
         "type": "text",
         "unit": "",
         "value": "2小时（原记录）",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_44261ec84da3",
       "indicatorId": "ind_92f724aa873e",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_7361644720de06b9f0302c40",
       "sourceFieldIds": [
        "acfld_43463e889bac"
       ],
       "label": "2型糖尿病管理类别",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "常规管理",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "常规管理",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d54d3cd4f123",
       "indicatorId": "ind_3ae59684d803",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_9f9d928d20de2d4d82647a3c",
       "sourceFieldIds": [
        "acfld_8bb57eb65663"
       ],
       "label": "蔬菜摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "400",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "400",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d1b0edeac064",
       "indicatorId": "ind_a68bb6e79f3d",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_18e91a4e19c5684052c9393e",
       "sourceFieldIds": [
        "acfld_8bb57eb65663"
       ],
       "label": "夜间睡眠时长",
       "type": "number",
       "definitionUnit": "小时/晚",
       "unit": "小时/晚",
       "options": [],
       "value": "6.8",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "6.8",
         "unit": "小时/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a3b4dec70496",
       "indicatorId": "ind_ad8d94f5a1e2",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_895a98c2c7987a3c68fd62c8",
       "sourceFieldIds": [
        "acfld_8bb57eb65663"
       ],
       "label": "日吸烟量",
       "type": "number",
       "definitionUnit": "支/日",
       "unit": "支/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3260ffeff1ad",
       "indicatorId": "ind_a8f8a5de2afc",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_df2c272bbe3c8444b3a35d75",
       "sourceFieldIds": [
        "acfld_8bb57eb65663"
       ],
       "label": "主食摄入量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "g/日",
       "options": [],
       "value": "250",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "250",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e2d6d073f241",
       "indicatorId": "ind_a45b28cc2b01",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_f0358d8471dd4545f575b4e9",
       "sourceFieldIds": [
        "acfld_fc35ce99aeef"
       ],
       "label": "久坐时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "小时/日",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "小时/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f9924623b084",
       "indicatorId": "ind_92dcf1b5cbdd",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_e1a835372e0004e4645bf782",
       "sourceFieldIds": [
        "acfld_fc35ce99aeef"
       ],
       "label": "抗阻活动频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_37f561094dc6",
       "indicatorId": "ind_ea483c799a04",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_0e8175fd3e66b60433425d19",
       "sourceFieldIds": [
        "acfld_9640ccd80aa0"
       ],
       "label": "情绪困扰",
       "type": "text",
       "definitionUnit": "天/周",
       "unit": "天/周",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_19c5549895bd",
       "indicatorId": "ind_9bef1151b55d",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_586102bccabdaeb19c4fb25e",
       "sourceFieldIds": [
        "acfld_9640ccd80aa0"
       ],
       "label": "家人支持情况",
       "type": "text",
       "definitionUnit": "天/周",
       "unit": "天/周",
       "options": [],
       "value": "家人本周协助3天",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "家人本周协助3天",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_46caffa4795e",
       "indicatorId": "ind_320bc349efeb",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_4003002c8a6e07fd71e4706f",
       "sourceFieldIds": [
        "acfld_19a8eb3b9cbe"
       ],
       "label": "用药应执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_62a2663a67d0",
       "indicatorId": "ind_89600ab46023",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_bdd459156e47c48b4f30b404",
       "sourceFieldIds": [
        "acfld_19a8eb3b9cbe"
       ],
       "label": "用药已执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e670fe1c4a72",
       "indicatorId": "ind_eebc13e78910",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_6b037aeb857aecef0de57e7a",
       "sourceFieldIds": [
        "acfld_19a8eb3b9cbe"
       ],
       "label": "用药确认遗漏次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_31c987b92de0",
       "indicatorId": "ind_88e6eea3fc7f",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_475a9c2cb99c7e25faea9a2d",
       "sourceFieldIds": [
        "acfld_19a8eb3b9cbe"
       ],
       "label": "用药未确认次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7c0fb2b643b9",
       "indicatorId": "ind_98eb6cf6b6fc",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_014bcbf05727ec4d9d429f8b",
       "sourceFieldIds": [
        "acfld_85f8877783fd"
       ],
       "label": "健康教育已掌握项数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f941e4c8afb7",
       "indicatorId": "ind_86775aafc92c",
       "formId": "acf_46a6d41cb37a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_b5088ffde50a96254305e9d7",
       "sourceFieldIds": [
        "acfld_051b8673d233"
       ],
       "label": "足部本人观察",
       "type": "select",
       "definitionUnit": "",
       "unit": "",
       "options": [
        "无变化",
        "破损",
        "红肿",
        "麻木或疼痛",
        "其他"
       ],
       "value": "无变化",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无变化",
         "unit": "",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "other_detail",
           "label": "其他说明",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "不适用（未选其他）",
           "notApplicable": true,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "other_detail",
         "label": "其他说明",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "不适用（未选其他）",
         "notApplicable": true,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "（常规管理）频次 非医疗联系建议每2个月1次；每次汇总已有记录。重点 规律进餐 监测技能 生活习惯及记录完成。\n（强化管理）频次 非医疗联系建议每月1次；每次汇总已有记录。重点 核对餐次与活动时点 低血糖经历 漏餐漏服 协助需求。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_57c6b7fd4614",
     "title": "病种重点指标持续记录表",
     "direction": "体重管理",
     "formId": "acf_57c6b7fd4614",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 按实际测量或已有报告日期记录；已有外部检测安排另记，不增加重复检测。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_74f0238ca3e9",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_57c6b7fd4614",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_9a4c93d833d91cdf0e2c50bc",
       "sourceFieldIds": [
        "acfld_beead1cd47b8"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "71.4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "71.4",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 按实际测量或已有报告日期记录；已有外部检测安排另记，不增加重复检测。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e3d1f02a0d82",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_57c6b7fd4614",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_2907164d15f1af44163c2ce7",
       "sourceFieldIds": [
        "acfld_fdb3b348b292"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "27.9",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "27.9",
         "unit": "kg/m²",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 按实际测量或已有报告日期记录；已有外部检测安排另记，不增加重复检测。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fc5067077618",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_57c6b7fd4614",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_7f8e8e93d4bd9f09436e0f99",
       "sourceFieldIds": [
        "acfld_3109b45192aa"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "88",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "88",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 按实际测量或已有报告日期记录；已有外部检测安排另记，不增加重复检测。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2979a10e875d",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_57c6b7fd4614",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_1a400cc5afa01246af8495d3",
       "sourceFieldIds": [
        "acfld_5e7d66067fef"
       ],
       "label": "本人不适",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "无",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "无",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 按实际测量或已有报告日期记录；已有外部检测安排另记，不增加重复检测。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_db9b88ce0075",
       "indicatorId": "ind_f170ff1192d6",
       "formId": "acf_57c6b7fd4614",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_ba3b9eebf18d16d05a39ce07",
       "sourceFieldIds": [
        "acfld_d6b8b4f215dd"
       ],
       "label": "体脂率",
       "type": "number",
       "definitionUnit": "%",
       "unit": "%",
       "options": [],
       "value": "35",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "35",
         "unit": "%",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 按实际测量或已有报告日期记录；已有外部检测安排另记，不增加重复检测。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_aec132e0769c",
       "indicatorId": "ind_1731a8949eda",
       "formId": "acf_57c6b7fd4614",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_9770da91a5e213bc457cd973",
       "sourceFieldIds": [
        "acfld_d6b8b4f215dd"
       ],
       "label": "肌肉量",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "39.2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "39.2",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 按实际测量或已有报告日期记录；已有外部检测安排另记，不增加重复检测。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_43a036368e97",
     "title": "身体指标趋势记录表",
     "direction": "体重管理",
     "formId": "acf_43a036368e97",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 体重建议每周，腰围建议每月；BMI随体重更新；血压与脉率按实际测量记录。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_c32a414cf85b",
       "indicatorId": "ind_cd82de3f4a0b",
       "formId": "acf_43a036368e97",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_a987477fe19907ee405c8c73",
       "sourceFieldIds": [
        "acfld_4d82d597f04e"
       ],
       "label": "收缩压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "132",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "132",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "measurement_side",
           "label": "测量侧别",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "左侧",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "左侧",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 体重建议每周，腰围建议每月；BMI随体重更新；血压与脉率按实际测量记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_fd7c23642672",
       "indicatorId": "ind_065532444dca",
       "formId": "acf_43a036368e97",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_0a9cbe08f13e3b3664cfd614",
       "sourceFieldIds": [
        "acfld_4d82d597f04e"
       ],
       "label": "舒张压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "81",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "81",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "measurement_side",
           "label": "测量侧别",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "左侧",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "左侧",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 体重建议每周，腰围建议每月；BMI随体重更新；血压与脉率按实际测量记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9dca9afa6c8b",
       "indicatorId": "ind_2763b73dd129",
       "formId": "acf_43a036368e97",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_f1b0c1ac5ebc55f484afaba9",
       "sourceFieldIds": [
        "acfld_23d9598c1415"
       ],
       "label": "身高",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "160",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "160",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周，腰围建议每月；BMI随体重更新；血压与脉率按实际测量记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_caac57a84cc3",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_43a036368e97",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_0ebe432962de9fa9ada5c72b",
       "sourceFieldIds": [
        "acfld_bc8a6cdc1405"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "71.4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "71.4",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周，腰围建议每月；BMI随体重更新；血压与脉率按实际测量记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_07601b7904c4",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_43a036368e97",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_85e43f622fa6124e65cb5e26",
       "sourceFieldIds": [
        "acfld_05dd1f55f878"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "27.9",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "27.9",
         "unit": "kg/m²",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周，腰围建议每月；BMI随体重更新；血压与脉率按实际测量记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7339a430fd74",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_43a036368e97",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_9addb22378fb37d4eea401fc",
       "sourceFieldIds": [
        "acfld_18123ab6a989"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "88",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "88",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周，腰围建议每月；BMI随体重更新；血压与脉率按实际测量记录。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_ce99d3fec8db",
     "title": "本档随访记录表",
     "direction": "体重管理",
     "formId": "acf_ce99d3fec8db",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_86bb58d37eab",
       "indicatorId": "ind_cd82de3f4a0b",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_eff921b8d6480ac3af4654c4",
       "sourceFieldIds": [
        "acfld_93375fbb8711"
       ],
       "label": "收缩压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "132",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "132",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4b8012cae3bf",
       "indicatorId": "ind_065532444dca",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_faf5a302a811f79d4f711697",
       "sourceFieldIds": [
        "acfld_93375fbb8711"
       ],
       "label": "舒张压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "81",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "81",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3cba35ed95f6",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_2602b9156ea94f68702bc57d",
       "sourceFieldIds": [
        "acfld_841a52c49357",
        "acfld_93375fbb8711"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "71.4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "71.4",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_65d52e004445",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_34a35f16356bb4444d05f21a",
       "sourceFieldIds": [
        "acfld_93375fbb8711"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "27.9",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "27.9",
         "unit": "kg/m²",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_da42d65175c3",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_043303f20d9e6862b872991e",
       "sourceFieldIds": [
        "acfld_93375fbb8711"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "88",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "88",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_c19297a0acc3",
       "indicatorId": "ind_2bbb28046eaa",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_37dee60acf9a43e558cb26ef",
       "sourceFieldIds": [
        "acfld_6e944039978a",
        "acfld_841a52c49357"
       ],
       "label": "本人不适",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_178cbc02ddcc",
       "indicatorId": "ind_a68bb6e79f3d",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_6a337c20746db8da12d6ea67",
       "sourceFieldIds": [
        "acfld_4c6236553fbb"
       ],
       "label": "夜间睡眠时长",
       "type": "number",
       "definitionUnit": "小时/晚",
       "unit": "小时/晚",
       "options": [],
       "value": "6.8",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "6.8",
         "unit": "小时/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a2b7911d3e46",
       "indicatorId": "ind_ad8d94f5a1e2",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_607a47e5f719711476d497dd",
       "sourceFieldIds": [
        "acfld_4c6236553fbb"
       ],
       "label": "日吸烟量",
       "type": "number",
       "definitionUnit": "支/日",
       "unit": "支/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_35a41b9e8e2c",
       "indicatorId": "ind_a45b28cc2b01",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_0338aa4760f8b97b70856733",
       "sourceFieldIds": [
        "acfld_6e110ad497e8"
       ],
       "label": "久坐时长",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "小时/日",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "小时/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2817cde68298",
       "indicatorId": "ind_cdfc97a18659",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_5b999c4a1a73c6817ceefe63",
       "sourceFieldIds": [
        "acfld_6e110ad497e8"
       ],
       "label": "一般活动周总时长",
       "type": "number",
       "definitionUnit": "分钟/周",
       "unit": "分钟/周",
       "options": [],
       "value": "120",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "120",
         "unit": "分钟/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d88d43a143f3",
       "indicatorId": "ind_92dcf1b5cbdd",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_b4534cd7f6cd91745e1ad6b3",
       "sourceFieldIds": [
        "acfld_6e110ad497e8"
       ],
       "label": "抗阻活动频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f60971b4f5ba",
       "indicatorId": "ind_ea483c799a04",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_afa184c4c29531804284b3eb",
       "sourceFieldIds": [
        "acfld_6e110ad497e8"
       ],
       "label": "情绪困扰",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_00121cacc063",
       "indicatorId": "ind_320bc349efeb",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_807bfc0f5f58552aa3645a81",
       "sourceFieldIds": [
        "acfld_6e944039978a"
       ],
       "label": "用药应执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_11c4adf31d55",
       "indicatorId": "ind_89600ab46023",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_7d8cca9e992a3583b87769e5",
       "sourceFieldIds": [
        "acfld_6e944039978a"
       ],
       "label": "用药已执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2a783eec12f9",
       "indicatorId": "ind_eebc13e78910",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_f6e6283b7e28ee1cc02a1cea",
       "sourceFieldIds": [
        "acfld_6e944039978a"
       ],
       "label": "用药确认遗漏次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_ab52ff2fcb08",
       "indicatorId": "ind_88e6eea3fc7f",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_c2b7f5c0fcbfee608787ca17",
       "sourceFieldIds": [
        "acfld_6e944039978a"
       ],
       "label": "用药未确认次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_c37f785c65e0",
       "indicatorId": "ind_98eb6cf6b6fc",
       "formId": "acf_ce99d3fec8db",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_fcb9c81e77335518c0491ed1",
       "sourceFieldIds": [
        "acfld_76897605bd3f"
       ],
       "label": "健康教育已掌握项数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "5",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次非医疗生活回顾；汇总已有专项记录。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_a6d6b82a93e8",
     "title": "身体指标持续记录表",
     "direction": "睡眠管理",
     "formId": "acf_a6d6b82a93e8",
     "templateId": "sleep_standard",
     "frequency": "频次 体重建议每周、腰围每月记录；BMI由当次体重与身高计算，血压脉率按实际测量填写。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_994b4cec4ebd",
       "indicatorId": "ind_cd82de3f4a0b",
       "formId": "acf_a6d6b82a93e8",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_6b9c056b6ab874bf296dfe46",
       "sourceFieldIds": [
        "acfld_ab34858d0181"
       ],
       "label": "收缩压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "132",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "132",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "measurement_side",
           "label": "测量侧别",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "左侧",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "左侧",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 体重建议每周、腰围每月记录；BMI由当次体重与身高计算，血压脉率按实际测量填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_dbbe7cabd747",
       "indicatorId": "ind_065532444dca",
       "formId": "acf_a6d6b82a93e8",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_25ef7786e103e3ba3d974ba2",
       "sourceFieldIds": [
        "acfld_ab34858d0181"
       ],
       "label": "舒张压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "81",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "81",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "measurement_side",
           "label": "测量侧别",
           "options": [],
           "raw": "",
           "type": "text",
           "unit": "",
           "value": "左侧",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "measurement_side",
         "label": "测量侧别",
         "options": [],
         "raw": "",
         "type": "text",
         "unit": "",
         "value": "左侧",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 体重建议每周、腰围每月记录；BMI由当次体重与身高计算，血压脉率按实际测量填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e2f4959ee5fd",
       "indicatorId": "ind_2763b73dd129",
       "formId": "acf_a6d6b82a93e8",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_a22e77fc44ebe18942a8fd08",
       "sourceFieldIds": [
        "acfld_5833d6c67f2a"
       ],
       "label": "身高",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "160",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "160",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周、腰围每月记录；BMI由当次体重与身高计算，血压脉率按实际测量填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6d6aebebc360",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_a6d6b82a93e8",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_1eb2168c8c4853fc49d9d735",
       "sourceFieldIds": [
        "acfld_7aba265f6850"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "71.4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "71.4",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周、腰围每月记录；BMI由当次体重与身高计算，血压脉率按实际测量填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2bc52942da29",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_a6d6b82a93e8",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_3c1f5343407698fcc60653cd",
       "sourceFieldIds": [
        "acfld_8b633a809f43"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "27.9",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "27.9",
         "unit": "kg/m²",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周、腰围每月记录；BMI由当次体重与身高计算，血压脉率按实际测量填写。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_01cb2739aa96",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_a6d6b82a93e8",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_0da53ff4e8f942026e0258e6",
       "sourceFieldIds": [
        "acfld_3781fec47942"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "88",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "88",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 体重建议每周、腰围每月记录；BMI由当次体重与身高计算，血压脉率按实际测量填写。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_502501d17657",
     "title": "睡眠管理随访记录表",
     "direction": "睡眠管理",
     "formId": "acf_502501d17657",
     "templateId": "sleep_standard",
     "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_c021a6dfc44e",
       "indicatorId": "ind_cd82de3f4a0b",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_f092f78098c2ac90c8a190bb",
       "sourceFieldIds": [
        "acfld_48200d9d87b1"
       ],
       "label": "收缩压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "132",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "132",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2434301f7a75",
       "indicatorId": "ind_065532444dca",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_a6e172f6548621b69945f52f",
       "sourceFieldIds": [
        "acfld_48200d9d87b1"
       ],
       "label": "舒张压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "81",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "81",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a6e86383d7a4",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_f1e7e4de325f7c44b7c26d1a",
       "sourceFieldIds": [
        "acfld_48200d9d87b1"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "71.4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "71.4",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1816051569f9",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_28b052b702f3fcc56a32d9cf",
       "sourceFieldIds": [
        "acfld_48200d9d87b1"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "27.9",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "27.9",
         "unit": "kg/m²",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_dcd50b178cb8",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_eb550419f5342520ddaa3891",
       "sourceFieldIds": [
        "acfld_48200d9d87b1"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "88",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "88",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5d09bb000116",
       "indicatorId": "ind_3ae59684d803",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_7ea6d69ebfe75e699849351a",
       "sourceFieldIds": [
        "acfld_e24f4db5b4ac"
       ],
       "label": "蔬菜摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "400",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "400",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7716b1962578",
       "indicatorId": "ind_79dc68ad64a6",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_be4d3ce63e3ef5f20f4bc6e2",
       "sourceFieldIds": [
        "acfld_e24f4db5b4ac"
       ],
       "label": "水果摄入量",
       "type": "number",
       "definitionUnit": "g/日",
       "unit": "g/日",
       "options": [],
       "value": "150",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "150",
         "unit": "g/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_17897fd320e5",
       "indicatorId": "ind_a68bb6e79f3d",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_690ee9a423ff7c9ae66e2b9f",
       "sourceFieldIds": [
        "acfld_2a0f7e2099bf"
       ],
       "label": "夜间睡眠时长",
       "type": "number",
       "definitionUnit": "小时/晚",
       "unit": "小时/晚",
       "options": [],
       "value": "6.8",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "6.8",
         "unit": "小时/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_7244b27dd94c",
       "indicatorId": "ind_abfdee91901b",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_c95920c8b5be6a4f39557d8c",
       "sourceFieldIds": [
        "acfld_2a0f7e2099bf"
       ],
       "label": "入睡耗时",
       "type": "number",
       "definitionUnit": "分钟",
       "unit": "分钟",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_34bc40d7621c",
       "indicatorId": "ind_43e4020c3e0a",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_a830c6e45a10448ba4ed336a",
       "sourceFieldIds": [
        "acfld_2a0f7e2099bf"
       ],
       "label": "作息规律",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "本周6天按约定时间就寝",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "本周6天按约定时间就寝",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_bc37108dee28",
       "indicatorId": "ind_ad8d94f5a1e2",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_1bb1258af03d199fdc789af8",
       "sourceFieldIds": [
        "acfld_e24f4db5b4ac"
       ],
       "label": "日吸烟量",
       "type": "number",
       "definitionUnit": "支/日",
       "unit": "支/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9bda9c27108f",
       "indicatorId": "ind_d827a6f87dcd",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_91de329f436e72a74172e727",
       "sourceFieldIds": [
        "acfld_2a0f7e2099bf"
       ],
       "label": "日间困倦",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d18dbc3580b2",
       "indicatorId": "ind_cdfc97a18659",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_3ac5c0f14578f2d8c0637d0d",
       "sourceFieldIds": [
        "acfld_e24f4db5b4ac"
       ],
       "label": "一般活动周总时长",
       "type": "number",
       "definitionUnit": "分钟/周",
       "unit": "分钟/周",
       "options": [],
       "value": "120",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "120",
         "unit": "分钟/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f3fc9fec9431",
       "indicatorId": "ind_f0bc632fddd5",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_8bc29cde6dd46a10d3b51dc7",
       "sourceFieldIds": [
        "acfld_7f2ffdaf25f8"
       ],
       "label": "情绪低落",
       "type": "text",
       "definitionUnit": "天",
       "unit": "天",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2614c6fcc54b",
       "indicatorId": "ind_09af2566ce59",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_7b69e38fbee6e13e79beb468",
       "sourceFieldIds": [
        "acfld_06f16aed67d8"
       ],
       "label": "真人心理咨询参与次数",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "次",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9c97f19b1951",
       "indicatorId": "ind_92dcf1b5cbdd",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_bcdcd9cbfa4664682b7cd515",
       "sourceFieldIds": [
        "acfld_e24f4db5b4ac"
       ],
       "label": "抗阻活动频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4de84b178591",
       "indicatorId": "ind_82cb1425c740",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_07dbdf8672b6f3fc6fd730b9",
       "sourceFieldIds": [
        "acfld_7f2ffdaf25f8"
       ],
       "label": "兴趣下降",
       "type": "text",
       "definitionUnit": "天",
       "unit": "天",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "天",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_12078c985e3c",
       "indicatorId": "ind_25637606434d",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_720711485cdf33783f2592d6",
       "sourceFieldIds": [
        "acfld_7f2ffdaf25f8"
       ],
       "label": "焦虑不安",
       "type": "text",
       "definitionUnit": "天",
       "unit": "天",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_be653d710953",
       "indicatorId": "ind_dfc1b3db218c",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_f638e54a201715702cea5b7b",
       "sourceFieldIds": [
        "acfld_7f2ffdaf25f8"
       ],
       "label": "易怒或缺乏耐心",
       "type": "text",
       "definitionUnit": "天",
       "unit": "天",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "天",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d29d2b79985e",
       "indicatorId": "ind_01b5d01511a9",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_e7fa3fa9f6da8cd8e8d91103",
       "sourceFieldIds": [
        "acfld_7f2ffdaf25f8"
       ],
       "label": "精神疲乏",
       "type": "text",
       "definitionUnit": "天",
       "unit": "天",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0885aa27e5cf",
       "indicatorId": "ind_d489fe140336",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_7a3a1902802d33e1fc26c6a3",
       "sourceFieldIds": [
        "acfld_7f2ffdaf25f8"
       ],
       "label": "注意力困难",
       "type": "text",
       "definitionUnit": "天",
       "unit": "天",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "天",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4b39ce5622ef",
       "indicatorId": "ind_320bc349efeb",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_d900a68683a476e5df47f65f",
       "sourceFieldIds": [
        "acfld_ab124cb42501"
       ],
       "label": "用药应执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_3642fec0e956",
       "indicatorId": "ind_89600ab46023",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_48bd140c170480346f2fd56f",
       "sourceFieldIds": [
        "acfld_ab124cb42501"
       ],
       "label": "用药已执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_f6943a840a42",
       "indicatorId": "ind_eebc13e78910",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_485483d15e3ff9dfaca84ddc",
       "sourceFieldIds": [
        "acfld_ab124cb42501"
       ],
       "label": "用药确认遗漏次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_91c922721247",
       "indicatorId": "ind_88e6eea3fc7f",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_00f72049b194e99a87c567ce",
       "sourceFieldIds": [
        "acfld_ab124cb42501"
       ],
       "label": "用药未确认次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_b4d98fee5d7b",
       "indicatorId": "ind_98eb6cf6b6fc",
       "formId": "acf_502501d17657",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_65c4328255aa1366c571a0ba",
       "sourceFieldIds": [
        "acfld_ab124cb42501"
       ],
       "label": "健康教育已掌握项数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "4",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每月1次；生活回顾近7日、情绪回顾近14日，已有外部结果有更新时登记。",
       "presentation": {},
       "occurrences": []
      }
     ]
    }
   ]
  },
  {
   "id": "11",
   "number": 11,
   "title": "阶段评估",
   "summary": "按时打卡、填写完整，继续保持；下一阶段沿用已确认安排，由健管师回顾。",
   "confirmedAt": "2026-10-26",
   "version": 2,
   "groups": [
    {
     "id": "acf_44779f66b88a",
     "title": "阶段对照与执行评价表",
     "direction": "2型糖尿病",
     "formId": "acf_44779f66b88a",
     "templateId": "ast_0f3c96fd5804",
     "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_c8d6f51640fd",
       "indicatorId": "ind_cd82de3f4a0b",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_fb156c2a7c20506e3d267979",
       "sourceFieldIds": [
        "acfld_5b02b290e8b0"
       ],
       "label": "收缩压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "132",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "132",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "138",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_aa1453b7851a",
       "indicatorId": "ind_065532444dca",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_c61ae5ba7bde9a953ad410db",
       "sourceFieldIds": [
        "acfld_5b02b290e8b0"
       ],
       "label": "舒张压",
       "type": "number",
       "definitionUnit": "mmHg",
       "unit": "mmHg",
       "options": [],
       "value": "81",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "81",
         "unit": "mmHg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "86",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_aa8533e87f4d",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_f51ca866683ee8435632ca28",
       "sourceFieldIds": [
        "acfld_5b02b290e8b0"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "71.4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "71.4",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "72.5",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_012fa06c812a",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_e9905781a6a5d4aeeeccbe32",
       "sourceFieldIds": [
        "acfld_5b02b290e8b0"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "27.9",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "27.9",
         "unit": "kg/m²",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "28.3",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_a5f43283348c",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_201fd5d5e9d50f0819a16b83",
       "sourceFieldIds": [
        "acfld_5b02b290e8b0"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "88",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "88",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "91",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_49cd4df9e269",
       "indicatorId": "ind_16022e0c64b6",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_82da7362ba25b489e880ca18",
       "sourceFieldIds": [
        "acfld_ac2967d62369"
       ],
       "label": "空腹血糖",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "7.2",
       "date": "2026-10-22",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7.2",
         "unit": "mmol/L",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "8.4",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_e69574dfa10c",
       "indicatorId": "ind_283e09f8cbc9",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_bcb5cef5c85f03cf5b64239a",
       "sourceFieldIds": [
        "acfld_ac2967d62369"
       ],
       "label": "糖化血红蛋白（HbA1c）",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "%",
       "options": [],
       "value": "7.4",
       "date": "2026-10-26",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7.4",
         "unit": "%",
         "date": "2026-10-26",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "7.8",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_5a0f74a996a1",
       "indicatorId": "ind_9ec7af373647",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_848ce32636f073adb739041d",
       "sourceFieldIds": [
        "acfld_0e684ffcb1ed"
       ],
       "label": "低血糖经历",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_324fce584dd4",
       "indicatorId": "ind_898f9e3ecb1a",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_e9a23d3543f7a36cb6dbbb71",
       "sourceFieldIds": [
        "acfld_ac2967d62369"
       ],
       "label": "餐后血糖",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "mmol/L",
       "options": [],
       "value": "9.5",
       "date": "2026-10-22",
       "source": "已有体检报告记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [
        {
         "id": "postmeal_interval",
         "label": "实际餐后间隔",
         "options": [],
         "raw": "保留原记录，不默认为固定2小时。",
         "type": "text",
         "unit": ""
        }
       ],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "9.5",
         "unit": "mmol/L",
         "date": "2026-10-22",
         "supplements": [
          {
           "id": "postmeal_interval",
           "label": "实际餐后间隔",
           "options": [],
           "raw": "保留原记录，不默认为固定2小时。",
           "type": "text",
           "unit": "",
           "value": "2小时（原记录）",
           "notApplicable": false,
           "role": "actual",
           "recordedUnit": "",
           "date": "2026-10-22"
          }
         ]
        }
       },
       "supplements": [
        {
         "id": "postmeal_interval",
         "label": "实际餐后间隔",
         "options": [],
         "raw": "保留原记录，不默认为固定2小时。",
         "type": "text",
         "unit": "",
         "value": "2小时（原记录）",
         "notApplicable": false,
         "role": "actual",
         "recordedUnit": "",
         "date": "2026-10-22"
        }
       ],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "11.8",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_1a1087be7832",
       "indicatorId": "ind_a68bb6e79f3d",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_3cc5871cf516123f3f03c370",
       "sourceFieldIds": [
        "acfld_6075fd3ac6c5"
       ],
       "label": "夜间睡眠时长",
       "type": "number",
       "definitionUnit": "小时/晚",
       "unit": "小时/晚",
       "options": [],
       "value": "6.8",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "6.8",
         "unit": "小时/晚",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "7",
         "unit": "小时/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "6",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_909bdf2314d0",
       "indicatorId": "ind_cdfc97a18659",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_34ea062fd0efa69a6721d60c",
       "sourceFieldIds": [
        "acfld_60d155cf09e3"
       ],
       "label": "一般活动周总时长",
       "type": "number",
       "definitionUnit": "分钟/周",
       "unit": "分钟/周",
       "options": [],
       "value": "120",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "120",
         "unit": "分钟/周",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "150",
         "unit": "分钟/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "90",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_91950fe78022",
       "indicatorId": "ind_92dcf1b5cbdd",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_808dbbdd95ba3e8c890d5eb7",
       "sourceFieldIds": [
        "acfld_60d155cf09e3"
       ],
       "label": "抗阻活动频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "1",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_5ebe5160919f",
       "indicatorId": "ind_ea483c799a04",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_1ae4c0415273f8719fb02e3d",
       "sourceFieldIds": [
        "acfld_214691c776d5"
       ],
       "label": "情绪困扰",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2d114f77ad33",
       "indicatorId": "ind_320bc349efeb",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_34de7fff4a1a43afa272a012",
       "sourceFieldIds": [
        "acfld_991d9bb600d8"
       ],
       "label": "用药应执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_79d7861d7014",
       "indicatorId": "ind_89600ab46023",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_a1dac405a3731e15211e77da",
       "sourceFieldIds": [
        "acfld_991d9bb600d8"
       ],
       "label": "用药已执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_9c055b4b7a47",
       "indicatorId": "ind_eebc13e78910",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_2c81a79d2669f90305bfc9bf",
       "sourceFieldIds": [
        "acfld_991d9bb600d8"
       ],
       "label": "用药确认遗漏次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4a7a7bd232c2",
       "indicatorId": "ind_88e6eea3fc7f",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_8052fe4cced674bfdcbe00f5",
       "sourceFieldIds": [
        "acfld_991d9bb600d8"
       ],
       "label": "用药未确认次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1ad78bad8938",
       "indicatorId": "ind_32456b6f3dd0",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_ede5ead65f48742f555e83ed",
       "sourceFieldIds": [
        "acfld_388014b3c4f2"
       ],
       "label": "健康教育已核对项数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_872941d08e7d",
       "indicatorId": "ind_86775aafc92c",
       "formId": "acf_44779f66b88a",
       "templateId": "ast_0f3c96fd5804",
       "templateUseId": "aiu_td2_7bce5142617ebd5659b45a19",
       "sourceFieldIds": [
        "acfld_0e684ffcb1ed"
       ],
       "label": "足部本人观察",
       "type": "text",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总一次；使用已有记录和报告，不为填表另行增加医学检测。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_a88fb17d9e0d",
     "title": "阶段核心指标对照表",
     "direction": "体重管理",
     "formId": "acf_a88fb17d9e0d",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 建议每3个月汇总已有记录；医学数据使用真实已有报告及各自日期。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_8e976936abf8",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_a88fb17d9e0d",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_2ebf1301094e7accf716f2da",
       "sourceFieldIds": [
        "acfld_9311df6dc639"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "71.4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "71.4",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总已有记录；医学数据使用真实已有报告及各自日期。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "72.5",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_f0a27398aaa3",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_a88fb17d9e0d",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_9ac6c0106f8cc8385b57d9a7",
       "sourceFieldIds": [
        "acfld_9311df6dc639"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "27.9",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "27.9",
         "unit": "kg/m²",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总已有记录；医学数据使用真实已有报告及各自日期。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "28.3",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_9eef82f9aa33",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_a88fb17d9e0d",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_07591a0b48505d50f7ceb63a",
       "sourceFieldIds": [
        "acfld_9311df6dc639"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "88",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "88",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总已有记录；医学数据使用真实已有报告及各自日期。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "91",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_9608a295c615",
       "indicatorId": "ind_f170ff1192d6",
       "formId": "acf_a88fb17d9e0d",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_c89d40d32648933b0f79d641",
       "sourceFieldIds": [
        "acfld_160307c72f08"
       ],
       "label": "体脂率",
       "type": "number",
       "definitionUnit": "%",
       "unit": "%",
       "options": [],
       "value": "35",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "35",
         "unit": "%",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总已有记录；医学数据使用真实已有报告及各自日期。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_267211d43bc1",
       "indicatorId": "ind_1731a8949eda",
       "formId": "acf_a88fb17d9e0d",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_f5f75765413ddd2c5e0a81c6",
       "sourceFieldIds": [
        "acfld_160307c72f08"
       ],
       "label": "肌肉量",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "39.2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "39.2",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总已有记录；医学数据使用真实已有报告及各自日期。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_dcb602717f79",
       "indicatorId": "ind_6a46172e4a1b",
       "formId": "acf_a88fb17d9e0d",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_7c7046e80e8018898f48e6de",
       "sourceFieldIds": [
        "acfld_a2532e554468"
       ],
       "label": "含糖饮料饮用量",
       "type": "number",
       "definitionUnit": "原记录单位",
       "unit": "mL/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "mL/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总已有记录；医学数据使用真实已有报告及各自日期。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_d731a851e3c6",
     "title": "阶段执行与支持评价表",
     "direction": "体重管理",
     "formId": "acf_d731a851e3c6",
     "templateId": "ast_0cd06a801400",
     "frequency": "频次 建议每3个月与指标对照同步回顾，汇总实际完成量。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_680bd4679a40",
       "indicatorId": "ind_a68bb6e79f3d",
       "formId": "acf_d731a851e3c6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_a446e90a3d8a8f6c81b74d62",
       "sourceFieldIds": [
        "acfld_3f76c896af8c"
       ],
       "label": "夜间睡眠时长",
       "type": "number",
       "definitionUnit": "小时/晚",
       "unit": "小时/晚",
       "options": [],
       "value": "6.8",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "6.8",
         "unit": "小时/晚",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "7",
         "unit": "小时/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月与指标对照同步回顾，汇总实际完成量。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "6",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_18c0d8f01d81",
       "indicatorId": "ind_ad8d94f5a1e2",
       "formId": "acf_d731a851e3c6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_a31e9242daddbafe40c26287",
       "sourceFieldIds": [
        "acfld_3f76c896af8c"
       ],
       "label": "日吸烟量",
       "type": "number",
       "definitionUnit": "支/日",
       "unit": "支/日",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "0",
         "unit": "支/日",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月与指标对照同步回顾，汇总实际完成量。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_6acd13735725",
       "indicatorId": "ind_cdfc97a18659",
       "formId": "acf_d731a851e3c6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_3aaddd77ee1f9d3136d3bef4",
       "sourceFieldIds": [
        "acfld_424cf643c7e9"
       ],
       "label": "一般活动周总时长",
       "type": "number",
       "definitionUnit": "分钟/周",
       "unit": "分钟/周",
       "options": [],
       "value": "120",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "120",
         "unit": "分钟/周",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "150",
         "unit": "分钟/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月与指标对照同步回顾，汇总实际完成量。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "90",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_8a28044d0dab",
       "indicatorId": "ind_92dcf1b5cbdd",
       "formId": "acf_d731a851e3c6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_425f2d5f4f5813d18ca36c26",
       "sourceFieldIds": [
        "acfld_424cf643c7e9"
       ],
       "label": "抗阻活动频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月与指标对照同步回顾，汇总实际完成量。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "1",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_091ef6f6dc84",
       "indicatorId": "ind_ea483c799a04",
       "formId": "acf_d731a851e3c6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_390b6b25b768b6c9058f30d6",
       "sourceFieldIds": [
        "acfld_b58de98f8583"
       ],
       "label": "情绪困扰",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月与指标对照同步回顾，汇总实际完成量。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1838365eabcd",
       "indicatorId": "ind_320bc349efeb",
       "formId": "acf_d731a851e3c6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_59c901943785881cd1401205",
       "sourceFieldIds": [
        "acfld_26b89f3efa48"
       ],
       "label": "用药应执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月与指标对照同步回顾，汇总实际完成量。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_1d87fdead9d0",
       "indicatorId": "ind_89600ab46023",
       "formId": "acf_d731a851e3c6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_a723f55b19978d125d4df167",
       "sourceFieldIds": [
        "acfld_26b89f3efa48"
       ],
       "label": "用药已执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月与指标对照同步回顾，汇总实际完成量。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_60e75627f2e0",
       "indicatorId": "ind_eebc13e78910",
       "formId": "acf_d731a851e3c6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_90d7ddbc9e554830667caa19",
       "sourceFieldIds": [
        "acfld_26b89f3efa48"
       ],
       "label": "用药确认遗漏次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月与指标对照同步回顾，汇总实际完成量。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_864405a67b9a",
       "indicatorId": "ind_88e6eea3fc7f",
       "formId": "acf_d731a851e3c6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_0c4fde600115511cf696120a",
       "sourceFieldIds": [
        "acfld_26b89f3efa48"
       ],
       "label": "用药未确认次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月与指标对照同步回顾，汇总实际完成量。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_55d692343ce6",
       "indicatorId": "ind_32456b6f3dd0",
       "formId": "acf_d731a851e3c6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_ac61ed5e7172a11e6d6b79d1",
       "sourceFieldIds": [
        "acfld_294358564e46"
       ],
       "label": "健康教育已核对项数",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "5",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "5",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月与指标对照同步回顾，汇总实际完成量。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_4bcb26bff604",
       "indicatorId": "ind_b8eb970fff19",
       "formId": "acf_d731a851e3c6",
       "templateId": "ast_0cd06a801400",
       "templateUseId": "aiu_td2_d93a1b2fd22e94c6eb0f46b5",
       "sourceFieldIds": [
        "acfld_95efe2127fd5"
       ],
       "label": "本人阶段感受",
       "type": "text",
       "definitionUnit": "",
       "unit": "",
       "options": [],
       "value": "记录更规律，精神状态较前改善",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual",
        "target"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "记录更规律，精神状态较前改善",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        },
        "target": {
         "label": "已有目标",
         "value": "规律记录，生活感受逐步改善",
         "unit": "",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月与指标对照同步回顾，汇总实际完成量。",
       "presentation": {},
       "occurrences": []
      }
     ]
    },
    {
     "id": "acf_04e5ae837ad9",
     "title": "阶段核心指标对照表",
     "direction": "睡眠管理",
     "formId": "acf_04e5ae837ad9",
     "templateId": "sleep_standard",
     "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
     "previewCount": 6,
     "fields": [
      {
       "fieldRefId": "iref_e6fa0e01bd78",
       "indicatorId": "ind_38f7c7e22faf",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_6f02f04e7cd018db3116ba4d",
       "sourceFieldIds": [
        "acfld_74f295ff6d54"
       ],
       "label": "体重",
       "type": "number",
       "definitionUnit": "kg",
       "unit": "kg",
       "options": [],
       "value": "71.4",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "71.4",
         "unit": "kg",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "72.5",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_f760fcb059d0",
       "indicatorId": "ind_c16431b1087a",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_2d17e91c16b9e9f5458cdf57",
       "sourceFieldIds": [
        "acfld_74f295ff6d54"
       ],
       "label": "BMI",
       "type": "number",
       "definitionUnit": "kg/m²",
       "unit": "kg/m²",
       "options": [],
       "value": "27.9",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "27.9",
         "unit": "kg/m²",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "28.3",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_6f85e247213b",
       "indicatorId": "ind_cd4bf59218d6",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_0161a2f81510565f55da6419",
       "sourceFieldIds": [
        "acfld_74f295ff6d54"
       ],
       "label": "腰围",
       "type": "number",
       "definitionUnit": "cm",
       "unit": "cm",
       "options": [],
       "value": "88",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "88",
         "unit": "cm",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "91",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_b4720ee94909",
       "indicatorId": "ind_a68bb6e79f3d",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_27970c27f826b8a833add488",
       "sourceFieldIds": [
        "acfld_f4a784fe1dcd"
       ],
       "label": "夜间睡眠时长",
       "type": "number",
       "definitionUnit": "小时/晚",
       "unit": "小时/晚",
       "options": [],
       "value": "6.8",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "6.8",
         "unit": "小时/晚",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "6",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_771b20bf0297",
       "indicatorId": "ind_abfdee91901b",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_7ab683a0c189979f9a828ce1",
       "sourceFieldIds": [
        "acfld_f4a784fe1dcd"
       ],
       "label": "入睡耗时",
       "type": "number",
       "definitionUnit": "分钟",
       "unit": "分钟",
       "options": [],
       "value": "20",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "20",
         "unit": "分钟",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5c7cfe0d2551",
       "indicatorId": "ind_43e4020c3e0a",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_ff8471ddaf55f69e6e4b5dc1",
       "sourceFieldIds": [
        "acfld_f4a784fe1dcd"
       ],
       "label": "作息规律",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "本周6天按约定时间就寝",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "本周6天按约定时间就寝",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5af34920ff13",
       "indicatorId": "ind_d827a6f87dcd",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_60f1253ecfa9cfbb9c9406e4",
       "sourceFieldIds": [
        "acfld_f4a784fe1dcd"
       ],
       "label": "日间困倦",
       "type": "text",
       "definitionUnit": "原记录单位",
       "unit": "天/周",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_e6c5d0e958f9",
       "indicatorId": "ind_cdfc97a18659",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_fd84e730c76975a84b60634f",
       "sourceFieldIds": [
        "acfld_13a800c99cfd"
       ],
       "label": "一般活动周总时长",
       "type": "number",
       "definitionUnit": "分钟/周",
       "unit": "分钟/周",
       "options": [],
       "value": "120",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "120",
         "unit": "分钟/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "90",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_99e363a63c9f",
       "indicatorId": "ind_f0bc632fddd5",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_7942f780c5cdfc8cf045f686",
       "sourceFieldIds": [
        "acfld_cba7e6c0f079"
       ],
       "label": "情绪低落",
       "type": "text",
       "definitionUnit": "天",
       "unit": "天",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_d832578f1943",
       "indicatorId": "ind_92dcf1b5cbdd",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_8f9fec2c3e3496037653e738",
       "sourceFieldIds": [
        "acfld_13a800c99cfd"
       ],
       "label": "抗阻活动频次",
       "type": "number",
       "definitionUnit": "次/周",
       "unit": "次/周",
       "options": [],
       "value": "2",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "2",
         "unit": "次/周",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": [],
       "previousValue": "1",
       "previousDate": "2026-09-21"
      },
      {
       "fieldRefId": "iref_4fa7baa02545",
       "indicatorId": "ind_82cb1425c740",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_d18710975bece0d5c4bb313d",
       "sourceFieldIds": [
        "acfld_cba7e6c0f079"
       ],
       "label": "兴趣下降",
       "type": "text",
       "definitionUnit": "天",
       "unit": "天",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "天",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_bee9cf804525",
       "indicatorId": "ind_25637606434d",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_d9b04eec944f4928b498f713",
       "sourceFieldIds": [
        "acfld_cba7e6c0f079"
       ],
       "label": "焦虑不安",
       "type": "text",
       "definitionUnit": "天",
       "unit": "天",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_41f4b8a52fbc",
       "indicatorId": "ind_dfc1b3db218c",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_b03386344f09c728440e2da1",
       "sourceFieldIds": [
        "acfld_cba7e6c0f079"
       ],
       "label": "易怒或缺乏耐心",
       "type": "text",
       "definitionUnit": "天",
       "unit": "天",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "天",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_098596f4b941",
       "indicatorId": "ind_01b5d01511a9",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_e0bf479c1892a7535c527f8d",
       "sourceFieldIds": [
        "acfld_cba7e6c0f079"
       ],
       "label": "精神疲乏",
       "type": "text",
       "definitionUnit": "天",
       "unit": "天",
       "options": [],
       "value": "1",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "1",
         "unit": "天",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_2a5a7854822d",
       "indicatorId": "ind_d489fe140336",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_d1de080e2ae51f91be71cbe1",
       "sourceFieldIds": [
        "acfld_cba7e6c0f079"
       ],
       "label": "注意力困难",
       "type": "text",
       "definitionUnit": "天",
       "unit": "天",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "天",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_33d88ce86b49",
       "indicatorId": "ind_320bc349efeb",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_0304e1206439b9f3dac7bd52",
       "sourceFieldIds": [
        "acfld_ab31d0aedfa6"
       ],
       "label": "用药应执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0b8dfe8591f8",
       "indicatorId": "ind_89600ab46023",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_29367bc4594e9051017c44be",
       "sourceFieldIds": [
        "acfld_ab31d0aedfa6"
       ],
       "label": "用药已执行次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "7",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "7",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_5f53b0e06ac3",
       "indicatorId": "ind_eebc13e78910",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_d014c9e821d9166b8c60e2cf",
       "sourceFieldIds": [
        "acfld_ab31d0aedfa6"
       ],
       "label": "用药确认遗漏次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_0937c63b55ef",
       "indicatorId": "ind_88e6eea3fc7f",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_46816ae3061b89071d73cf41",
       "sourceFieldIds": [
        "acfld_ab31d0aedfa6"
       ],
       "label": "用药未确认次数",
       "type": "number",
       "definitionUnit": "次",
       "unit": "次",
       "options": [],
       "value": "0",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "0",
         "unit": "次",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      },
      {
       "fieldRefId": "iref_a764bb0a75ae",
       "indicatorId": "ind_b8eb970fff19",
       "formId": "acf_04e5ae837ad9",
       "templateId": "sleep_standard",
       "templateUseId": "aiu_td2_69a4b6cca7b1b087d0098ac8",
       "sourceFieldIds": [
        "acfld_8f1c32aee6c4"
       ],
       "label": "本人阶段感受",
       "type": "text",
       "definitionUnit": "分",
       "unit": "分",
       "options": [],
       "value": "记录更规律，精神状态较前改善",
       "date": "2026-10-22",
       "source": "本人既有记录",
       "rules": [],
       "recordRoles": [
        "actual"
       ],
       "supplementDefinitions": [],
       "roles": {
        "actual": {
         "label": "本期记录",
         "value": "记录更规律，精神状态较前改善",
         "unit": "分",
         "date": "2026-10-22",
         "supplements": []
        }
       },
       "supplements": [],
       "frequency": "频次 建议每3个月汇总；情绪均回顾近14日，其余保持相同周期和单位，已有量表按原工具比较。",
       "presentation": {},
       "occurrences": []
      }
     ]
    }
   ]
  }
 ]
};
