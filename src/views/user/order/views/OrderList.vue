<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { listOrders, cancelOrder, confirmOrder, rebuyOrder } from '@/api/user/order'
import OrderItem from '@/components/OrderItem.vue'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const router = useRouter()

const tabs = [
  { value: 0, label: '全部' },
  { value: 1, label: '待付款' },
  { value: 2, label: '待发货' },
  { value: 3, label: '待收货' },
  { value: 4, label: '待评价' },
  { value: 5, label: '已完成' },
]

const activeTab = ref(1)
const list = ref([])
const loading = ref(false)
const finished = ref(false)
const pageNum = ref(1)
const pageSize = 10

const reset = () => {
  list.value = []
  pageNum.value = 1
  finished.value = false
}

const load = async () => {
  if (loading.value || finished.value) return
  loading.value = true
  try {
    const data = (await listOrders({ status: activeTab.value, pageNum: pageNum.value, pageSize })) ?? {}
    const items = data.list ?? (Array.isArray(data) ? data : [])
    if (pageNum.value === 1) list.value = items
    else list.value.push(...items)
    if (items.length < pageSize) finished.value = true
    else pageNum.value++
  } catch {
    if (pageNum.value === 1) list.value = []
    finished.value = true
  } finally {
    loading.value = false
  }
}

watch(activeTab, () => { reset(); load() })
onMounted(load)

const onAction = async ({ key, order }) => {
  try {
    if (key === 'cancel') {
      await ElMessageBox.confirm('确认取消该订单？', '提示', { type: 'warning' }).catch(() => { throw new Error('cancel') })
      await cancelOrder(order.orderId)
      ElMessage.success('已取消')
    } else if (key === 'pay') {
      router.push(`/pay/${order.orderId}`)
      return
    } else if (key === 'confirm') {
      await ElMessageBox.confirm('确认已收到货？', '提示', { type: 'warning' }).catch(() => { throw new Error('cancel') })
      await confirmOrder(order.orderId)
      ElMessage.success('已确认收货')
    } else if (key === 'review') {
      router.push(`/review/create/${order.items?.[0]?.id ?? 0}?orderId=${order.orderId}`)
      return
    } else if (key === 'rebuy') {
      await rebuyOrder(order.orderId)
      ElMessage.success('商品已加入购物车')
    }
    reset(); load()
  } catch (e) {
    if (e?.message !== 'cancel') { /* 拦截器已处理 */ }
  }
}
</script>

<template>
  <div class="order-list">
    <div class="tabs">
      <div
        v-for="t in tabs"
        :key="t.value"
        class="tab"
        :class="{ active: activeTab === t.value }"
        @click="activeTab = t.value"
      >{{ t.label }}</div>
    </div>

    <LoadingMask :show="loading && !list.length" text="加载订单...">
      <div v-if="list.length" class="list">
        <OrderItem
          v-for="o in list"
          :key="o.orderId"
          :order="o"
          @click="router.push(`/order/${o.orderId}`)"
          @cancel="onAction({ key: 'cancel', order: o })"
          @pay="onAction({ key: 'pay', order: o })"
          @confirm="onAction({ key: 'confirm', order: o })"
          @review="onAction({ key: 'review', order: o })"
          @rebuy="onAction({ key: 'rebuy', order: o })"
          @logistics="router.push(`/order/${o.orderId}/logistics`)"
        />
        <div v-if="finished" class="finished">—— 没有更多了 ——</div>
        <div v-else-if="loading" class="loading-more">加载中...</div>
        <div v-else class="load-more" @click="load">点击加载更多</div>
      </div>
      <EmptyState v-else-if="!loading" text="暂无订单" />
    </LoadingMask>
  </div>
</template>

<style lang="scss" scoped>
.order-list { padding-bottom: 20px; }
.tabs {
  position: sticky; top: 0; z-index: 5;
  display: flex; background: #fff; border-bottom: 1px solid #eee;
  overflow-x: auto;
}
.tab {
  flex: 1; min-width: 70px; padding: 12px 8px; text-align: center;
  font-size: 14px; color: var(--color-text-regular); cursor: pointer; white-space: nowrap;
  &.active { color: var(--color-primary); font-weight: 600; border-bottom: 2px solid var(--color-primary); }
}
.list { padding: 12px; }
.finished, .loading-more, .load-more {
  text-align: center; padding: 16px; font-size: 13px; color: var(--color-text-secondary);
}
.load-more { cursor: pointer; color: var(--color-primary); }
</style>
