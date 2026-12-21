// Presets for editable PC prototype forms. Each field points to the catalogue, including its original unit.
// Cadence is for submitting or reviewing existing records. Daily diaries retain the seven-day observation window.
export const ARCHIVE_SCHEDULE_PRESETS={
 '03':{ // 风险等级与管理安排
  bp:{formId:"acf_c6f5a1fa8ce0",groups:[ // 收缩压、舒张压
   {execution:7,fields:[["acf_c6f5a1fa8ce0","iref_fdb8e38e0499"],["acf_c6f5a1fa8ce0","iref_b20b79ffad20"]]},
   {templateId:"bp_low",followup:90,fields:[["acf_c6f5a1fa8ce0","iref_fdb8e38e0499"],["acf_c6f5a1fa8ce0","iref_b20b79ffad20"]]},
   {templateId:"bp_medium",followup:60,fields:[["acf_c6f5a1fa8ce0","iref_fdb8e38e0499"],["acf_c6f5a1fa8ce0","iref_b20b79ffad20"]]},
   {templateId:"bp_high",followup:30,fields:[["acf_c6f5a1fa8ce0","iref_fdb8e38e0499"],["acf_c6f5a1fa8ce0","iref_b20b79ffad20"]]},
  ]},
  t2dm:{formId:"acf_72370db626ae",groups:[ // 空腹血糖、餐后血糖
   {templateId:"ast_0f3c96fd5804",execution:14,followup:60,fields:[["acf_72370db626ae","iref_acc8cdd76613"],["acf_72370db626ae","iref_e34151c52667"]]},
   {templateId:"ast_c58b1884de98",execution:7,followup:30,fields:[["acf_72370db626ae","iref_acc8cdd76613"],["acf_72370db626ae","iref_e34151c52667"]]},
  ]},
  dyslipidemia:{formId:"acf_4ee9b25cab21",groups:[ // 低密度脂蛋白胆固醇（LDL-C）、甘油三酯（TG）
   {execution:30,followup:30,fields:[["acf_4ee9b25cab21","iref_53cf9e251804"],["acf_4ee9b25cab21","iref_d7144bd546fc"]]},
  ]},
  hyperuricemia:{formId:"acf_c66fef507216",groups:[ // 血尿酸（SUA）
   {execution:30,followup:30,fields:[["acf_c66fef507216","iref_856110741c7e"]]},
  ]},
  hcy:{formId:"acf_2d5de3d5b19b",groups:[ // 总同型半胱氨酸（tHcy）
   {execution:30,followup:30,fields:[["acf_2d5de3d5b19b","iref_44d672c5ea2c"]]},
  ]},
  pain:{formId:"acf_7b23ed1ad2a1",groups:[ // 疼痛情况
   {execution:7,followup:30,fields:[["acf_8b205e2fff0c","iref_a54b4569ffea"]]},
  ]},
  weight:{formId:"acf_66c80b3d7651",groups:[ // 体重
   {templateId:"ast_0cd06a801400",execution:7,followup:30,fields:[["acf_66c80b3d7651","iref_75840c6445e8"]]},
   {templateId:"ast_3f9c80ba8be8",execution:7,followup:30,fields:[["acf_5cfa21c31759","iref_d4080e4828b3"]]},
  ]},
  sleep:{formId:"acf_1ad1d2271c81",groups:[ // 夜间睡眠时长
   {execution:7,followup:30,fields:[["acf_de96ed86b9db","iref_fa9eff66b90e"]]},
  ]},
  constitution:{formId:"acf_882ecb2f8fc2",groups:[ // 夜间睡眠时长
   {execution:7,followup:30,fields:[["acf_7930f0e5b099","iref_4617e658226c"]]},
  ]},
  general:{formId:"acf_990c998e831e",groups:[ // 自我记录能力
   {execution:7,followup:30,fields:[["acf_990c998e831e","iref_7d9ddc488728"]]},
  ]},
 },
 '04':{ // 生活干预
  bp:{formId:"acf_99a16fe30e0d",groups:[ // 食盐摄入量
   {execution:30,fields:[["acf_99a16fe30e0d","iref_6b514648984b"]]},
   {templateId:"bp_low",followup:90,fields:[["acf_99a16fe30e0d","iref_6b514648984b"]]},
   {templateId:"bp_medium",followup:60,fields:[["acf_99a16fe30e0d","iref_6b514648984b"]]},
   {templateId:"bp_high",followup:30,fields:[["acf_99a16fe30e0d","iref_6b514648984b"]]},
  ]},
  t2dm:{formId:"acf_97a8f9c504db",groups:[ // 漏餐频次、含糖饮料饮用量
   {templateId:"ast_0f3c96fd5804",execution:7,followup:60,fields:[["acf_97a8f9c504db","iref_02049f3baafa"],["acf_97a8f9c504db","iref_64a2030ba62a"]]},
   {templateId:"ast_c58b1884de98",execution:7,followup:30,fields:[["acf_97a8f9c504db","iref_02049f3baafa"],["acf_97a8f9c504db","iref_64a2030ba62a"]]},
  ]},
  dyslipidemia:{formId:"acf_aa81658cca6f",groups:[ // 烹调油摄入量、油炸食品食用频次
   {execution:7,followup:30,fields:[["acf_aa81658cca6f","iref_b4a05e91b7fa"],["acf_aa81658cca6f","iref_43aab995421c"]]},
  ]},
  hyperuricemia:{formId:"acf_fc3987299417",groups:[ // 饮水量
   {templateId:"ast_ba825ff1b88e",execution:7,followup:30,fields:[["acf_fc3987299417","iref_b5165809d175"]]},
   {templateId:"ast_2449b13897a7",execution:1,followup:7,fields:[["acf_53753a28d460","iref_640b4a025b0d"]]},
   {templateId:"ast_e58384f71cd9",execution:7,followup:30,fields:[["acf_fc3987299417","iref_b5165809d175"]]},
   {templateId:"ast_7adb016db593",execution:7,followup:30,fields:[["acf_fc3987299417","iref_b5165809d175"]]},
  ]},
  hcy:{formId:"acf_e8719c2a3929",groups:[ // 蔬菜摄入量、深色蔬菜摄入量
   {execution:7,followup:30,fields:[["acf_e8719c2a3929","iref_4a8acfe54f17"],["acf_e8719c2a3929","iref_3944a3321c2a"]]},
  ]},
  pain:{formId:"acf_8b205e2fff0c",groups:[ // 疼痛情况
   {execution:1,followup:30,recordWindowDays:7,fields:[["acf_8b205e2fff0c","iref_a54b4569ffea"]]},
  ]},
  weight:{formId:"acf_2a7f3f4d1be8",groups:[ // 含糖饮料饮用量、蔬菜摄入量
   {execution:7,followup:30,fields:[["acf_2a7f3f4d1be8","iref_4d9506246c59"],["acf_2a7f3f4d1be8","iref_59d0dc8fd95d"]]},
  ]},
  sleep:{formId:"acf_de96ed86b9db",groups:[ // 夜间睡眠时长、入睡耗时
   {execution:1,followup:30,executionTime:"08:00",recordWindowDays:7,fields:[["acf_de96ed86b9db","iref_fa9eff66b90e"],["acf_de96ed86b9db","iref_ddf68f00e5a9"]]},
  ]},
  constitution:{formId:"acf_8e867598cf1b",groups:[ // 精力状态、疲乏、身体冷感、口唇与咽部干燥感、含糖饮料饮用量、油炸食品食用频次、疼痛情况、情绪低落、过敏相关接触或摄入
   {templateId:"ast_c4a5b022bbef",execution:7,followup:30,fields:[["acf_8e867598cf1b","iref_f92a5fdb7d02"]]},
   {templateId:"ast_6971c93d55d6",execution:7,followup:30,fields:[["acf_c40b43f2cd4e","iref_da2cd15f5ea4"]]},
   {templateId:"ast_cf7b6b62221a",execution:7,followup:30,fields:[["acf_13cc6f7792d7","iref_72ffe5d91dd6"]]},
   {templateId:"ast_8e80778876a0",execution:7,followup:30,fields:[["acf_d659e570c029","iref_c67c78c91c4a"]]},
   {templateId:"ast_faec9a67e079",execution:7,followup:30,fields:[["acf_a70f6841a6c8","iref_dc492209e7d4"]]},
   {templateId:"ast_09c25949b76c",execution:7,followup:30,fields:[["acf_7ac20c3a35a6","iref_428e398b60cd"]]},
   {templateId:"ast_84fd0de6d18f",execution:7,followup:30,fields:[["acf_4bd50316c309","iref_fac23e786349"]]},
   {templateId:"ast_9415c8837c90",execution:7,followup:30,fields:[["acf_bfdf472da9c0","iref_57d221ca591f"]]},
   {templateId:"ast_54be206bb2a6",execution:7,followup:30,fields:[["acf_751a1cc94d92","iref_164d12306272"]]},
  ]},
  general:{formId:"acf_3297eb80d83b",groups:[ // 蔬菜摄入量、夜间睡眠时长
   {execution:7,followup:30,fields:[["acf_3297eb80d83b","iref_96a9558f6f8d"],["acf_3297eb80d83b","iref_77970fa2f311"]]},
  ]},
 },
 '05':{ // 运动干预
  bp:{formId:"acf_a185d07b977a",groups:[ // 一般活动周总时长
   {execution:7,fields:[["acf_a185d07b977a","iref_6aa175a8a386"]]},
   {templateId:"bp_low",followup:90,fields:[["acf_a185d07b977a","iref_6aa175a8a386"]]},
   {templateId:"bp_medium",followup:60,fields:[["acf_a185d07b977a","iref_6aa175a8a386"]]},
   {templateId:"bp_high",followup:30,fields:[["acf_a185d07b977a","iref_6aa175a8a386"]]},
  ]},
  t2dm:{formId:"acf_b150cf04600c",groups:[ // 一般活动周总时长
   {templateId:"ast_0f3c96fd5804",execution:7,followup:60,fields:[["acf_b150cf04600c","iref_06f1aa8b5ed3"]]},
   {templateId:"ast_c58b1884de98",execution:7,followup:30,fields:[["acf_b150cf04600c","iref_06f1aa8b5ed3"]]},
  ]},
  dyslipidemia:{formId:"acf_652560c0e972",groups:[ // 一般活动周总时长
   {execution:7,followup:30,fields:[["acf_652560c0e972","iref_077b586f8b3a"]]},
  ]},
  hyperuricemia:{formId:"acf_a30ac3f77a3a",groups:[ // 一般活动周总时长、日常活动时长
   {templateId:"ast_ba825ff1b88e",execution:7,followup:30,fields:[["acf_a30ac3f77a3a","iref_febe62763138"]]},
   {templateId:"ast_2449b13897a7",execution:7,followup:7,fields:[["acf_d4f6fdf57728","iref_12b56d277d9d"]]},
   {templateId:"ast_e58384f71cd9",execution:7,followup:30,fields:[["acf_a30ac3f77a3a","iref_febe62763138"]]},
   {templateId:"ast_7adb016db593",execution:7,followup:30,fields:[["acf_a30ac3f77a3a","iref_febe62763138"]]},
  ]},
  hcy:{formId:"acf_2a2af2637965",groups:[ // 一般活动周总时长
   {execution:7,followup:30,fields:[["acf_2a2af2637965","iref_30b55fb7bc80"]]},
  ]},
  pain:{formId:"acf_b07aba37387d",groups:[ // 一般活动周总时长
   {execution:7,followup:30,fields:[["acf_b07aba37387d","iref_650d73ae876f"]]},
  ]},
  weight:{formId:"acf_504c602204dd",groups:[ // 一般活动周总时长
   {execution:7,followup:30,fields:[["acf_504c602204dd","iref_6f6d03443fb7"]]},
  ]},
  sleep:{formId:"acf_640b089c9cbb",groups:[ // 一般活动周总时长
   {execution:7,followup:30,fields:[["acf_640b089c9cbb","iref_904b5bc9671c"]]},
  ]},
  constitution:{formId:"acf_426c14336f63",groups:[ // 一般活动周总时长
   {execution:7,followup:30,fields:[["acf_426c14336f63","iref_32e6cc166329"]]},
  ]},
  general:{formId:"acf_d810bf448ee0",groups:[ // 一般活动周总时长
   {execution:7,followup:30,fields:[["acf_cebd3239aec7","iref_88cf54d96d18"]]},
  ]},
 },
 '06':{ // 心理支持
  bp:{formId:"acf_715a46edb487",groups:[ // 情绪困扰
   {execution:7,fields:[["acf_715a46edb487","iref_a85b501e09c2"]]},
   {templateId:"bp_low",followup:90,fields:[["acf_715a46edb487","iref_a85b501e09c2"]]},
   {templateId:"bp_medium",followup:60,fields:[["acf_715a46edb487","iref_a85b501e09c2"]]},
   {templateId:"bp_high",followup:30,fields:[["acf_715a46edb487","iref_a85b501e09c2"]]},
  ]},
  t2dm:{formId:"acf_c14038f7a887",groups:[ // 本人心理感受
   {templateId:"ast_0f3c96fd5804",execution:7,followup:60,fields:[["acf_c14038f7a887","iref_8eeb1bae644d"]]},
   {templateId:"ast_c58b1884de98",execution:7,followup:30,fields:[["acf_c14038f7a887","iref_8eeb1bae644d"]]},
  ]},
  dyslipidemia:{formId:"acf_47f6d3b56afe",groups:[ // 本人心理感受
   {execution:7,followup:30,fields:[["acf_47f6d3b56afe","iref_9a3f6b162c3e"]]},
  ]},
  hyperuricemia:{formId:"acf_dfd169579f3f",groups:[ // 本人心理感受
   {execution:7,followup:30,fields:[["acf_dfd169579f3f","iref_56e8d7287afd"]]},
  ]},
  hcy:{formId:"acf_795492206a7b",groups:[ // 本人心理感受
   {execution:7,followup:30,fields:[["acf_795492206a7b","iref_86f07078640a"]]},
  ]},
  pain:{formId:"acf_994f022d91c7",groups:[ // 情绪低落
   {execution:7,followup:30,fields:[["acf_994f022d91c7","iref_6ae4466668eb"]]},
  ]},
  weight:{formId:"acf_6049cdaff9cf",groups:[ // 本人心理感受
   {execution:7,followup:30,fields:[["acf_6049cdaff9cf","iref_63c9133500dd"]]},
  ]},
  sleep:{formId:"acf_53cafe55a56a",groups:[ // 情绪困扰
   {execution:7,followup:30,fields:[["acf_53cafe55a56a","iref_22fa60850e51"]]},
  ]},
  constitution:{formId:"acf_5012eed87e73",groups:[ // 本人心理感受
   {execution:7,followup:30,fields:[["acf_5012eed87e73","iref_22fb6a565200"]]},
  ]},
  general:{formId:"acf_32040c57a38a",groups:[ // 情绪困扰
   {execution:7,followup:30,fields:[["acf_32040c57a38a","iref_7f48becae07e"]]},
  ]},
 },
 '07':{ // 调理支持和服务组合
  bp:{formId:"acf_3e8e55827d6d",groups:[ // 非医疗养生活动频次
   {execution:7,fields:[["acf_3e8e55827d6d","iref_eb273a430341"]]},
   {templateId:"bp_low",followup:90,fields:[["acf_3e8e55827d6d","iref_eb273a430341"]]},
   {templateId:"bp_medium",followup:60,fields:[["acf_3e8e55827d6d","iref_eb273a430341"]]},
   {templateId:"bp_high",followup:30,fields:[["acf_3e8e55827d6d","iref_eb273a430341"]]},
  ]},
  t2dm:{formId:"acf_8ed9f1c6865e",groups:[ // 非医疗养生活动频次
   {templateId:"ast_0f3c96fd5804",execution:7,followup:60,fields:[["acf_8ed9f1c6865e","iref_05201a69f542"]]},
   {templateId:"ast_c58b1884de98",execution:7,followup:30,fields:[["acf_8ed9f1c6865e","iref_05201a69f542"]]},
  ]},
  dyslipidemia:{formId:"acf_7a0b0e6ba762",groups:[ // 非医疗养生活动频次
   {execution:7,followup:30,fields:[["acf_7a0b0e6ba762","iref_33bcc980f3ef"]]},
  ]},
  hyperuricemia:{formId:"acf_bcbd0b8fa470",groups:[ // 非医疗养生活动频次
   {execution:7,followup:30,fields:[["acf_bcbd0b8fa470","iref_63af82fd1a2d"]]},
  ]},
  hcy:{formId:"acf_d03ab5c785f9",groups:[ // 非医疗养生活动频次
   {execution:7,followup:30,fields:[["acf_d03ab5c785f9","iref_831db48df667"]]},
  ]},
  pain:{formId:"acf_aefacbb7f826",groups:[ // 非医疗养生活动频次
   {execution:7,followup:30,fields:[["acf_aefacbb7f826","iref_a77802a37344"]]},
  ]},
  weight:{formId:"acf_685e18b33547",groups:[ // 非医疗养生活动频次
   {execution:7,followup:30,fields:[["acf_685e18b33547","iref_2a974dca95c3"]]},
  ]},
  sleep:{formId:"acf_4e36c94bebd9",groups:[ // 非医疗养生活动频次
   {execution:7,followup:30,fields:[["acf_4e36c94bebd9","iref_1b18e0e9e4aa"]]},
  ]},
  constitution:{formId:"acf_71d0d48bb12e",groups:[ // 非医疗养生活动频次
   {execution:7,followup:30,fields:[["acf_71d0d48bb12e","iref_73af0aad8648"]]},
  ]},
  general:{formId:"acf_a85a61c891f5",groups:[ // 非医疗养生活动频次
   {execution:7,followup:30,fields:[["acf_a85a61c891f5","iref_04169f2a67ac"]]},
  ]},
 },
 '08':{ // 用药提醒
  bp:{formId:"acf_7ff1b8eedb93",groups:[ // 用药已执行次数
   {execution:30,fields:[["acf_7ff1b8eedb93","iref_2cdb4fe5ccc3"]]},
   {templateId:"bp_low",followup:90,fields:[["acf_7ff1b8eedb93","iref_2cdb4fe5ccc3"]]},
   {templateId:"bp_medium",followup:60,fields:[["acf_7ff1b8eedb93","iref_2cdb4fe5ccc3"]]},
   {templateId:"bp_high",followup:30,fields:[["acf_7ff1b8eedb93","iref_2cdb4fe5ccc3"]]},
  ]},
  t2dm:{formId:"acf_c47e5ce4caa6",groups:[ // 用药已执行次数
   {templateId:"ast_0f3c96fd5804",execution:7,followup:60,fields:[["acf_c47e5ce4caa6","iref_717cdd72d3bd"]]},
   {templateId:"ast_c58b1884de98",execution:7,followup:30,fields:[["acf_c47e5ce4caa6","iref_717cdd72d3bd"]]},
  ]},
  dyslipidemia:{formId:"acf_8f9795d59f19",groups:[ // 用药已执行次数
   {execution:7,followup:30,fields:[["acf_8f9795d59f19","iref_78ba3fc62e48"]]},
  ]},
  hyperuricemia:{formId:"acf_21bc0f804fd9",groups:[ // 用药已执行次数
   {execution:7,followup:30,fields:[["acf_21bc0f804fd9","iref_7735af03474e"]]},
  ]},
  hcy:{formId:"acf_51a3fbe5310e",groups:[ // 用药已执行次数
   {execution:7,followup:30,fields:[["acf_51a3fbe5310e","iref_489593c23b6b"]]},
  ]},
  pain:{formId:"acf_f4e1e7fb4b3a",groups:[ // 用药已执行次数
   {execution:7,followup:30,fields:[["acf_f4e1e7fb4b3a","iref_8cad768ed100"]]},
  ]},
  weight:{formId:"acf_5b775d4faa98",groups:[ // 用药已执行次数
   {execution:7,followup:30,fields:[["acf_5b775d4faa98","iref_5f7cba1b7c85"]]},
  ]},
  sleep:{formId:"acf_c92655c14261",groups:[ // 用药已执行次数
   {execution:7,followup:30,fields:[["acf_c92655c14261","iref_c443eefe4853"]]},
  ]},
  constitution:{formId:"acf_50dff1ea5eca",groups:[ // 用药已执行次数
   {execution:7,followup:30,fields:[["acf_50dff1ea5eca","iref_e5df27c4818b"]]},
  ]},
  general:{formId:"acf_b934db4f5c5f",groups:[ // 用药已执行次数
   {execution:7,followup:30,fields:[["acf_b934db4f5c5f","iref_722c94357991"]]},
  ]},
 },
 '09':{ // 健康教育
  bp:{formId:"acf_e0aeb586b89c",groups:[ // 健康知识或技能掌握情况
   {execution:7,fields:[["acf_e0aeb586b89c","iref_19621b60e80f"]]},
   {templateId:"bp_low",followup:90,fields:[["acf_e0aeb586b89c","iref_19621b60e80f"]]},
   {templateId:"bp_medium",followup:60,fields:[["acf_e0aeb586b89c","iref_19621b60e80f"]]},
   {templateId:"bp_high",followup:30,fields:[["acf_e0aeb586b89c","iref_19621b60e80f"]]},
  ]},
  t2dm:{formId:"acf_d241ed55a0df",groups:[ // 健康知识或技能掌握情况
   {templateId:"ast_0f3c96fd5804",execution:7,followup:60,fields:[["acf_d241ed55a0df","iref_02d6bd45a30a"]]},
   {templateId:"ast_c58b1884de98",execution:7,followup:30,fields:[["acf_d241ed55a0df","iref_02d6bd45a30a"]]},
  ]},
  dyslipidemia:{formId:"acf_3846b34caa0e",groups:[ // 健康知识或技能掌握情况
   {execution:7,followup:30,fields:[["acf_3846b34caa0e","iref_4787b3245c97"]]},
  ]},
  hyperuricemia:{formId:"acf_26522cd2b7b2",groups:[ // 健康知识或技能掌握情况
   {execution:7,followup:30,fields:[["acf_26522cd2b7b2","iref_eaa3d045ed2f"]]},
  ]},
  hcy:{formId:"acf_3542884a3b5c",groups:[ // 健康知识或技能掌握情况
   {execution:7,followup:30,fields:[["acf_3542884a3b5c","iref_8d93887d7dff"]]},
  ]},
  pain:{formId:"acf_600047072731",groups:[ // 健康知识或技能掌握情况
   {execution:7,followup:30,fields:[["acf_600047072731","iref_b6dcab66ba20"]]},
  ]},
  weight:{formId:"acf_dd9b6c95df63",groups:[ // 健康知识或技能掌握情况
   {execution:7,followup:30,fields:[["acf_dd9b6c95df63","iref_84b2aa0a5032"]]},
  ]},
  sleep:{formId:"acf_961af96a9786",groups:[ // 健康知识或技能掌握情况
   {execution:7,followup:30,fields:[["acf_961af96a9786","iref_467fd91418c8"]]},
  ]},
  constitution:{formId:"acf_f1d5abe48ac4",groups:[ // 健康知识或技能掌握情况
   {execution:7,followup:30,fields:[["acf_f1d5abe48ac4","iref_f6f6b92c9ff9"]]},
  ]},
  general:{formId:"acf_f78616f09df9",groups:[ // 健康教育参与频次
   {execution:7,followup:30,fields:[["acf_f78616f09df9","iref_5c8a56696474"]]},
  ]},
 },
 '10':{ // 持续监测和本档随访
  bp:{formId:"acf_bb43ce15c1d5",groups:[ // 收缩压、舒张压
   {execution:7,fields:[["acf_bb43ce15c1d5","iref_44b57dc9b141"],["acf_bb43ce15c1d5","iref_b93d30c9caad"]]},
   {templateId:"bp_low",followup:90,fields:[["acf_bb43ce15c1d5","iref_44b57dc9b141"],["acf_bb43ce15c1d5","iref_b93d30c9caad"]]},
   {templateId:"bp_medium",followup:60,fields:[["acf_bb43ce15c1d5","iref_44b57dc9b141"],["acf_bb43ce15c1d5","iref_b93d30c9caad"]]},
   {templateId:"bp_high",followup:30,fields:[["acf_bb43ce15c1d5","iref_44b57dc9b141"],["acf_bb43ce15c1d5","iref_b93d30c9caad"]]},
  ]},
  t2dm:{formId:"acf_46a6d41cb37a",groups:[ // 空腹血糖、餐后血糖
   {templateId:"ast_0f3c96fd5804",execution:14,followup:60,fields:[["acf_46a6d41cb37a","iref_a0dbd39aa7fa"],["acf_46a6d41cb37a","iref_65d440a03651"]]},
   {templateId:"ast_c58b1884de98",execution:7,followup:30,fields:[["acf_46a6d41cb37a","iref_a0dbd39aa7fa"],["acf_46a6d41cb37a","iref_65d440a03651"]]},
  ]},
  dyslipidemia:{formId:"acf_aee715b3ed1c",groups:[ // 低密度脂蛋白胆固醇（LDL-C）、甘油三酯（TG）
   {execution:30,followup:30,fields:[["acf_aee715b3ed1c","iref_3991ff9c6b7b"],["acf_aee715b3ed1c","iref_8e9f8f0469e6"]]},
  ]},
  hyperuricemia:{formId:"acf_d0a98d9f0462",groups:[ // 血尿酸（SUA）
   {templateId:"ast_ba825ff1b88e",execution:30,followup:30,fields:[["acf_d0a98d9f0462","iref_f15a352e8eb9"]]},
   {templateId:"ast_2449b13897a7",execution:30,followup:7,fields:[["acf_d0a98d9f0462","iref_f15a352e8eb9"]]},
   {templateId:"ast_e58384f71cd9",execution:30,followup:30,fields:[["acf_d0a98d9f0462","iref_f15a352e8eb9"]]},
   {templateId:"ast_7adb016db593",execution:30,followup:30,fields:[["acf_d0a98d9f0462","iref_f15a352e8eb9"]]},
  ]},
  hcy:{formId:"acf_4b57c8bb09de",groups:[ // 总同型半胱氨酸（tHcy）
   {execution:30,followup:30,fields:[["acf_4b57c8bb09de","iref_cd9376aec32a"]]},
  ]},
  pain:{formId:"acf_e913a612e4f1",groups:[ // 疼痛程度
   {execution:7,followup:30,fields:[["acf_e913a612e4f1","iref_e4e96713ff2e"]]},
  ]},
  weight:{formId:"acf_57c6b7fd4614",groups:[ // 体重
   {execution:7,followup:30,fields:[["acf_57c6b7fd4614","iref_74f0238ca3e9"]]},
  ]},
  sleep:{formId:"acf_502501d17657",groups:[ // 夜间睡眠时长、入睡耗时
   {execution:7,followup:30,fields:[["acf_502501d17657","iref_17897fd320e5"],["acf_502501d17657","iref_7244b27dd94c"]]},
  ]},
  constitution:{formId:"acf_ff630b8c02ab",groups:[ // 精力状态、疲乏、身体冷感、口唇与咽部干燥感、身体沉重感、日间困倦、疼痛情况、情绪低落、本人不适
   {templateId:"ast_c4a5b022bbef",execution:7,followup:30,fields:[["acf_ff630b8c02ab","iref_c6f23a819443"]]},
   {templateId:"ast_6971c93d55d6",execution:7,followup:30,fields:[["acf_c6e229a60d82","iref_4dc2f3b4fccf"]]},
   {templateId:"ast_cf7b6b62221a",execution:7,followup:30,fields:[["acf_8b652947426c","iref_660553cffa48"]]},
   {templateId:"ast_8e80778876a0",execution:7,followup:30,fields:[["acf_2277a2d58d6a","iref_c11ce22546f6"]]},
   {templateId:"ast_faec9a67e079",execution:7,followup:30,fields:[["acf_782eaeca9195","iref_3e6f8e48c113"]]},
   {templateId:"ast_09c25949b76c",execution:7,followup:30,fields:[["acf_d2e2f3153a8f","iref_6ffba1605156"]]},
   {templateId:"ast_84fd0de6d18f",execution:7,followup:30,fields:[["acf_9108767077fe","iref_5fc890504b32"]]},
   {templateId:"ast_9415c8837c90",execution:7,followup:30,fields:[["acf_5ab91a3a9022","iref_70b9ea9dc8ba"]]},
   {templateId:"ast_54be206bb2a6",execution:7,followup:30,fields:[["acf_b9a09c5e8f34","iref_4d8282f7e857"]]},
  ]},
  general:{formId:"acf_5b70886fad60",groups:[ // 体重
   {execution:7,followup:30,fields:[["acf_5b70886fad60","iref_297e284ff1ea"]]},
  ]},
 },
 '11':{ // 阶段评估
  bp:{formId:"acf_086b12d92088",groups:[ // 收缩压、舒张压
   {execution:30,fields:[["acf_086b12d92088","iref_8e5dd3ab1759"],["acf_086b12d92088","iref_e4e6b9ea2387"]]},
   {templateId:"bp_low",followup:90,fields:[["acf_086b12d92088","iref_8e5dd3ab1759"],["acf_086b12d92088","iref_e4e6b9ea2387"]]},
   {templateId:"bp_medium",followup:60,fields:[["acf_086b12d92088","iref_8e5dd3ab1759"],["acf_086b12d92088","iref_e4e6b9ea2387"]]},
   {templateId:"bp_high",followup:30,fields:[["acf_086b12d92088","iref_8e5dd3ab1759"],["acf_086b12d92088","iref_e4e6b9ea2387"]]},
  ]},
  t2dm:{formId:"acf_44779f66b88a",groups:[ // 空腹血糖、餐后血糖
   {execution:90,followup:90,fields:[["acf_44779f66b88a","iref_49cd4df9e269"],["acf_44779f66b88a","iref_324fce584dd4"]]},
  ]},
  dyslipidemia:{formId:"acf_10c37f2033c0",groups:[ // 低密度脂蛋白胆固醇（LDL-C）、甘油三酯（TG）
   {execution:90,followup:90,fields:[["acf_10c37f2033c0","iref_47588d6972d5"],["acf_10c37f2033c0","iref_ce2d5dc74819"]]},
  ]},
  hyperuricemia:{formId:"acf_ede8bc044228",groups:[ // 血尿酸（SUA）
   {execution:90,followup:90,fields:[["acf_ede8bc044228","iref_24358fd7aa6d"]]},
  ]},
  hcy:{formId:"acf_4a3dc568cf3a",groups:[ // 总同型半胱氨酸（tHcy）
   {execution:90,followup:90,fields:[["acf_4a3dc568cf3a","iref_f003195be76d"]]},
  ]},
  pain:{formId:"acf_d15c745b30ac",groups:[ // 疼痛程度、一般活动周总时长
   {execution:90,followup:90,fields:[["acf_d15c745b30ac","iref_7ffe03278d1b"],["acf_d15c745b30ac","iref_8f035ce3bacf"]]},
  ]},
  weight:{formId:"acf_a88fb17d9e0d",groups:[ // 体重、腰围
   {templateId:"ast_0cd06a801400",execution:90,followup:90,fields:[["acf_a88fb17d9e0d","iref_8e976936abf8"],["acf_a88fb17d9e0d","iref_9eef82f9aa33"]]},
   {templateId:"ast_3f9c80ba8be8",execution:90,followup:90,fields:[["acf_aaad575b7f6d","iref_fe9ffd6ed7ec"],["acf_aaad575b7f6d","iref_2022a1b0324f"]]},
  ]},
  sleep:{formId:"acf_04e5ae837ad9",groups:[ // 夜间睡眠时长、入睡耗时
   {execution:90,followup:90,fields:[["acf_04e5ae837ad9","iref_b4720ee94909"],["acf_04e5ae837ad9","iref_771b20bf0297"]]},
  ]},
  constitution:{formId:"acf_c8659af6864e",groups:[ // 精力状态、疲乏、身体冷感、口唇与咽部干燥感、身体沉重感、日间困倦、疼痛情况、情绪低落、本人不适
   {templateId:"ast_c4a5b022bbef",execution:90,followup:90,fields:[["acf_c8659af6864e","iref_c39e39d2a29e"]]},
   {templateId:"ast_6971c93d55d6",execution:90,followup:90,fields:[["acf_db9de318aa16","iref_993dd20d5914"]]},
   {templateId:"ast_cf7b6b62221a",execution:90,followup:90,fields:[["acf_0a24e07629d7","iref_396747e1165c"]]},
   {templateId:"ast_8e80778876a0",execution:90,followup:90,fields:[["acf_b11e0e9cc348","iref_3d05bef55f20"]]},
   {templateId:"ast_faec9a67e079",execution:90,followup:90,fields:[["acf_71473a8df759","iref_2778eea7841d"]]},
   {templateId:"ast_09c25949b76c",execution:90,followup:90,fields:[["acf_b0fd2f1df5f6","iref_418f8c292d4e"]]},
   {templateId:"ast_84fd0de6d18f",execution:90,followup:90,fields:[["acf_9ae2a6b1042b","iref_73cb6ab5f747"]]},
   {templateId:"ast_9415c8837c90",execution:90,followup:90,fields:[["acf_79ddb21da95c","iref_dd09712536e0"]]},
   {templateId:"ast_54be206bb2a6",execution:90,followup:90,fields:[["acf_e39e20c41297","iref_497be9153746"]]},
  ]},
  general:{formId:"acf_6e945785844e",groups:[ // 体重、夜间睡眠时长
   {execution:90,followup:90,fields:[["acf_6e945785844e","iref_380a46f4e36e"],["acf_6e945785844e","iref_a70539ecdd98"]]},
  ]},
 },
};
