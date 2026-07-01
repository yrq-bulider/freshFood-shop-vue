<script setup>
import { useRouter } from 'vue-router'
import PriceText from './PriceText.vue'

const props = defineProps({
  product: { type: Object, required: true },
  // 期望 product: { id, name, mainImage, price, sales, originalPrice? }
})

const router = useRouter()
const goDetail = () => router.push(`/product/${props.product.id}`)
</script>

<template>
  <el-card shadow="hover" class="product-card" @click="goDetail">
    <el-image
      :src="product.mainImage"
      fit="cover"
      class="cover"
      lazy
    >
      <template #error>
        <div class="img-fallback">暂无图</div>
      </template>
    </el-image>
    <div class="info">
      <div class="name" :title="product.name">{{ product.name }}</div>
      <div class="price-row">
        <PriceText :value="product.price" size="lg" color="danger" />
        <PriceText
          v-if="product.originalPrice && product.originalPrice !== product.price"
          :value="product.originalPrice"
          size="sm"
          color="regular"
        />
      </div>
      <div class="meta">
        <span>已售 {{ product.sales ?? 0 }}+</span>
      </div>
    </div>
  </el-card>
</template>

<style lang="scss" scoped>
.product-card {
  cursor: pointer;
  transition: transform 0.2s;
  border: none;
  &:hover { transform: translateY(-2px); }
  :deep(.el-card__body) { padding: 8px; }
}
.cover {
  width: 100%;
  aspect-ratio: 1;
  background: #f5f5f5;
  border-radius: var(--radius-sm);
}
.img-fallback {
  display: flex; align-items: center; justify-content: center;
  width: 100%; height: 100%; color: var(--color-text-secondary);
}
.info { padding: 8px 4px 4px; }
.name {
  font-size: 13px;
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  line-height: 1.4;
  min-height: 36px;
}
.price-row { display: flex; align-items: baseline; gap: 6px; margin-top: 6px; }
.meta {
  font-size: 12px;
  color: var(--color-text-secondary);
  margin-top: 4px;
}
</style>
