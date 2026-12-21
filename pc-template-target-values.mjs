const diabetesStandardId = 'ast_0f3c96fd5804';

const diabetesTargetValues = Object.freeze({
 // Sample targets from the existing type 2 diabetes prototype case.
 iref_acc8cdd76613: '7.0 mmol/L',
 iref_87d82347eec2: '7.0%',
 iref_e34151c52667: '10.0 mmol/L',
 iref_813a2f8d956d: 75,
 iref_a31d64071d44: 100,
 iref_acc789a53f23: 75,
 iref_306f7e433817: 50,
 iref_c301f2f4f5d2: ['无不适'],
 // S06, 成人糖尿病食养指南（2023年版）, PDF pages 7–12.
 iref_a6d7d4f1f290: 5,
 iref_b223facb6740: 25,
 iref_61e28a1331c9: 500,
 iref_bb68759d52b5: 250,
 iref_d00620fb1a48: 2,
 iref_909bdf2314d0: 150,
 iref_91950fe78022: 2,
 // S03, 中国公民健康素养（2024年版）释义, items 33 and 39.
 iref_fc20ad15180d: 0,
 iref_1a1087be7832: 8,
});

export function templateTargetValues(template) {
 return template?.id === diabetesStandardId ? diabetesTargetValues : undefined;
}
