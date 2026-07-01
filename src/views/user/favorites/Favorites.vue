<script setup>
import { onMounted, ref } from 'vue'
import { listFavorites, deleteFavorite } from '@/api/user/favorite'
import ProductCard from '@/components/ProductCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'
import { ElMessage } from 'element-plus'

const list = ref([])
const loading = ref(true)

const load = async () => {
  loading.value = true
  try {
    const data = (await listFavorites()) ?? []
    list.value = Array.isArray(data) ? data : (data.list ?? [])
  } catch { list.value = [] }
  finally { loading.value = false }
}
onMounted(load)

const onUnlike = async (item) => {
  try {
    await deleteFavorite(item.id ?? item.productId)
    ElMessage.success('已取消收藏')
    load()
  } catch { /* 拦截器已处理 */ }
}
</script>

<template>
  <LoadingMask :show="loading" text="加载收藏...">
    <div v-if="list.length" class="grid">
      <div v-for="p in list" :key="p.id ?? p.productId" class="item">
        <ProductCard :product="p" />
        <el-button size="small" text type="danger" @click="onUnlike(p)">取消收藏</el-button>
      </div>
    </div>
    <EmptyState v-else-if="!loading" text="暂无收藏" />
  </LoadingMask>
</template>

<style lang="scss" scoped>
.grid {
  display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 12px; padding: 12px;
}
.item { background: #fff; border-radius: var(--radius-md); padding: 8px; }
</style>
