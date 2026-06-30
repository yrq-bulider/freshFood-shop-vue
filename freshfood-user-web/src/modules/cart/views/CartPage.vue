<script setup>
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { useCartStore } from '../store'
import EmptyState from '@/components/EmptyState.vue'
import PriceText from '@/components/PriceText.vue'
import CartItem from '../components/CartItem.vue'

const cart = useCartStore()
const router = useRouter()

onMounted(() => cart.fetchCart())

const allSelected = computed({
  get: () => cart.isAllSelected,
  set: (v) => cart.toggleSelectAll(v),
})

const onSelect = (item, v) => cart.toggleSelect(item.id, v)
const onQty = (item, qty) => cart.updateQty(item.id, qty)
const onRemove = async (item) => {
  try {
    await ElMessageBox.confirm(`删除「${item.productName}」？`, '提示', {
      type: 'warning',
    })
    await cart.removeItem(item.id)
  } catch {
    /* cancel */
  }
}

const onCheckout = () => {
  if (!cart.selectedItems.length) return
  router.push({
    path: '/checkout',
    query: { ids: cart.selectedIds.join(',') },
  })
}
</script>

<template>
  <div class="cart-page">
    <div v-if="cart.list.length" class="cart-list">
      <div class="select-all">
        <el-checkbox v-model="allSelected">全选</el-checkbox>
        <span v-if="cart.invalidCount" class="invalid-tip">
          含 {{ cart.invalidCount }} 件失效商品
        </span>
      </div>
      <CartItem
        v-for="item in cart.list"
        :key="item.id"
        :item="item"
        @select="(v) => onSelect(item, v)"
        @update:qty="(v) => onQty(item, v)"
        @remove="onRemove(item)"
      />
    </div>
    <EmptyState v-else text="购物车空空如也" />

    <div v-if="cart.list.length" class="footer">
      <div class="amount">
        合计：<PriceText :value="cart.selectedAmount" size="lg" color="danger" />
      </div>
      <el-button
        type="primary"
        size="large"
        :disabled="!cart.selectedItems.length"
        @click="onCheckout"
      >
        结算({{ cart.selectedItems.length }})
      </el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.cart-page { padding: 8px 0 80px; }
.select-all {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  background: #fff;
  border-radius: var(--radius-md);
  margin-bottom: 8px;
}
.invalid-tip {
  font-size: 12px;
  color: var(--color-warning);
}
.cart-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.footer {
  position: fixed;
  bottom: var(--tabbar-height);
  left: 0;
  right: 0;
  background: #fff;
  padding: 12px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.06);
  z-index: 5;
}
.amount {
  font-size: 14px;
  color: var(--color-text-regular);
}
</style>