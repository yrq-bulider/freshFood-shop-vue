<script setup>
import PriceText from '@/components/PriceText.vue'

const props = defineProps({
  item: { type: Object, required: true },
  // 期望: { id, skuId, productName, spec, price, quantity, selected, valid, stock, image }
})
const emit = defineEmits(['select', 'update:qty', 'remove'])

const onChange = (val) => emit('update:qty', val)
</script>

<template>
  <div class="cart-item" :class="{ invalid: !item.valid }">
    <el-checkbox
      :model-value="item.selected"
      :disabled="!item.valid"
      @change="(v) => emit('select', v)"
    />
    <el-image :src="item.image" fit="cover" class="cover">
      <template #error><div class="fallback">暂无图</div></template>
    </el-image>
    <div class="info">
      <div class="name">{{ item.productName }}</div>
      <div class="spec">{{ item.spec }}</div>
      <div v-if="!item.valid" class="invalid-tag">已失效</div>
    </div>
    <div class="right">
      <PriceText :value="item.price" size="md" color="danger" />
      <el-input-number
        :model-value="item.quantity"
        :min="1"
        :max="item.stock || 99"
        size="small"
        :disabled="!item.valid"
        @change="onChange"
      />
      <el-link type="danger" :underline="false" @click="emit('remove')">删除</el-link>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.cart-item {
  display: grid;
  grid-template-columns: 32px 80px 1fr auto;
  gap: 12px;
  padding: 12px;
  background: #fff;
  border-radius: var(--radius-md);
  align-items: center;
  &.invalid { opacity: 0.6; }
}
.cover {
  width: 80px;
  aspect-ratio: 1;
  background: #f5f5f5;
  border-radius: var(--radius-sm);
}
.fallback {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  font-size: 12px;
  color: var(--color-text-secondary);
}
.name { font-size: 14px; }
.spec {
  font-size: 12px;
  color: var(--color-text-secondary);
  margin-top: 4px;
}
.invalid-tag {
  color: var(--color-danger);
  font-size: 12px;
  margin-top: 4px;
}
.right {
  display: flex;
  align-items: center;
  gap: 16px;
}
</style>
