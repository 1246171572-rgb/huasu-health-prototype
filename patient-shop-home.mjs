import {PatientPreviewShop} from './patient-preview-shop.mjs';
import {SHOP_ENTRIES} from './patient-shop-entries.mjs';

export const PatientShopHome={
 name:'PatientShopHome',props:{packages:Array,categoryOnly:Boolean},emits:['open','product','chat'],
 setup(props){const data=PatientPreviewShop.setup({route:'services',packages:props.packages});return {...data,entries:SHOP_ENTRIES};},
 template:`<div class="sh-home">
  <template v-if="!categoryOnly">
   <section class="sh-shortcuts"><button v-for="item in [entries[7],entries[5],entries[6]]" :key="item.id" @click="$emit('open',item.route)"><van-icon :name="item.icon"/>{{item.label}}</button></section></template>
  <section class="sh-catalog"><nav class="sh-categories" aria-label="商城分类"><button v-for="item in categories" :key="item.id" :class="{active:category===item.id}" :aria-pressed="category===item.id" @click="category=item.id">{{item.name}}</button></nav>
   <section class="sh-products"><h2>{{categories[categoryIndex].name}}</h2><button v-for="item in category==='packages'?servicePackages:shownProducts" :key="item.id" class="sh-product" @click="$emit('product',item)"><span class="sh-product-art"><img :src="item.image" :alt="item.name"/></span><span class="sh-product-copy"><strong>{{item.name}}</strong><small class="sh-grade">{{category==='packages'&&item.medicalGrade!==false?'医疗级':'非医疗级'}}</small><b v-if="hasPrice(item.price)">{{priceText(item.price)}}</b><small>{{category==='packages'&&item.medicalGrade!==false?'前往互联网医院':'查看商品'}}</small></span><van-icon name="arrow"/></button><van-empty v-if="!['packages','accompany'].includes(category)&&!shownProducts.length" description="暂无商品"/></section>
  </section>
 </div>`,
};
