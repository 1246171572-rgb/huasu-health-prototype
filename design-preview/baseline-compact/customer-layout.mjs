// Layout labels only. No customer row values, identities, measurements or live handlers.
export default {
  "tabs": [
    {
      "label": "基线档案",
      "key": "details"
    },
    {
      "label": "报告附件",
      "key": "framework/reports"
    },
    {
      "label": "方案执行计划",
      "key": "framework/execution"
    },
    {
      "label": "用药提醒",
      "key": "framework/medication"
    },
    {
      "label": "打卡记录",
      "key": "framework/checkins"
    },
    {
      "label": "跟踪随访",
      "key": "framework/followups"
    },
    {
      "label": "评估记录",
      "key": "assessment"
    },
    {
      "label": "预约核销",
      "key": "framework/offline"
    },
    {
      "label": "设备与检测",
      "key": "framework/devices"
    },
    {
      "label": "积分",
      "key": "framework/points"
    },
    {
      "label": "家庭",
      "key": "framework/family"
    },
    {
      "label": "订单",
      "key": "orders"
    },
    {
      "label": "权益",
      "key": "framework/rights"
    },
    {
      "label": "服务团队",
      "key": "framework/team"
    },
    {
      "label": "收藏记录",
      "key": "framework/favorites"
    }
  ],
  "pages": [
    {
      "label": "报告附件",
      "key": "framework/reports",
      "headings": [
        "报告附件"
      ],
      "tables": [
        {
          "columns": [
            "序号",
            "报告名称↕",
            "报告类型↕",
            "采集时间↕",
            "操作"
          ],
          "rows": 6
        }
      ],
      "fieldLabels": [
        "搜索"
      ]
    },
    {
      "label": "方案执行计划",
      "key": "framework/execution",
      "headings": [
        "30天健康管理执行计划"
      ],
      "tables": [
        {
          "columns": [
            "计划天数↕",
            "日期↕",
            "时间↕",
            "当天要做什么↕",
            "需提交的指标或资料↕",
            "提交方式↕",
            "执行情况↕",
            "类型↕"
          ],
          "rows": 111
        }
      ],
      "fieldLabels": [
        "搜索",
        "干预类型",
        "时间范围",
        "计划周次",
        "执行情况"
      ]
    },
    {
      "label": "用药提醒",
      "key": "framework/medication",
      "headings": [
        "用药提醒"
      ],
      "tables": [
        {
          "columns": [
            "序号",
            "计划天数↕",
            "计划日期↕",
            "提醒时间↕",
            "已有药物名称↕",
            "提醒频次↕",
            "服药状态↕"
          ],
          "rows": 31
        }
      ],
      "fieldLabels": [
        "搜索"
      ]
    },
    {
      "label": "打卡记录",
      "key": "framework/checkins",
      "headings": [
        "打卡记录"
      ],
      "tables": [
        {
          "columns": [
            "序号",
            "打卡时间↕",
            "行为分类↕",
            "打卡内容分类↕",
            "事项名称↕",
            "记录内容／结果↕",
            "照片／附件↕",
            "本次积分↕",
            "操作"
          ],
          "rows": 25
        }
      ],
      "fieldLabels": [
        "搜索",
        "行为分类",
        "打卡内容分类"
      ]
    },
    {
      "label": "跟踪随访",
      "key": "framework/followups",
      "headings": [
        "客户随访计划"
      ],
      "tables": [
        {
          "columns": [
            "序号",
            "随访时间↕",
            "随访事项↕",
            "计划来源↕",
            "表单分类↕",
            "随访内容↕",
            "负责人↕",
            "随访状态↕",
            "操作"
          ],
          "rows": 9
        }
      ],
      "fieldLabels": [
        "搜索",
        "事项来源",
        "表单分类",
        "随访状态",
        "随访日期"
      ]
    },
    {
      "label": "评估记录",
      "key": "assessment",
      "headings": [
        "评估记录"
      ],
      "tables": [
        {
          "columns": [
            "序号",
            "评估类型↕",
            "管理周期↕",
            "评估期间↕",
            "评估日期↕",
            "报告状态↕",
            "交付状态↕",
            "操作"
          ],
          "rows": 4
        }
      ],
      "fieldLabels": [
        "搜索",
        "评估类型",
        "报告状态"
      ]
    },
    {
      "label": "预约核销",
      "key": "framework/offline",
      "headings": [
        "预约核销"
      ],
      "tables": [
        {
          "columns": [
            "序号",
            "记录类型↕",
            "服务／事项↕",
            "计划／预约时间↕",
            "实际到达／服务时间↕",
            "地点／机构↕",
            "负责人员↕",
            "状态↕",
            "操作"
          ],
          "rows": 11
        }
      ],
      "fieldLabels": [
        "搜索",
        "记录类型",
        "状态"
      ]
    },
    {
      "label": "设备与检测",
      "key": "framework/devices",
      "headings": [
        "设备与检测"
      ],
      "tables": [
        {
          "columns": [
            "序号",
            "检测时间↕",
            "检测项目↕",
            "来源↕",
            "状态↕",
            "操作"
          ],
          "rows": 8
        }
      ],
      "fieldLabels": [
        "搜索"
      ]
    },
    {
      "label": "积分",
      "key": "framework/points",
      "headings": [
        "积分明细"
      ],
      "tables": [
        {
          "columns": [
            "序号",
            "变动时间↕",
            "收支类型↕",
            "积分种类↕",
            "行为属性↕",
            "积分来源／消耗去处↕",
            "增加积分↕",
            "减少积分↕",
            "变动后余额↕",
            "操作"
          ],
          "rows": 10
        }
      ],
      "fieldLabels": [
        "搜索",
        "收支类型",
        "行为属性",
        "积分种类"
      ]
    },
    {
      "label": "家庭",
      "key": "framework/family",
      "headings": [
        "家庭陪伴",
        "家庭成员",
        "家庭联合简报",
        "共同安排",
        "鼓励接龙",
        "温暖相册",
        "家属体验券",
        "家庭邀请",
        "分享范围与本人报告"
      ],
      "tables": [],
      "fieldLabels": [
        "可见范围",
        "参与状态"
      ]
    },
    {
      "label": "订单",
      "key": "orders",
      "headings": [
        "订单记录"
      ],
      "tables": [
        {
          "columns": [
            "序号",
            "记录类型↕",
            "记录编号↕",
            "项目／事项↕",
            "记录日期↕",
            "状态／结果↕",
            "来源／责任人↕",
            "内容摘要↕",
            "操作"
          ],
          "rows": 8
        }
      ],
      "fieldLabels": [
        "搜索",
        "记录类型",
        "状态"
      ]
    },
    {
      "label": "权益",
      "key": "framework/rights",
      "headings": [
        "个人权益"
      ],
      "tables": [
        {
          "columns": [
            "序号",
            "项目↕",
            "类型↕",
            "获取时间↕",
            "总数量↕",
            "已使用数量↕",
            "待使用数量↕",
            "操作"
          ],
          "rows": 4
        }
      ],
      "fieldLabels": [
        "搜索"
      ]
    },
    {
      "label": "服务团队",
      "key": "framework/team",
      "headings": [
        "服务团队"
      ],
      "tables": [
        {
          "columns": [
            "序号",
            "人员姓名↕",
            "岗位↕",
            "服务职责↕",
            "服务时间↕",
            "联系渠道↕",
            "对客展示↕",
            "操作"
          ],
          "rows": 2
        }
      ],
      "fieldLabels": [
        "搜索"
      ]
    },
    {
      "label": "收藏记录",
      "key": "framework/favorites",
      "headings": [
        "收藏记录"
      ],
      "tables": [
        {
          "columns": [
            "序号",
            "收藏时间↕",
            "内容分类↕",
            "事项名称↕",
            "操作"
          ],
          "rows": 2
        }
      ],
      "fieldLabels": [
        "搜索"
      ]
    }
  ]
};
