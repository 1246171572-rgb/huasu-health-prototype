// Existing device and detection catalogue, shared by pages and the system adapter.
export const WENKANG_DETECTION_DIRECTIONS=[
 {id:'cancer',name:'癌筛检测',icon:'shield-o'},
 {id:'gut',name:'肠胃检测',icon:'flower-o'},
 {id:'cardio',name:'心血管检测',icon:'like-o'},
];
export const WENKANG_DEVICE_SAMPLES=[
 {id:'glucose',name:'血糖仪',icon:'notes-o',number:'GLU-0001',model:'G-01',associated:true},
 {id:'ring',name:'智能戒指',icon:'circle',number:'RING-0001',model:'R-01',associated:true},
 {id:'watch',name:'智能手表',icon:'clock-o',number:'WATCH-0001',model:'W-01',associated:false},
 {id:'band',name:'智能手环',aliases:['日常活动手环'],icon:'link-o',number:'BAND-0001',model:'B-01',associated:false},
 {id:'biochemical',name:'多功能生化检测仪',icon:'notes-o',number:'BIO-0001',model:'BIO-01',associated:false},
 {id:'bp',name:'血压仪',icon:'like-o',number:'BP-0001',model:'P-01',associated:false},
 {id:'scale',name:'体脂秤',icon:'balance-o',number:'SCALE-0001',model:'S-01',associated:false},
];
