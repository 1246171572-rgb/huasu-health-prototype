export const CARE_RECOMMENDATION_ROUTE = 'care-package/recommended';

export const PatientCareRecommendation = {
  name: 'PatientCareRecommendation',
  props: { recommendation: { type: Object, required: true }, reportFooter: Boolean },
  setup() {
    function showPurchaseUnavailable(product) {
      window.vant.showDialog({ title: product.name, message: '互联网医院的购买入口暂未开放。', confirmButtonText: '知道了' });
    }
    return { showPurchaseUnavailable };
  },
  template: `
    <section class="care-recommendation" :class="{'care-report-recommendation': reportFooter}" aria-label="健康服务包">
      <h2 v-if="reportFooter">健康服务包</h2>
      <section class="pp-card">
        <h3>{{recommendation.name}}</h3>
        <p class="care-recommendation-plan">{{recommendation.planTitle}}</p>
      </section>
      <section class="pp-card">
        <h3>本期养护建议</h3>
        <p>{{recommendation.advice}}</p>
        <p>{{recommendation.choices}}</p>
      </section>
      <h3 class="care-package-products">服务包内项目</h3>
      <article v-for="product in recommendation.products" :key="product.name" class="pp-card">
        <h4><van-icon :name="product.icon" aria-hidden="true"/> {{product.name}}</h4>
        <p>{{product.description}}</p>
        <van-button v-if="product.url" tag="a" :href="product.url" rel="noreferrer" round block type="primary" :aria-label="'前往互联网医院购买' + product.name">前往互联网医院购买</van-button>
        <van-button v-else round block type="primary" :aria-label="'前往互联网医院购买' + product.name" @click="showPurchaseUnavailable(product)">前往互联网医院购买</van-button>
      </article>
    </section>
  `,
};
