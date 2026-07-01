<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { listReviewableItems, createReview } from '@/api/user/review'
import RatingStars from '@/components/RatingStars.vue'
import PriceText from '@/components/PriceText.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const route = useRoute()
const router = useRouter()
const orderId = route.query.orderId
const orderItemId = Number(route.params.orderItemId)

const item = ref(null)
const loading = ref(true)
const submitting = ref(false)

const rating = ref(5)
const tasteRating = ref(5)
const freshnessRating = ref(5)
const logisticsRating = ref(5)
const content = ref('')
const imagesText = ref('')

const load = async () => {
  loading.value = true
  try {
    const data = (await listReviewableItems(orderId)) ?? []
    const list = Array.isArray(data) ? data : (data.list ?? [])
    item.value = list.find((i) => i.orderItemId === orderItemId) ?? list[0] ?? null
  } catch {
    item.value = null
  } finally {
    loading.value = false
  }
}
onMounted(load)

const onSubmit = async () => {
  if (!content.value.trim()) return ElMessage.warning('请填写评价内容')
  if (!item.value) return ElMessage.warning('订单商品信息缺失')
  submitting.value = true
  try {
    const images = imagesText.value.split(/[\n,]/).map((s) => s.trim()).filter(Boolean)
    await createReview({
      orderId,
      orderItemId,
      rating: rating.value,
      tasteRating: tasteRating.value,
      freshnessRating: freshnessRating.value,
      logisticsRating: logisticsRating.value,
      content: content.value.trim(),
      images,
    })
    ElMessage.success('评价已提交')
    router.replace(`/order/${orderId}`)
  } catch { /* 拦截器已弹错 */ }
  finally { submitting.value = false }
}
</script>

<template>
  <LoadingMask :show="loading" text="加载评价页...">
    <div v-if="item" class="review-create">
      <div class="goods-card">
        <el-image :src="item.image" fit="cover" class="img">
          <template #error><div class="img-fb">无图</div></template>
        </el-image>
        <div class="info">
          <div class="name">{{ item.name }}</div>
          <div class="price"><PriceText :value="item.price" /></div>
        </div>
      </div>

      <div class="rating-card">
        <div class="rating-row">
          <span class="label">总体评分</span>
          <RatingStars v-model="rating" :size="28" />
        </div>
        <div class="rating-row">
          <span class="label">口味</span>
          <RatingStars v-model="tasteRating" />
        </div>
        <div class="rating-row">
          <span class="label">新鲜度</span>
          <RatingStars v-model="freshnessRating" />
        </div>
        <div class="rating-row">
          <span class="label">物流</span>
          <RatingStars v-model="logisticsRating" />
        </div>
      </div>

      <div class="content-card">
        <div class="label">评价内容</div>
        <el-input v-model="content" type="textarea" :rows="5" placeholder="分享你的购买体验..." maxlength="500" show-word-limit />
      </div>

      <div class="images-card">
        <div class="label">图片链接（每行一个）</div>
        <el-input v-model="imagesText" type="textarea" :rows="3" placeholder="https://..." />
        <div class="hint">P4 接入上传组件</div>
      </div>

      <div class="submit-bar">
        <el-button type="primary" size="large" :loading="submitting" @click="onSubmit" style="width: 100%">提交评价</el-button>
      </div>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.review-create { padding: 12px 12px 100px; }
.goods-card, .rating-card, .content-card, .images-card {
  background: #fff; border-radius: var(--radius-md); padding: 16px; margin-bottom: 12px;
}
.goods-card { display: flex; gap: 12px; align-items: center; }
.img { width: 80px; height: 80px; border-radius: 4px; background: #f5f5f5; flex-shrink: 0; }
.img-fb { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; color: #ccc; font-size: 12px; }
.info { flex: 1; min-width: 0; }
.name { font-size: 15px; font-weight: 500; }
.price { margin-top: 8px; }
.rating-row {
  display: flex; align-items: center; justify-content: space-between;
  padding: 8px 0;
}
.label { font-size: 14px; }
.content-card .label, .images-card .label { margin-bottom: 8px; }
.images-card .hint { font-size: 12px; color: var(--color-text-secondary); margin-top: 4px; }
.submit-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: #fff; padding: 12px 16px; border-top: 1px solid #eee; z-index: 10;
}
</style>
