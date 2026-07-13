<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { searchProducts } from '@/api/user/search'
import { usePagination } from '@/composables/usePagination'
import EmptyState from '@/components/EmptyState.vue'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()
const categoryId = computed(() => Number(route.params.id))

const { list, loading, reload, finished } = usePagination(
  (p) => searchProducts({ ...p, categoryId: categoryId.value }),
  { pageSize: 20, manual: true, extra: { sort: 'sales_desc' } },
)

watch(categoryId, (id) => { if (id) reload({ categoryId: id }) }, { immediate: true })

const goHome = () => router.push('/user/home')
</script>

<template>
  <div class="product-list">
    <div v-if="list.length" v-loading="loading" class="grid">
      <ProductCard v-for="p in list" :key="p.productId ?? p.id" :product="p" />
    </div>
    <div v-else-if="!loading" class="empty-wrap">
      <EmptyState text="该分类暂无商品" height="200px" />
      <el-button type="primary" round @click="goHome">去首页逛逛</el-button>
    </div>
    <div v-if="finished && list.length" class="finished">—— 没有更多了 ——</div>
  </div>
</template>

<style lang="scss" scoped>
.product-list { padding: 8px 0; }
.grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  @media (max-width: 1100px) { grid-template-columns: repeat(3, 1fr); }
  @media (max-width: 640px)  { grid-template-columns: repeat(2, 1fr); }
  gap: 12px;
}
.empty-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding-top: 24px;
}
.finished {
  text-align: center;
  padding: 16px;
  font-size: 13px;
  color: var(--color-text-secondary);
}
</style>
