<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getProductDetail } from '@/api/user/product'
import { addToCart } from '@/api/user/cart'
import { useCartStore } from '@/views/user/cart/store'
import PriceText from '@/components/PriceText.vue'
import EmptyState from '@/components/EmptyState.vue'
import RatingStars from '@/components/RatingStars.vue'
import SkuSelector from '../components/SkuSelector.vue'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()

const product = ref(null)
const loading = ref(false)
const selectedSkuId = ref(null)
const quantity = ref(1)
const activeTab = ref('detail')

const productId = computed(() => Number(route.params.id))

const currentSku = computed(() => {
  const skus = product.value?.skus ?? []
  return skus.find(s => s.id === selectedSkuId.value) ?? skus[0] ?? null
})

const reviews = computed(() => product.value?.reviews ?? [])

const loadAll = async (id) => {
  loading.value = true
  try {
    const detail = await getProductDetail(id).catch(() => null)
    product.value = detail
    const skus = detail?.skus ?? []
    if (skus.length) selectedSkuId.value = skus[0].id
  } finally {
    loading.value = false
  }
}

watch(productId, (id) => { if (id) loadAll(id) }, { immediate: true })

const onAddCart = async () => {
  if (!currentSku.value) {
    ElMessage.warning('请选择规格')
    return false
  }
  try {
    await addToCart(currentSku.value.id, quantity.value)
    await cart.fetchCart()
    ElMessage.success('已加入购物车')
    return true
  } catch {
    return false
  }
}

const onBuyNow = async () => {
  const added = await onAddCart()
  if (!added) return
  router.push({ name: 'UserCart' })
}

const goReview = (orderId, productId) => {
  router.push({
    name: 'UserReviewCreate',
    params: { orderId },
    query: { productId },
  })
}
</script>

<template>
  <div v-loading="loading" class="product-detail">
    <template v-if="product">
      <el-card class="main">
        <div class="top">
          <el-image :src="product.mainImage" fit="cover" class="main-img">
            <template #error><div class="img-fallback">暂无图</div></template>
          </el-image>
          <div class="info">
            <h2 class="name">{{ product.name }}</h2>
            <div class="price-row">
              <PriceText :value="currentSku?.price ?? product.price" size="lg" color="danger" />
            </div>
            <div class="meta">
              <span>销量 {{ product.sales ?? 0 }}+</span>
              <span v-if="product.origin">产地 {{ product.origin }}</span>
            </div>
            <div v-if="product.afterSalesTags?.length" class="tags">
              <el-tag v-for="t in product.afterSalesTags" :key="t" type="success" size="small">{{ t }}</el-tag>
            </div>

            <div v-if="product.skus?.length" class="sku">
              <div class="label">规格</div>
              <SkuSelector v-model="selectedSkuId" :skus="product.skus" />
            </div>
            <div class="qty">
              <div class="label">数量</div>
              <el-input-number v-model="quantity" :min="1" :max="99" size="default" />
            </div>
            <div class="action-bar">
              <el-button
                class="action-btn cart-btn"
                size="large"
                :disabled="!currentSku"
                @click="onAddCart"
              >
                <el-icon style="margin-right: 6px"><ShoppingCart /></el-icon>
                加入购物车
              </el-button>
              <el-button
                class="action-btn buy-btn"
                type="primary"
                size="large"
                :disabled="!currentSku"
                @click="onBuyNow"
              >
                立即购买
              </el-button>
            </div>
          </div>
        </div>
      </el-card>

      <el-card class="tabs-card">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="商品详情" name="detail">
            <div class="desc" v-html="product.description || '暂无详情'" />
          </el-tab-pane>
          <el-tab-pane :label="`评价 (${reviews.length})`" name="reviews">
            <div v-if="!reviews.length" class="muted">暂无评价</div>
            <div v-else class="review-list">
              <div v-for="r in reviews" :key="r.id" class="review-item">
                <div class="r-head">
                  <span class="r-name">{{ r.username || '用户' }}</span>
                  <RatingStars :model-value="r.rating" :readonly="true" :size="16" />
                  <span class="r-time">{{ r.createTime }}</span>
                </div>
                <div class="r-content">{{ r.content }}</div>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </template>
    <EmptyState v-else-if="!loading" text="商品不存在" />
  </div>
</template>

<style lang="scss" scoped>
.product-detail { padding: 8px 0 24px; }
.main { margin-bottom: 16px; }
.top { display: grid; grid-template-columns: 360px 1fr; gap: 24px; }
.main-img { width: 360px; aspect-ratio: 1; background: #f5f5f5; border-radius: var(--radius-md); }
.img-fallback { display:flex; align-items:center; justify-content:center; width:100%; height:100%; color: var(--color-text-secondary); }
.name { margin: 0 0 12px; font-size: 20px; }
.price-row { margin: 12px 0; }
.meta {
  display: flex; gap: 16px;
  font-size: 13px; color: var(--color-text-secondary);
  margin: 8px 0;
}
.tags { display: flex; gap: 6px; margin: 12px 0; }
.sku, .qty {
  display: flex; gap: 12px; align-items: center;
  margin-top: 16px;
}
.label { font-size: 14px; color: var(--color-text-regular); width: 36px; }
.tabs-card { margin-bottom: 16px; }
.desc { line-height: 1.8; }
.muted { color: var(--color-text-secondary); padding: 12px 0; font-size: 13px; }
.review-list { display: flex; flex-direction: column; gap: 12px; }
.review-item { padding: 10px 0; border-bottom: 1px dashed #f0f0f0; }
.review-item:last-child { border-bottom: none; }
.r-head { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--color-text-secondary); }
.r-name { color: var(--color-text-primary); font-weight: 500; }
.r-time { margin-left: auto; }
.r-content { margin-top: 6px; font-size: 14px; line-height: 1.6; color: var(--color-text-primary); }
.action-bar {
  display: flex;
  gap: 12px;
  width: min(100%, 360px);
  margin-top: 32px;
}
.action-btn {
  flex: 1;
  height: 44px;
  font-size: 15px;
  font-weight: 600;
  border-radius: 6px;
  margin: 0;
}
.cart-btn {
  background: #fff7e6;
  border-color: #ffd591;
  color: #d46b08;
  &:hover, &:focus {
    background: #ffe7ba;
    border-color: #ffc069;
    color: #ad4e00;
  }
}
.buy-btn {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  border-color: var(--color-primary);
}
</style>