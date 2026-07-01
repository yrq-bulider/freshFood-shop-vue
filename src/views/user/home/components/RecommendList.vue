<script setup>
import ProductCard from '@/components/ProductCard.vue'

defineProps({
  products: { type: Array, default: () => [] },
  // 期望: [{ id, name, mainImage, price, sales, originalPrice? }]
})
</script>

<template>
  <div v-if="products.length" class="recommend-grid">
    <ProductCard v-for="p in products" :key="p.id" :product="p" />
  </div>
  <el-empty v-else description="暂无推荐" />
</template>

<style lang="scss" scoped>
.recommend-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
  padding: 8px 0 24px;
}
</style>
