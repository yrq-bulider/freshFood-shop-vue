<script setup>
import { computed, onMounted, ref } from 'vue'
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
// 防抖锁：避免连点删除叠加多个 ElMessageBox
const removing = ref(false)
const onRemove = async (item) => {
  if (removing.value) return
  removing.value = true
  try {
    await ElMessageBox.confirm(`删除「${item.productName}」？`, '提示', {
      type: 'warning',
      confirmButtonText: '删除',
      cancelButtonText: '取消',
      // lockScroll 默认 true，避免与全屏遮罩冲突
      lockScroll: true,
    })
    await cart.removeItem(item.id)
  } catch { /* cancel */ }
  finally {
    removing.value = false
  }
}

const goCheckout = () => {
  if (!cart.selectedItems.length) return
  router.push({
    name: 'UserCheckout',
    query: { cartIds: cart.selectedIds.join(',') },
  })
}

const goShopping = () => router.push('/user/home')
</script>

<template>
  <div class="cart-page">
    <div v-if="cart.loading && !cart.list.length" class="loading-tip">加载中…</div>

    <div v-else-if="cart.list.length">
      <div class="select-all">
        <el-checkbox v-model="allSelected">
          <span class="all-text">全选</span>
        </el-checkbox>
        <span v-if="cart.invalidCount" class="invalid-tip">
          含 {{ cart.invalidCount }} 件失效商品
        </span>
      </div>
      <div class="cart-list">
        <CartItem
          v-for="item in cart.list"
          :key="item.id"
          :item="item"
          @select="(v) => onSelect(item, v)"
          @update:qty="(v) => onQty(item, v)"
          @remove="onRemove(item)"
        />
      </div>
    </div>

    <div v-else class="empty-state">
      <p class="empty-text">购物车空空如也</p>
      <el-button type="primary" @click="goShopping">去逛逛</el-button>
    </div>

    <div v-if="cart.list.length" class="footer">
      <div class="amount">
        合计：<PriceText :value="cart.selectedAmount" size="lg" color="danger" />
      </div>
      <el-button
        type="primary"
        size="large"
        :disabled="!cart.selectedItems.length"
        class="checkout-btn"
        @click="goCheckout"
      >
        去结算({{ cart.selectedIds.length }})
      </el-button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.cart-page { padding: 8px 0 80px; }

.loading-tip {
  text-align: center;
  color: var(--color-text-secondary);
  padding: 40px 0;
  font-size: 13px;
}

.select-all {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  background: #fff;
  border-radius: var(--radius-md);
  margin-bottom: 10px;
  box-shadow: var(--shadow-card);
}
.all-text {
  font-size: 14px;
  color: var(--color-text-primary);
}
.invalid-tip {
  font-size: 12px;
  color: var(--color-warning);
}
.cart-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.empty-state {
  text-align: center;
  padding: 60px 24px;
  background: #fff;
  border: 1px solid #f0f0f0;
}
.empty-text {
  color: #8c8c8c;
  font-size: 14px;
  margin: 0 0 20px;
}

.footer {
  position: fixed;
  bottom: var(--tabbar-height);
  left: 0;
  right: 0;
  background: #fff;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #e8e8e8;
  z-index: 50;
}
.amount {
  font-size: 14px;
  color: var(--color-text-regular);
  display: flex;
  align-items: center;
  gap: 4px;
}
.checkout-btn {
  min-width: 110px;
}
</style>
