<script setup>
import { useRouter } from 'vue-router'
import PriceText from './PriceText.vue'

const props = defineProps({
  product: { type: Object, required: true },
})

const router = useRouter()
const goDetail = () => router.push(`/user/product/${props.product.productId ?? props.product.id}`)
</script>

<template>
  <div class="product-card" @click="goDetail">
    <el-image :src="product.mainImage" fit="cover" class="cover" lazy>
      <template #error>
        <div class="img-fallback">暂无图片</div>
      </template>
    </el-image>
    <div class="info">
      <div class="name" :title="product.name">{{ product.name }}</div>
      <div class="price-row">
        <PriceText :value="product.minPrice ?? product.price" size="lg" color="danger" />
        <PriceText
          v-if="product.originalPrice && product.originalPrice !== (product.minPrice ?? product.price)"
          :value="product.originalPrice"
          size="sm"
          color="regular"
        />
      </div>
      <div class="meta">已售 {{ product.sales ?? 0 }}</div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.product-card {
  background: #fff;
  border: 1px solid #f0f0f0;
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.15s;

  &:hover { border-color: var(--color-primary); }
}
.cover {
  width: 100%;
  aspect-ratio: 1;
  display: block;
  background: #fafafa;
}
.img-fallback {
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
  font-size: 12px;
  color: #bfbfbf;
  background: #fafafa;
}
.info {
  padding: 10px;
}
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
.price-row {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-top: 6px;
}
.meta {
  font-size: 11px;
  color: #8c8c8c;
  margin-top: 4px;
}
</style>