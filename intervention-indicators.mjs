// The seven dimensions reference existing indicator IDs. Collection stays in the original forms.
export const T2DM_INTERVENTION_DIMENSIONS = [
  { title: '饮食管理', action: '回顾进餐顺序，结合午餐照片核对日常饮食记录。', patientCount: 2,
    sources: [['04', ['ind_a4e6253ce5c0', 'ind_6a46172e4a1b', 'ind_3ae59684d803']]] },
  { title: '运动干预', action: '回顾餐后步行、活动时长及本人感受。', patientCount: 1,
    sources: [['05', ['ind_cdfc97a18659', 'ind_a45b28cc2b01', 'ind_2bbb28046eaa']]] },
  { title: '睡眠管理', action: '记录作息，回顾夜间睡眠。', patientCount: 1, patientSource: ['04', 'sleep_standard'],
    sources: [['10', ['ind_a68bb6e79f3d']]] },
  { title: '情绪状态', action: '了解饮食管理中的心情和困难。', patientCount: 1,
    sources: [['06', ['ind_0d7b284ab723', 'ind_540394b31b68']]] },
  { title: '情感支持', action: '按本人意愿安排陪伴及家属协助。', patientCount: 1,
    sources: [['10', ['ind_9bef1151b55d']]] },
  { title: '健康教育', action: '回顾饮食与作息安排，核对已掌握的知识或技能。', patientCount: 1,
    sources: [['09', ['ind_35f537d1923c']], ['10', ['ind_98eb6cf6b6fc']], ['11', ['ind_32456b6f3dd0']]] },
  { title: '指标监测', action: '记录并对照本阶段已有的血糖测量和检验结果。', patientCount: 2,
    sources: [['10', ['ind_16022e0c64b6', 'ind_898f9e3ecb1a', 'ind_283e09f8cbc9']]] },
];
