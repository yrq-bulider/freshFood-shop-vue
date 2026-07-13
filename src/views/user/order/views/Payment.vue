<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getOrder, payOrder } from '@/api/user/order'
import PriceText from '@/components/PriceText.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const route = useRoute()
const router = useRouter()

const orderId = route.params.orderId
const order = ref(null)
const loading = ref(true)
const paying = ref(false)
const countdown = ref(0)
const hasExpire = ref(false)
let timer = null

const load = async () => {
  loading.value = true
  try {
    order.value = (await getOrder(orderId)) ?? null
    startCountdown()
  } catch {
    order.value = null
  } finally {
    loading.value = false
  }
}

const startCountdown = () => {
  if (!order.value?.expireTime) { hasExpire.value = false; return }
  hasExpire.value = true
  const expire = new Date(order.value.expireTime.replace(/-/g, '/')).getTime()
  const tick = () => {
    const left = Math.max(0, Math.floor((expire - Date.now()) / 1000))
    countdown.value = left
    if (left <= 0) { clearInterval(timer); timer = null }
  }
  tick()
  timer = setInterval(tick, 1000)
}

onMounted(load)
onBeforeUnmount(() => { if (timer) clearInterval(timer) })

const formatTime = (s) => {
  const m = Math.floor(s / 60).toString().padStart(2, '0')
  const ss = (s % 60).toString().padStart(2, '0')
  return `${m}:${ss}`
}

const onPay = async (method = 'MOCK') => {
  paying.value = true
  try {
    await payOrder(orderId, { payMethod: method })
    ElMessage.success('支付成功')
    router.replace({ name: 'UserOrderDetail', params: { id: orderId } })
  } catch { /* 拦截器已弹错 */ }
  finally { paying.value = false }
}

const onCancel = () => router.replace({ name: 'UserOrderDetail', params: { id: orderId } })
</script>

<template>
  <LoadingMask :show="loading" text="加载支付页...">
    <div v-if="order" class="payment">
      <div class="amount-card">
        <div class="label">应付金额</div>
        <div class="amount"><PriceText :value="order.payableAmount" size="xl" color="danger" /></div>
        <div v-if="hasExpire">
          <div v-if="countdown > 0" class="countdown">剩余支付时间 {{ formatTime(countdown) }}</div>
          <div v-else class="countdown expired">订单已超时</div>
        </div>
      </div>

      <div class="methods">
        <div class="method" @click="onPay('MOCK')">
          <div class="m-info"><div class="m-name">模拟支付</div><div class="m-desc">开发测试用</div></div>
          <el-icon><ArrowRight /></el-icon>
        </div>
        <div class="method disabled" @click="ElMessage.info('暂未接入')">
          <div class="m-info"><div class="m-name">支付宝</div><div class="m-desc">暂未接入</div></div>
          <el-icon><ArrowRight /></el-icon>
        </div>
        <div class="method disabled" @click="ElMessage.info('暂未接入')">
          <div class="m-info"><div class="m-name">微信支付</div><div class="m-desc">暂未接入</div></div>
          <el-icon><ArrowRight /></el-icon>
        </div>
      </div>

      <div class="bottom-actions">
        <el-button @click="onCancel">查看订单</el-button>
      </div>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.payment { padding: 24px 16px; }
.amount-card {
  background: var(--color-primary);
  color: #fff; padding: 28px 16px; text-align: center; margin-bottom: 16px;
}
.label { font-size: 13px; opacity: 0.9; }
.amount { margin: 8px 0; font-size: 32px; font-weight: 600; }
.countdown { font-size: 12px; opacity: 0.9; }
.countdown.expired { color: #ffd700; }
.methods { background: #fff; border: 1px solid #f0f0f0; }
.method {
  display: flex; gap: 12px; align-items: center; padding: 14px 16px;
  border-bottom: 1px solid #f0f0f0; cursor: pointer;
  &:last-child { border-bottom: none; }
  &.disabled { opacity: 0.5; }
}
.m-info { flex: 1; }
.m-name { font-size: 15px; }
.m-desc { font-size: 12px; color: #8c8c8c; margin-top: 2px; }
.bottom-actions { margin-top: 16px; text-align: center; }
</style>
