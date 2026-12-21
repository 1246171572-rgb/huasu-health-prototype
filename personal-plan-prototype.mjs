import {healthFieldHtmlAttributes,healthFieldDefinition} from './health-field-contract.mjs';
// Shared fixed prototype content. Rendering only: no initialization, writes, requests, timers or subscriptions.
import {PATIENT_FULL_CASE} from './patient-full-case-data.mjs?v=20261106-fullcase3';
export const PERSONAL_PLAN_PROTOTYPE = {
  "patientId": "mobile-diabetes-preview",
  "patientName": "李淑芬",
  "title": "30天生活方式管理方案",
  "goal": "按已有安排记录血糖，规律进餐，持续记录活动、睡眠与感受",
  "version": 2,
  "author": "陈晓敏",
  "date": "2026-10-26",
  "start": "2026-10-01",
  "end": "2026-10-30",
  "frequency": "每周三随访一次，下次10月28日",
  "review": "2026-10-28",
  "templateName": "2型糖尿病标案 · 体重与睡眠共管",
  "sections": [
    {
      "id": "03",
      "title": "风险等级与管理安排",
      "arrangement": "本阶段以规律进餐、持续记录和逐步改善生活习惯为重点，每周三与健康管理师回顾一次。",
      "forms": [
        {
          "id": "acf_66c80b3d7651",
          "title": "管理类别与本阶段安排表",
          "fields": [
            {
              "fieldRefId": "iref_75840c6445e8",
              "indicatorId": "ind_38f7c7e22faf",
              "label": "体重",
              "unit": "kg",
              "sourceUnit": "kg",
              "value": "71.4",
              "target": {
                "label": "本阶段体重目标（kg）",
                "unit": "kg",
                "value": "71.0"
              }
            },
            {
              "fieldRefId": "iref_dc5ca052f473",
              "indicatorId": "ind_fe1dcc33f84b",
              "label": "体重管理类别",
              "unit": "",
              "sourceUnit": "",
              "value": "常规管理"
            }
          ]
        }
      ]
    },
    {
      "id": "04",
      "title": "生活干预",
      "arrangement": "按已有安排规律进餐，记录每日食物份量；22:30准备休息，06:30起床，持续记录睡眠与本人感受。",
      "forms": [
        {
          "id": "acf_2a7f3f4d1be8",
          "title": "饮食营养与食品安全记录表",
          "fields": [
            {
              "fieldRefId": "iref_49a6ec9ae63f",
              "indicatorId": "ind_1b29c014d51f",
              "label": "食盐摄入量",
              "unit": "g/日",
              "sourceUnit": "g/日",
              "value": "5"
            },
            {
              "fieldRefId": "iref_b08707f4f7ea",
              "indicatorId": "ind_4e866426cba5",
              "label": "烹调油摄入量",
              "unit": "g/日",
              "sourceUnit": "g/日",
              "value": "25"
            },
            {
              "fieldRefId": "iref_59d0dc8fd95d",
              "indicatorId": "ind_3ae59684d803",
              "label": "蔬菜摄入量",
              "unit": "g/日",
              "sourceUnit": "g/日",
              "value": "400"
            },
            {
              "fieldRefId": "iref_0943308c2f87",
              "indicatorId": "ind_79dc68ad64a6",
              "label": "水果摄入量",
              "unit": "g/日",
              "sourceUnit": "g/日",
              "value": "150"
            },
            {
              "fieldRefId": "iref_cb70e42ec45d",
              "indicatorId": "ind_8e7ebe793bea",
              "label": "深色蔬菜摄入量",
              "unit": "g/日",
              "sourceUnit": "g/日",
              "value": "200"
            },
            {
              "fieldRefId": "iref_f6ed1ac8835f",
              "indicatorId": "ind_85d2f45f9c2f",
              "label": "薯类摄入量",
              "unit": "g/日",
              "sourceUnit": "g/日",
              "value": "75"
            },
            {
              "fieldRefId": "iref_caa5b9599ce7",
              "indicatorId": "ind_71831a660bad",
              "label": "坚果摄入量",
              "unit": "g/日",
              "sourceUnit": "g/日",
              "value": "10"
            },
            {
              "fieldRefId": "iref_0bf54cdb2298",
              "indicatorId": "ind_679f5bbb142a",
              "label": "饮食习惯",
              "unit": "",
              "sourceUnit": "",
              "value": "荤素均衡"
            },
            {
              "fieldRefId": "iref_5bf1ec1d383e",
              "indicatorId": "ind_b6aebc9f88bd",
              "label": "食品安全情况",
              "unit": "",
              "sourceUnit": "",
              "value": "生熟分开，充分加热"
            }
          ]
        },
        {
          "id": "acf_4702812e46e0",
          "title": "睡眠与作息记录表",
          "fields": [
            {
              "fieldRefId": "iref_e1d950ca9a29",
              "indicatorId": "ind_c044e3f6fc7f",
              "label": "就寝时刻",
              "unit": "",
              "sourceUnit": "",
              "value": "22:30"
            },
            {
              "fieldRefId": "iref_01439ca9d793",
              "indicatorId": "ind_59182228096c",
              "label": "起床时刻",
              "unit": "",
              "sourceUnit": "",
              "value": "06:30"
            },
            {
              "fieldRefId": "iref_ebcc81b66f66",
              "indicatorId": "ind_a68bb6e79f3d",
              "label": "夜间睡眠时长",
              "unit": "小时/晚",
              "sourceUnit": "小时/晚",
              "value": "6.8"
            }
          ]
        },
        {
          "id": "acf_548989a0fc1a",
          "title": "吸烟与饮酒记录表",
          "fields": [
            {
              "fieldRefId": "iref_3053f1ed2321",
              "indicatorId": "ind_ad8d94f5a1e2",
              "label": "日吸烟量",
              "unit": "支/日",
              "sourceUnit": "支/日",
              "value": "0"
            },
            {
              "fieldRefId": "iref_e8fdd3534578",
              "indicatorId": "ind_db226dbef494",
              "label": "二手烟暴露",
              "unit": "天/周",
              "sourceUnit": "天/周",
              "value": "0"
            }
          ]
        }
      ]
    },
    {
      "id": "05",
      "title": "运动干预",
      "arrangement": "沿用本人已有适宜活动及抗阻活动安排，记录每周时长、频次和实际感受。",
      "forms": [
        {
          "id": "acf_504c602204dd",
          "title": "一般身体活动记录表",
          "fields": [
            {
              "fieldRefId": "iref_85f58ddd6ca3",
              "indicatorId": "ind_618c23c0775e",
              "label": "主动锻炼习惯",
              "unit": "",
              "sourceUnit": "",
              "value": "每周一次以上"
            },
            {
              "fieldRefId": "iref_6f6d03443fb7",
              "indicatorId": "ind_cdfc97a18659",
              "label": "一般活动周总时长",
              "unit": "分钟/周",
              "sourceUnit": "分钟/周",
              "value": "120"
            },
            {
              "fieldRefId": "iref_d930bfd2eb16",
              "indicatorId": "ind_077737864e45",
              "label": "活动费力感受",
              "unit": "",
              "sourceUnit": "",
              "value": "可以正常交谈"
            },
            {
              "fieldRefId": "iref_a3b6f618ce2a",
              "indicatorId": "ind_2bbb28046eaa",
              "label": "本人不适",
              "unit": "",
              "sourceUnit": "",
              "value": "无"
            }
          ]
        },
        {
          "id": "acf_b63df9ddf28a",
          "title": "已有适宜抗阻活动记录表",
          "fields": [
            {
              "fieldRefId": "iref_eceab2af032c",
              "indicatorId": "ind_bfcc986ba21d",
              "label": "抗阻活动项目",
              "unit": "",
              "sourceUnit": "",
              "value": "已有弹力带练习"
            },
            {
              "fieldRefId": "iref_9b74adf69a7f",
              "indicatorId": "ind_5eee8bb0a514",
              "label": "抗阻活动器械",
              "unit": "",
              "sourceUnit": "",
              "value": "弹力带"
            },
            {
              "fieldRefId": "iref_051be25e8ce9",
              "indicatorId": "ind_92dcf1b5cbdd",
              "label": "抗阻活动频次",
              "unit": "次/周",
              "sourceUnit": "次/周",
              "value": "2"
            },
            {
              "fieldRefId": "iref_309f9495b5b4",
              "indicatorId": "ind_3bcfb7796158",
              "label": "抗阻活动实际负荷",
              "unit": "",
              "sourceUnit": "",
              "value": "沿用已有轻阻力安排"
            }
          ]
        }
      ]
    },
    {
      "id": "06",
      "title": "心理支持",
      "arrangement": "每周与家人朋友保持联系，参与熟悉的社会活动；有需要时与真人心理咨询师沟通。",
      "forms": [
        {
          "id": "acf_6049cdaff9cf",
          "title": "心理与家人社会支持记录表",
          "fields": [
            {
              "fieldRefId": "iref_25969836dc3e",
              "indicatorId": "ind_540394b31b68",
              "label": "主要心理困扰",
              "unit": "",
              "sourceUnit": "",
              "value": "偶尔担心难以坚持记录"
            },
            {
              "fieldRefId": "iref_fbfbece7e827",
              "indicatorId": "ind_7a41da4659cb",
              "label": "家人朋友支持频次",
              "unit": "次/周",
              "sourceUnit": "次/周",
              "value": "3"
            },
            {
              "fieldRefId": "iref_386cd981659b",
              "indicatorId": "ind_c437cf7887f9",
              "label": "社会活动频次",
              "unit": "次/周",
              "sourceUnit": "次/周",
              "value": "2"
            },
            {
              "fieldRefId": "iref_dacfff188a1c",
              "indicatorId": "ind_09af2566ce59",
              "label": "真人心理咨询参与次数",
              "unit": "次",
              "sourceUnit": "次",
              "value": "1"
            }
          ]
        }
      ]
    },
    {
      "id": "07",
      "title": "调理支持和服务组合",
      "arrangement": "参与已选非医疗养生活动，每次记录参与时长及本人感受。",
      "forms": [
        {
          "id": "acf_685e18b33547",
          "title": "一般养生及已选服务记录表",
          "fields": [
            {
              "fieldRefId": "iref_2a974dca95c3",
              "indicatorId": "ind_762e42bda873",
              "label": "非医疗养生活动频次",
              "unit": "次",
              "sourceUnit": "原记录单位",
              "value": "2"
            },
            {
              "fieldRefId": "iref_0f7039d7ce98",
              "indicatorId": "ind_094a5b72e3ee",
              "label": "非医疗养生活动每次时长",
              "unit": "分钟",
              "sourceUnit": "原记录单位",
              "value": "20"
            },
            {
              "fieldRefId": "iref_47fc086c6b80",
              "indicatorId": "ind_2bbb28046eaa",
              "label": "本人不适",
              "unit": "",
              "sourceUnit": "",
              "value": "无"
            }
          ]
        }
      ]
    },
    {
      "id": "08",
      "title": "用药提醒",
      "arrangement": "每天08:00按已有用药安排提醒，不改变原药物、规格或用量。",
      "forms": [
        {
          "id": "acf_5b775d4faa98",
          "title": "已有用药及提醒执行记录表",
          "fields": [
            {
              "fieldRefId": "iref_079458d5cae7",
              "indicatorId": "ind_988ba79c4c8e",
              "label": "已有药物名称",
              "unit": "",
              "sourceUnit": "",
              "value": "按本人已有用药清单"
            },
            {
              "fieldRefId": "iref_218089ad2f2b",
              "indicatorId": "ind_0ecbf2c2c66b",
              "label": "已有药物规格",
              "unit": "",
              "sourceUnit": "",
              "value": "沿用已有药盒标注"
            },
            {
              "fieldRefId": "iref_e905d390588d",
              "indicatorId": "ind_8a7e8c4e4759",
              "label": "已有用药每日次数",
              "unit": "次",
              "sourceUnit": "次",
              "value": "1"
            },
            {
              "fieldRefId": "iref_17577900bd14",
              "indicatorId": "ind_43574f1b1f51",
              "label": "用药执行困难原因",
              "unit": "",
              "sourceUnit": "",
              "value": "遗忘"
            }
          ]
        }
      ]
    },
    {
      "id": "09",
      "title": "健康教育",
      "arrangement": "本周学习饮食记录与规律作息，和健康管理师核对是否掌握记录方法。",
      "forms": [
        {
          "id": "acf_dd9b6c95df63",
          "title": "健康教育与技能掌握记录表",
          "fields": [
            {
              "fieldRefId": "iref_35e28a85d667",
              "indicatorId": "ind_e0e384e3ddff",
              "label": "健康教育主题",
              "unit": "",
              "sourceUnit": "",
              "value": "饮食记录与规律作息"
            },
            {
              "fieldRefId": "iref_95b8dd5836bb",
              "indicatorId": "ind_0eeda56018c5",
              "label": "健康教育形式",
              "unit": "",
              "sourceUnit": "",
              "value": "线上教育"
            },
            {
              "fieldRefId": "iref_84b2aa0a5032",
              "indicatorId": "ind_35f537d1923c",
              "label": "健康知识或技能掌握情况",
              "unit": "",
              "sourceUnit": "",
              "value": "会记录，需巩固份量估计"
            },
            {
              "fieldRefId": "iref_ebc5078e70e5",
              "indicatorId": "ind_7319e7397213",
              "label": "本人健康教育参与次数",
              "unit": "次",
              "sourceUnit": "次",
              "value": "2"
            }
          ]
        }
      ]
    }
  ]
};

const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export function renderPersonalPlanPrototype(){
 const p={...PATIENT_FULL_CASE,sections:PATIENT_FULL_CASE.chapters.map(c=>({...c,arrangement:c.summary,forms:c.groups.map(g=>({...g,id:g.formId}))}))},e=escapeHtml;
 const display=value=>Array.isArray(value)?value.join('、'):String(value??'');
 const row=(field,formId,role='actual',child='')=>'<div class="ppp-field" '+healthFieldHtmlAttributes({...field,contractLabel:healthFieldDefinition(field)?.label,supplementId:child&&!child.startsWith('occurrence:')?child:undefined},role,'PATIENT_FULL_CASE.chapters.groups.fields.roles')+' data-archive-form="'+e(formId)+'" data-archive-field="'+e(field.fieldRefId)+'" data-indicator-id="'+e(field.indicatorId)+'" data-field-unit="'+e(field.definitionUnit??field.unit)+'" data-record-unit="'+e(field.unit)+'" data-field-role="'+e(role)+'"'+(child?' data-supplement-id="'+e(child)+'"':' data-full-case-field="'+e(field.fieldRefId)+'"')+'><dt>'+e(field.label)+(role==='target'?' · 已有目标':'')+'</dt><dd>'+e(display(field.value))+(field.unit&&/^[-+]?\d+(?:\.\d+)?$/.test(display(field.value))?'<small>'+e(field.unit)+'</small>':'')+'<small>'+e(field.date||'')+'</small></dd></div>';
 const content=(field,formId)=>Object.entries(field.roles).map(([role,entry])=>row({...field,...entry},formId,role)+(entry.supplements||[]).map(s=>row({...field,...s,definitionUnit:s.unit,label:field.label+' · '+s.label},formId,role,s.id)).join('')).join('')+(field.occurrences||[]).map(item=>row({...field,value:item.value,label:field.label+' · '+item.label},formId,'actual','occurrence:'+item.id)).join('')+(field.originalValue!==undefined?'<p class="ppp-original">'+e(field.label)+'原记录：'+e(field.originalValue)+e(field.originalUnit)+'</p>':'')+(field.previousValue!==undefined?row({...field,label:field.label+' · 上阶段',value:field.previousValue,date:field.previousDate},formId,'previous'):'');
 return '<article class="personal-plan-prototype" data-plan-patient="'+p.patientId+'"><header class="ppp-header"><div class="ppp-overline">'+e(p.patientName)+'的个人方案<span>已确认 · V'+e(p.version)+'</span></div><h2>'+e(p.title)+'</h2><p>'+e(p.goal)+'</p><dl class="ppp-meta"><div><dt>管理周期</dt><dd>'+e(p.start)+' 至 '+e(p.end)+'</dd></div><div><dt>健康管理师</dt><dd>'+e(p.author)+' · '+e(p.date)+'确认</dd></div><div><dt>随访安排</dt><dd>'+e(p.frequency)+'</dd></div><div><dt>阶段回顾</dt><dd>'+e(p.review)+'</dd></div></dl></header><div class="ppp-sections">'+p.sections.map((section,index)=>'<details class="ppp-section" data-plan-section="'+section.id+'"'+(index===0?' open':'')+'><summary><span class="ppp-number">'+(index+1)+'</span><span>'+e(section.title)+'</span><i aria-hidden="true"></i></summary><div class="ppp-section-body"><p class="ppp-arrangement">'+e(section.arrangement)+'</p>'+section.forms.map(form=>'<section class="ppp-form" data-archive-form="'+form.id+'"><h3>'+e(form.title)+(form.direction?' · '+e(form.direction):'')+'</h3><p>'+e(form.frequency||'')+'</p><dl>'+form.fields.map(field=>content(field,form.id)).join('')+'</dl></section>').join('')+'</div></details>').join('')+'</div></article>';
}
