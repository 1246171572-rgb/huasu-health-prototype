// Shared presentation for existing chat actions. The caller owns navigation and business rules.
export const PatientFunctionCards={
 name:'PatientFunctionCards',props:{items:{type:Array,default:()=>[]},disabled:Boolean},emits:['select'],
 template:`<div class="wk-function-cards" :class="{'wk-function-cards--single':items.length===1}"><van-button v-for="item in items" :key="item.route||item.action" plain class="wk-function-card" :disabled="disabled" :aria-label="item.label" @click="$emit('select',item)"><van-icon :name="item.icon||'description-o'"/><span>{{item.label}}</span><van-icon name="arrow"/></van-button></div>`
};
