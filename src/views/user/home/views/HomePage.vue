<script setup>
import { onMounted, ref } from 'vue'
import { getBanners, getCategories, getRecommendations } from '@/api/user/home'
import LoadingMask from '@/components/LoadingMask.vue'
import EmptyState from '@/components/EmptyState.vue'
import BannerCarousel from '../components/BannerCarousel.vue'
import CategoryGrid from '../components/CategoryGrid.vue'
import RecommendList from '../components/RecommendList.vue'

const banners = ref([])
const categories = ref([])
const products = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  loading.value = true
  try {
    const [b, c, r] = await Promise.all([
      getBanners().catch(() => []),
      getCategories().catch(() => []),
      getRecommendations().catch(() => []),
    ])
    banners.value = b ?? []
    categories.value = c ?? []
    products.value = r ?? []
  } catch (e) {
    error.value = e
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <LoadingMask :show="loading" text="加载首页...">
    <BannerCarousel :banners="banners" />
    <CategoryGrid :categories="categories" />
    <div class="section-title">为你推荐</div>
    <RecommendList :products="products" />
    <EmptyState v-if="!loading && !banners.length && !categories.length && !products.length" text="首页暂无内容" />
  </LoadingMask>
</template>

<style lang="scss" scoped>
.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: 16px 0 8px;
  padding-left: 8px;
  border-left: 3px solid var(--color-primary);
}
</style>
