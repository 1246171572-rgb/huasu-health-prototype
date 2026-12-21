// Static check-in, reward and lottery pictures only. No setup or business logic.
export const PatientStaticEducation={name:'PatientStaticEducation',template:`
 <section class="pse" aria-label="健康打卡与奖励图片">
  <h1 class="pv-page-title">健康打卡</h1>
  <div class="pse-pictures">
   <img src="assets/education/checkin-reward.svg" width="448" height="460" alt="打卡有奖励：积分余额680，已连续打卡2天，今日可领20积分。"/>
   <img src="assets/education/checkin-lottery.svg" width="448" height="510" alt="幸运抽奖：今日可抽1次，奖品包含积分、幸福舱体验券、饮食咨询券和健康小礼。" loading="lazy"/>
  </div>
  <details class="pse-games"><summary>健康小挑战<van-icon name="arrow-down"/></summary><div class="pse-pictures">
   <img src="assets/education/food-game.svg" width="448" height="460" alt="看图选一选：调味先尝一尝，再按需少量加，酱油也含盐。" loading="lazy"/>
   <img src="assets/education/activity-game.svg" width="448" height="460" alt="健康对不对：日常活动按已确认的个人安排量力做。" loading="lazy"/>
  </div></details>
 </section>`};
