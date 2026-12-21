// Field list extracted from the supplied workbook. source.nonemptyRow counts nonempty rows.
const patientHistoryRows = [
  {label:'本次最想解决的问题', indicator:'ind_adb053a2c98beccafff79c6c'},
  {label:'既往史 / 已明确诊断', indicator:'ind_51b10a63a60b'},
  {label:'家族史', property:'familyHistory'},
  {label:'过敏史', property:'allergies'},
  {label:'手术 / 住院史', property:'surgeryHospitalHistory'},
  {label:'长期用药 / 保健品', property:'longTermMedication'}
];

export const baselineHistoryGroup = '健康诉求与病史';
export const baselineRequestIndicator = patientHistoryRows[0].indicator;
export const baselineRequestLabel = patientHistoryRows[0].label;

export function baselinePatientHistoryFields(fields, patient, fallback = fields) {
  return patientHistoryRows.map(row => {
    const field = row.indicator && (fields.find(item => item.indicatorId === row.indicator)
      || fallback.find(item => item.indicatorId === row.indicator));
    return field ? {...field, label:row.label}
      : {id:row.label, label:row.label, displayOnly:true, value:patient?.[row.property] || '—'};
  });
}

export default {
  "sourceUrl": "https://my.feishu.cn/sheets/DtOGsiF7DhlkQit3NwJc8kwIn4g?sheet=OlCFlh",
  "request": {
    "id": "excel_7644ace4c93e",
    "label": "本人最希望改善的内容",
    "unit": "",
    "type": "textarea",
    "options": [],
    "source": {
      "sheet": "客户建档（客户详情）",
      "nonemptyRow": 17,
      "column": 4,
      "field": "本次最想解决的问题"
    }
  },
  "focus": [
    {
      "id": "excel_f7a5315a2619",
      "label": "诉求影响日常天数",
      "unit": "",
      "type": "number",
      "options": [],
      "source": {
        "sheet": "客户建档（客户详情）",
        "nonemptyRow": 20,
        "column": 2,
        "field": "诉求影响日常天数"
      }
    },
    {
      "id": "excel_3148f125352c",
      "label": "近期不适",
      "unit": "",
      "type": "text",
      "options": [],
      "source": {
        "sheet": "客户建档（客户详情）",
        "nonemptyRow": 21,
        "column": 2,
        "field": "近期不适"
      }
    }
  ],
  "common": [
    {
      "id": "excel_140d0ff0a196",
      "label": "身高",
      "unit": "",
      "type": "number",
      "options": [],
      "source": {
        "sheet": "客户建档（客户详情）",
        "nonemptyRow": 22,
        "column": 2,
        "field": "身高"
      }
    },
    {
      "id": "excel_1c004f7a5f06",
      "label": "体重",
      "unit": "",
      "type": "number",
      "options": [],
      "source": {
        "sheet": "客户建档（客户详情）",
        "nonemptyRow": 24,
        "column": 2,
        "field": "体重"
      }
    }
  ],
  "directions": [
    {
      "id": "bp",
      "name": "高血压",
      "fields": [
        {
          "id": "excel_0073adc15093",
          "label": "家庭血压 高压",
          "unit": "mmHg",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "高血压病种+标案（执行计划）+随访计划",
            "nonemptyRow": 23,
            "column": 2,
            "field": "家庭血压 高压"
          }
        },
        {
          "id": "excel_c5cbe6480078",
          "label": "家庭血压 低压",
          "unit": "mmHg",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "高血压病种+标案（执行计划）+随访计划",
            "nonemptyRow": 24,
            "column": 2,
            "field": "家庭血压 低压"
          }
        },
        {
          "id": "excel_a88432fbbf34",
          "label": "心率",
          "unit": "次/分",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "高血压病种+标案（执行计划）+随访计划",
            "nonemptyRow": 25,
            "column": 2,
            "field": "心率 "
          }
        },
        {
          "id": "excel_1269ae5a3698",
          "label": "腰围",
          "unit": "cm",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "高血压病种+标案（执行计划）+随访计划",
            "nonemptyRow": 26,
            "column": 2,
            "field": "腰围"
          }
        },
        {
          "id": "excel_d1213a40a7a8",
          "label": "食盐",
          "unit": "g/日",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "高血压病种+标案（执行计划）+随访计划",
            "nonemptyRow": 27,
            "column": 2,
            "field": "食盐 "
          }
        },
        {
          "id": "excel_88501af7991f",
          "label": "活动",
          "unit": "分钟/周",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "高血压病种+标案（执行计划）+随访计划",
            "nonemptyRow": 28,
            "column": 2,
            "field": "活动"
          }
        }
      ],
      "classification": {
        "id": "excel_1cfda15d7009",
        "label": "已有高血压分级",
        "unit": "",
        "type": "select",
        "options": [
          "1级",
          "2级",
          "3级"
        ],
        "source": {
          "sheet": "高血压病种+标案（执行计划）+随访计划",
          "nonemptyRow": 6,
          "column": 2,
          "field": "风险等级（单选）"
        }
      }
    },
    {
      "id": "t2dm",
      "name": "2型糖尿病",
      "fields": [
        {
          "id": "excel_0074741e69b8",
          "label": "已确诊2型糖尿病",
          "unit": "",
          "type": "select",
          "options": [
            "是",
            "否"
          ],
          "source": {
            "sheet": "2型糖尿病病种+标案（执行计划）+随访计划",
            "nonemptyRow": 4,
            "column": 2,
            "field": "已确诊 2 型糖尿病"
          }
        },
        {
          "id": "excel_0881487c9c40",
          "label": "空腹血糖",
          "unit": "",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "2型糖尿病病种+标案（执行计划）+随访计划",
            "nonemptyRow": 19,
            "column": 2,
            "field": "空腹血糖 "
          }
        },
        {
          "id": "excel_c1b3c34e37a3",
          "label": "餐后血糖",
          "unit": "",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "2型糖尿病病种+标案（执行计划）+随访计划",
            "nonemptyRow": 20,
            "column": 2,
            "field": "餐后血糖 "
          }
        },
        {
          "id": "excel_1ae535d76bec",
          "label": "HbA1c",
          "unit": "",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "2型糖尿病病种+标案（执行计划）+随访计划",
            "nonemptyRow": 7,
            "column": 2,
            "field": "HbA1c"
          }
        },
        {
          "id": "excel_2433a030a9f9",
          "label": "腰围",
          "unit": "",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "2型糖尿病病种+标案（执行计划）+随访计划",
            "nonemptyRow": 23,
            "column": 2,
            "field": "腰围"
          }
        },
        {
          "id": "excel_0dbacfbabd14",
          "label": "低血糖",
          "unit": "次",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "2型糖尿病病种+标案（执行计划）+随访计划",
            "nonemptyRow": 37,
            "column": 2,
            "field": "低血糖 "
          }
        }
      ]
    },
    {
      "id": "dyslipidemia",
      "name": "血脂异常",
      "fields": [
        {
          "id": "excel_62abccf87807",
          "label": "总胆固醇",
          "unit": "",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "血脂异常病种标案+（执行计划）+随访计划",
            "nonemptyRow": 5,
            "column": 2,
            "field": "总胆固醇"
          }
        },
        {
          "id": "excel_7af673ed3da8",
          "label": "甘油三酯",
          "unit": "",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "血脂异常病种标案+（执行计划）+随访计划",
            "nonemptyRow": 19,
            "column": 2,
            "field": "甘油三酯"
          }
        },
        {
          "id": "excel_0ba15aa4a2e6",
          "label": "LDL-C",
          "unit": "",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "血脂异常病种标案+（执行计划）+随访计划",
            "nonemptyRow": 6,
            "column": 2,
            "field": "LDL-C"
          }
        },
        {
          "id": "excel_84c074c9c5f7",
          "label": "HDL-C",
          "unit": "",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "血脂异常病种标案+（执行计划）+随访计划",
            "nonemptyRow": 7,
            "column": 2,
            "field": "HDL-C "
          }
        },
        {
          "id": "excel_8e85fa4f5d13",
          "label": "ASCVD已确诊",
          "unit": "",
          "type": "select",
          "options": [
            "是",
            "否",
            "未明确"
          ],
          "source": {
            "sheet": "血脂异常病种标案+（执行计划）+随访计划",
            "nonemptyRow": 4,
            "column": 2,
            "field": "ASCVD已确诊"
          }
        }
      ],
      "classification": {
        "id": "excel_ce2975e459a2",
        "label": "已有血脂异常风险评估",
        "unit": "",
        "type": "select",
        "options": [
          "低危",
          "中危",
          "高危",
          "极高危",
          "超高危"
        ],
        "source": {
          "sheet": "血脂异常病种标案+（执行计划）+随访计划",
          "nonemptyRow": 11,
          "column": 2,
          "field": "血脂异常风险评估"
        }
      }
    },
    {
      "id": "hyperuricemia",
      "name": "高尿酸与痛风",
      "fields": [
        {
          "id": "excel_3bd312ab6857",
          "label": "非同日空腹血尿酸",
          "unit": "",
          "type": "text",
          "options": [],
          "source": {
            "sheet": "高尿酸与痛风病种+（执行计划）+随访计划",
            "nonemptyRow": 4,
            "column": 2,
            "field": "非同日空腹血尿酸 "
          }
        },
        {
          "id": "excel_1ff9b935734a",
          "label": "部位",
          "unit": "",
          "type": "text",
          "options": [],
          "source": {
            "sheet": "高尿酸与痛风病种+（执行计划）+随访计划",
            "nonemptyRow": 5,
            "column": 2,
            "field": "部位"
          }
        },
        {
          "id": "excel_e1422c81b3cf",
          "label": "发作日期",
          "unit": "",
          "type": "date",
          "options": [],
          "source": {
            "sheet": "高尿酸与痛风病种+（执行计划）+随访计划",
            "nonemptyRow": 6,
            "column": 2,
            "field": "发作日期 "
          }
        },
        {
          "id": "excel_4488c0bf22cf",
          "label": "症状",
          "unit": "",
          "type": "multiselect",
          "options": [
            "红",
            "肿",
            "热",
            "痛"
          ],
          "source": {
            "sheet": "高尿酸与痛风病种+（执行计划）+随访计划",
            "nonemptyRow": 7,
            "column": 2,
            "field": "症状"
          }
        },
        {
          "id": "excel_b406fa537c95",
          "label": "已有痛风诊断",
          "unit": "",
          "type": "select",
          "options": [
            "是",
            "否"
          ],
          "source": {
            "sheet": "高尿酸与痛风病种+（执行计划）+随访计划",
            "nonemptyRow": 8,
            "column": 2,
            "field": "已有痛风诊断　"
          }
        },
        {
          "id": "excel_406c6098bd55",
          "label": "痛风石",
          "unit": "",
          "type": "select",
          "options": [
            "是",
            "否"
          ],
          "source": {
            "sheet": "高尿酸与痛风病种+（执行计划）+随访计划",
            "nonemptyRow": 12,
            "column": 2,
            "field": "痛风石"
          }
        }
      ],
      "classification": {
        "id": "excel_70eb4f93b10b",
        "label": "已有分型结论",
        "unit": "",
        "type": "select",
        "options": [
          "无症状高尿酸血症",
          "急性痛风就医期间生活支持",
          "痛风间歇期",
          "慢性痛风性关节炎期"
        ],
        "source": {
          "sheet": "高尿酸与痛风病种+（执行计划）+随访计划",
          "nonemptyRow": 14,
          "column": 2,
          "field": "分型结论"
        }
      }
    },
    {
      "id": "hcy",
      "name": "同型半胱氨酸升高",
      "fields": [
        {
          "id": "excel_8909907a07fd",
          "label": "成人 tHcy",
          "unit": "μmol/L",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "同型半胱氨酸升高病种+（执行计划）+随访计划",
            "nonemptyRow": 4,
            "column": 2,
            "field": "成人 tHcy"
          }
        }
      ],
      "classification": {
        "id": "excel_c888380370ea",
        "label": "已有HCY升高程度",
        "unit": "",
        "type": "select",
        "options": [
          "轻度",
          "中度",
          "重度"
        ],
        "source": {
          "sheet": "同型半胱氨酸升高病种+（执行计划）+随访计划",
          "nonemptyRow": 5,
          "column": 2,
          "field": "结论 "
        }
      }
    },
    {
      "id": "weight",
      "name": "体重管理",
      "fields": [
        {
          "id": "excel_d605b325eff2",
          "label": "BMI",
          "unit": "kg/m²",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "体重管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 5,
            "column": 2,
            "field": "BMI "
          }
        },
        {
          "id": "excel_b1e35b284e13",
          "label": "腰围",
          "unit": "cm",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "体重管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 6,
            "column": 2,
            "field": "腰围 "
          }
        },
        {
          "id": "excel_ce894be2b44a",
          "label": "已有共病或生活限制",
          "unit": "",
          "type": "text",
          "options": [],
          "source": {
            "sheet": "体重管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 7,
            "column": 2,
            "field": "已有共病或生活限制 "
          }
        }
      ]
    },
    {
      "id": "sleep",
      "name": "睡眠管理",
      "fields": [
        {
          "id": "excel_1f4afb570e3d",
          "label": "睡眠",
          "unit": "小时/晚",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "睡眠管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 4,
            "column": 2,
            "field": "睡眠 "
          }
        },
        {
          "id": "excel_9ed09679b071",
          "label": "入睡",
          "unit": "分钟",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "睡眠管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 5,
            "column": 2,
            "field": "入睡 "
          }
        },
        {
          "id": "excel_ffe3abfac662",
          "label": "夜醒",
          "unit": "次/晚",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "睡眠管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 6,
            "column": 2,
            "field": "夜醒 "
          }
        },
        {
          "id": "excel_850b93a5e17e",
          "label": "日间困倦",
          "unit": "天/周",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "睡眠管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 7,
            "column": 2,
            "field": "日间困倦 "
          }
        },
        {
          "id": "excel_3e2944001dfe",
          "label": "规律作息",
          "unit": "天/周",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "睡眠管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 8,
            "column": 2,
            "field": "规律作息 "
          }
        }
      ]
    },
    {
      "id": "pain",
      "name": "疼痛管理",
      "fields": [
        {
          "id": "excel_9f3698efccad",
          "label": "最想改善的部位",
          "unit": "",
          "type": "text",
          "options": [],
          "source": {
            "sheet": "疼痛管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 4,
            "column": 2,
            "field": "最想改善的部位 ____"
          }
        },
        {
          "id": "excel_b57bc4ce969a",
          "label": "近7日最痛",
          "unit": "分（0～10）",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "疼痛管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 5,
            "column": 2,
            "field": "近 7 日最痛 ____ 分（0～10）"
          }
        },
        {
          "id": "excel_13526dd741b2",
          "label": "最受影响的活动",
          "unit": "",
          "type": "text",
          "options": [],
          "source": {
            "sheet": "疼痛管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 6,
            "column": 2,
            "field": "最受影响的活动 ____"
          }
        },
        {
          "id": "excel_b58fbe0becf2",
          "label": "疼痛",
          "unit": "天/近7日",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "疼痛管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 7,
            "column": 2,
            "field": "疼痛 ____ 天/近 7 日"
          }
        },
        {
          "id": "excel_8bd7cc0dd845",
          "label": "间歇发作",
          "unit": "次/日",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "疼痛管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 8,
            "column": 2,
            "field": "间歇发作 ____ 次/日　"
          }
        },
        {
          "id": "excel_63e4ff006009",
          "label": "每次",
          "unit": "分钟",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "疼痛管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 9,
            "column": 2,
            "field": "每次 ____ 分钟"
          }
        },
        {
          "id": "excel_8eb1db2a6bf1",
          "label": "活动受影响",
          "unit": "天",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "疼痛管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 10,
            "column": 2,
            "field": "活动受影响 ____ 天　"
          }
        },
        {
          "id": "excel_6cafc488af6c",
          "label": "睡眠受影响",
          "unit": "晚",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "疼痛管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 11,
            "column": 2,
            "field": "睡眠受影响 ____ 晚"
          }
        }
      ]
    },
    {
      "id": "constitution",
      "name": "体质管理",
      "fields": [
        {
          "id": "excel_f0b68f8d0cb0",
          "label": "评估报告ID",
          "unit": "",
          "type": "text",
          "options": [],
          "source": {
            "sheet": "体质管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 4,
            "column": 2,
            "field": "评估报告ID"
          }
        },
        {
          "id": "excel_b2e9944e376d",
          "label": "评估时间",
          "unit": "",
          "type": "datetime",
          "options": [],
          "source": {
            "sheet": "体质管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 5,
            "column": 2,
            "field": "评估时间"
          }
        },
        {
          "id": "excel_d9a84fc93f09",
          "label": "报告审核人",
          "unit": "",
          "type": "text",
          "options": [],
          "source": {
            "sheet": "体质管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 7,
            "column": 2,
            "field": "报告审核人"
          }
        },
        {
          "id": "excel_10d1fb78ca00",
          "label": "审核时间",
          "unit": "",
          "type": "datetime",
          "options": [],
          "source": {
            "sheet": "体质管理（病种+（执行计划）+随访计划",
            "nonemptyRow": 8,
            "column": 2,
            "field": "审核时间"
          }
        }
      ],
      "classification": {
        "id": "excel_0ecee6972828",
        "label": "已有体质评估结论",
        "unit": "",
        "type": "select",
        "options": [
          "平和质",
          "气虚质",
          "阳虚质",
          "阴虚质",
          "痰湿质",
          "湿热质",
          "血瘀质",
          "气郁质",
          "特禀质"
        ],
        "source": {
          "sheet": "体质管理（病种+（执行计划）+随访计划",
          "nonemptyRow": 6,
          "column": 2,
          "field": "评估结论"
        }
      }
    },
    {
      "id": "general",
      "name": "亚健康",
      "fields": [
        {
          "id": "excel_dfb98649c1cf",
          "label": "优先事项",
          "unit": "",
          "type": "select",
          "options": [
            "饮食",
            "睡眠",
            "吸烟",
            "饮酒"
          ],
          "source": {
            "sheet": "亚健康（病种+（执行计划）+随访计划",
            "nonemptyRow": 4,
            "column": 2,
            "field": "优先事项"
          }
        },
        {
          "id": "excel_51c8bffd1fea",
          "label": "约定量",
          "unit": "分钟",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "亚健康（病种+（执行计划）+随访计划",
            "nonemptyRow": 5,
            "column": 2,
            "field": "约定量 "
          }
        },
        {
          "id": "excel_6c0e4b58deee",
          "label": "实际量",
          "unit": "次/晚",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "亚健康（病种+（执行计划）+随访计划",
            "nonemptyRow": 6,
            "column": 2,
            "field": "实际量 _"
          }
        },
        {
          "id": "excel_710fad7f59e1",
          "label": "腰围",
          "unit": "",
          "type": "number",
          "options": [],
          "source": {
            "sheet": "亚健康（病种+（执行计划）+随访计划",
            "nonemptyRow": 8,
            "column": 2,
            "field": "腰围"
          }
        },
        {
          "id": "excel_20768810179e",
          "label": "血压",
          "unit": "",
          "type": "text",
          "options": [],
          "source": {
            "sheet": "亚健康（病种+（执行计划）+随访计划",
            "nonemptyRow": 9,
            "column": 2,
            "field": "血压"
          }
        }
      ]
    }
  ]
};
