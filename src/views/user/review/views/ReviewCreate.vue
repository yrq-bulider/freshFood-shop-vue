<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { createReview } from '@/api/user/review'
import RatingStars from '@/components/RatingStars.vue'

const route = useRoute()
const router = useRouter()

const orderId = Number(route.params.orderId)
const orderItemId = Number(route.query.orderItemId)

const rating = ref(5)
const tasteRating = ref(5)
const freshnessRating = ref(5)
const logisticsRating = ref(5)
const content = ref('')
const submitting = ref(false)

const onSubmit = async () => {
  if (!content.value.trim()) return ElMessage.warning('请填写评价内容')
  if (!orderItemId) return ElMessage.warning('订单商品信息缺失')
  submitting.value = true
  try {
    await createReview({
      orderId,
      orderItemId,
      rating: rating.value,
      tasteRating: tasteRating.value,
      freshnessRating: freshnessRating.value,
      logisticsRating: logisticsRating.value,
      content: content.value.trim(),
    })
    ElMessage.success('评价已提交')
    router.replace({ name: 'UserOrderDetail', params: { id: orderId } })
  } catch { /* 拦截器已弹错 */ }
  finally { submitting.value = false }
}
</script>

<template>
  <div class="review-create">
    <div class="rating-card">
      <div class="rating-row">
        <span class="label">总体评分</span>
        <RatingStars v-model="rating" :size="28" />
      </div>
      <div class="rating-row">
        <span class="label">口味</span>
        <RatingStars v-model="tasteRating" :size="22" />
      </div>
      <div class="rating-row">
        <span class="label">新鲜度</span>
        <RatingStars v-model="freshnessRating" :size="22" />
      </div>
      <div class="rating-row">
        <span class="label">物流</span>
        <RatingStars v-model="logisticsRating" :size="22" />
      </div>
    </div>

    <div class="content-card">
      <div class="label">评价内容</div>
      <el-input v-model="content" type="textarea" :rows="5" placeholder="分享你的购买体验..." maxlength="1000" show-word-limit />
    </div>

    <div class="submit-bar">
      <el-button type="primary" size="large" :loading="submitting" @click="onSubmit" style="width: 100%">提交评价</el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.review-create { padding: 12px 12px 100px; }
.rating-card, .content-card {
  background: #fff; border-radius: var(--radius-md); padding: 16px; margin-bottom: 12px;
}
.rating-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 8px 0;
}
.label { font-size: 14px; }
.content-card .label { margin-bottom: 8px; }
.submit-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: #fff; padding: 12px 16px; border-top: 1px solid #eee; z-index: 10;
}
</style>
