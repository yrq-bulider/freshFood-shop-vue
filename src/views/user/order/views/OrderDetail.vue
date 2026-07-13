<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
import { getOrder, confirmOrder } from '@/api/user/order'
import OrderItem from '@/components/OrderItem.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const route = useRoute()
const router = useRouter()

const orderId = route.params.id
const order = ref(null)
const loading = ref(true)

const load = async () => {
  loading.value = true
  try {
    order.value = (await getOrder(orderId)) ?? null
  } catch {
    order.value = null
  } finally {
    loading.value = false
  }
}
onMounted(load)

const timeline = computed(() => {
  const o = order.value
  if (!o) return []
  return [
    { label: '下单时间', value: o.createTime },
    { label: '支付时间', value: o.payTime },
    { label: '发货时间', value: o.shipTime },
    // 文档说 confirmTime，实际响应可能缺失；同时兼容 finishTime
    { label: '完成时间', value: o.confirmTime || o.finishTime },
  ].filter(t => t.value)
})

const onAction = async (key) => {
  try {
    if (key === 'pay') {
      router.push({ name: 'UserPayment', params: { orderId } })
    } else if (key === 'confirm') {
      await ElMessageBox.confirm('确认已收到货？', '提示', { type: 'warning' }).catch(() => { throw new Error('cancel') })
      await confirmOrder(orderId)
      ElMessage.success('已确认收货'); load()
    } else if (key === 'review') {
      const first = order.value?.items?.[0]
      router.push({
        name: 'UserReviewCreate',
        params: { orderId },
        query: { orderItemId: first?.id ?? 0 },
      })
    }
  } catch (e) {
    if (e?.message !== 'cancel') { /* 拦截器已处理 */ }
  }
}
</script>

<template>
  <LoadingMask :show="loading" text="加载订单详情...">
    <div v-if="order" class="order-detail">
      <div class="status-bar">
        <OrderItem :order="order" :show-actions="false" />
      </div>

      <div v-if="order.receiverName" class="info-card">
        <div class="info-title">收货信息</div>
        <div class="info-row">
          <span>{{ order.receiverName }} {{ order.receiverPhone }}</span>
        </div>
        <div class="info-row addr">{{ order.receiverAddress }}</div>
      </div>

      <div class="info-card">
        <div class="info-title">订单信息</div>
        <div v-for="t in timeline" :key="t.label" class="info-row">
          <span class="lbl">{{ t.label }}</span>
          <span class="val">{{ t.value }}</span>
        </div>
        <div class="info-row">
          <span class="lbl">订单号</span>
          <span class="val">{{ order.orderId }}</span>
        </div>
        <div v-if="order.remark" class="info-row">
          <span class="lbl">备注</span>
          <span class="val">{{ order.remark }}</span>
        </div>
      </div>

      <div class="bottom-bar">
        <el-button v-if="order.status === 4" @click="onAction('review')">去评价</el-button>
        <el-button v-if="order.status === 3" type="primary" @click="onAction('confirm')">确认收货</el-button>
        <el-button v-if="order.status === 1" type="primary" @click="onAction('pay')">去支付</el-button>
      </div>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.order-detail { padding: 12px 12px 100px; }
.status-bar { margin-bottom: 12px; }
.info-card { background: #fff; border-radius: var(--radius-md); padding: 12px; margin-bottom: 12px; }
.info-title { font-size: 14px; font-weight: 600; margin-bottom: 8px; }
.info-row { display: flex; justify-content: space-between; padding: 4px 0; font-size: 13px; }
.info-row.addr { display: block; color: var(--color-text-secondary); }
.lbl { color: var(--color-text-secondary); }
.val { color: var(--color-text-primary); }
.bottom-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: #fff; padding: 12px 16px; display: flex; gap: 8px; justify-content: flex-end;
  border-top: 1px solid #eee; z-index: 10;
}
</style>
