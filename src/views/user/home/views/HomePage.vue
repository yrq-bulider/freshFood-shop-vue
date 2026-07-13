<script setup>
import { onMounted, ref } from 'vue'
import { getCategories } from '@/api/user/home'
import LoadingMask from '@/components/LoadingMask.vue'
import EmptyState from '@/components/EmptyState.vue'
import CategoryGrid from '../components/CategoryGrid.vue'

const categories = ref([])
const loading = ref(true)

onMounted(async () => {
  loading.value = true
  try {
    categories.value = (await getCategories().catch(() => [])) ?? []
  } catch { /* 静默 */ }
  finally { loading.value = false }
})
</script>

<template>
  <LoadingMask :show="loading" text="加载首页...">
    <div class="home">
      <CategoryGrid :categories="categories" />

      <EmptyState
        v-if="!loading && !categories.length"
        text="首页暂无内容"
      />
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-bottom: 8px;
}
</style>