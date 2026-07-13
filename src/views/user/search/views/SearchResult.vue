<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { searchProducts } from '@/api/user/search'
import { usePagination } from '@/composables/usePagination'
import EmptyState from '@/components/EmptyState.vue'
import ProductCard from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()

const keyword = computed(() => route.query.keyword ?? '')

const { list, loading, reload, params } = usePagination(
  (p) => searchProducts({ ...p, keyword: keyword.value }),
  { pageSize: 20, manual: true },
)

const sortOptions = [
  { value: 'sales_desc', label: '销量优先' },
  { value: 'price_asc', label: '价格升序' },
  { value: 'price_desc', label: '价格降序' },
  { value: 'new', label: '最新上架' },
]

const onSortChange = (v) => {
  params.sort = v
  reload()
}

watch(keyword, (kw) => {
  if (kw) reload({ keyword: kw })
}, { immediate: true })
</script>

<template>
  <div class="search-result">
    <div class="head">
      <span class="keyword">「{{ keyword }}」的搜索结果</span>
      <el-select :model-value="params.sort" placeholder="排序" size="small" style="width: 140px" @change="onSortChange">
        <el-option v-for="s in sortOptions" :key="s.value" :label="s.label" :value="s.value" />
      </el-select>
    </div>

    <div v-if="list.length" v-loading="loading" class="grid">
      <ProductCard v-for="p in list" :key="p.productId ?? p.id" :product="p" />
    </div>
    <EmptyState v-else-if="!loading" text="未找到相关商品" />
  </div>
</template>

<style lang="scss" scoped>
.search-result { padding: 8px 0; }
.head {
  display: flex; justify-content: space-between; align-items: center;
  margin-bottom: 12px;
  font-size: 14px;
  color: var(--color-text-regular);
}
.keyword { color: var(--color-text-primary); font-weight: 500; }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
}
</style>
