<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { searchProducts } from '@/api/user/search'
import { usePagination } from '@/composables/usePagination'
import EmptyState from '@/components/EmptyState.vue'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const categoryId = computed(() => Number(route.params.id))

const { list, loading, reload, params } = usePagination(
  (p) => searchProducts({ ...p, categoryId: categoryId.value }),
  { pageSize: 20, manual: true, extra: { sort: 'sales_desc' } },
)

watch(categoryId, (id) => { if (id) reload({ categoryId: id }) }, { immediate: true })
</script>

<template>
  <div class="product-list">
    <div v-if="list.length" v-loading="loading" class="grid">
      <ProductCard v-for="p in list" :key="p.productId ?? p.id" :product="p" />
    </div>
    <EmptyState v-else-if="!loading" text="该分类暂无商品" />
  </div>
</template>

<style lang="scss" scoped>
.product-list { padding: 8px 0; }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
}
</style>
