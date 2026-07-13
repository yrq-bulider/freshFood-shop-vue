<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { listOrders } from '@/api/merchant/order'
import { useAuthStore } from '@/stores/auth'
import LoadingMask from '@/components/LoadingMask.vue'

const router = useRouter()
const auth = useAuthStore()
const loading = ref(false)
const kpi = ref({
  pendingShip: 0,
  shipping: 0,
  totalOrders: 0,
})
const recentOrders = ref([])

const fmtMoney = (n) => `¥${Number(n ?? 0).toFixed(2)}`

const load = async () => {
  loading.value = true
  try {
    const [pendingShip, shipping, total] = await Promise.all([
      listOrders({ status: 2, pageNum: 1, pageSize: 1 }).catch(() => null),
      listOrders({ status: 3, pageNum: 1, pageSize: 1 }).catch(() => null),
      listOrders({ pageNum: 1, pageSize: 5 }).catch(() => null),
    ])
    kpi.value.pendingShip = pendingShip?.total ?? 0
    kpi.value.shipping = shipping?.total ?? 0
    kpi.value.totalOrders = total?.total ?? 0
    recentOrders.value = total?.list ?? total?.records ?? []
  } catch (e) {
    ElMessage.error('加载工作台失败：' + (e?.message ?? ''))
  } finally {
    loading.value = false
  }
}

const goOrders = () => router.push('/merchant/orders')

const statusLabel = (s) => {
  const map = { 1: '待付款', 2: '待发货', 3: '已发货', 4: '已完成', 5: '已取消' }
  return map[s] ?? '未知'
}
const statusType = (s) => {
  const map = { 1: 'warning', 2: 'primary', 3: 'info', 4: 'success', 5: 'danger' }
  return map[s] ?? 'info'
}

onMounted(load)
</script>

<template>
  <LoadingMask :show="loading" text="加载工作台...">
    <div class="merchant-dashboard">
      <el-card class="welcome">
        <div class="welcome-content">
          <div class="welcome-text">
            <h2>{{ auth.userInfo?.shopName || auth.userInfo?.username || '商家' }}</h2>
            <p class="muted">今日待处理 {{ kpi.pendingShip }} 单</p>
          </div>
        </div>
      </el-card>

      <div class="kpi-grid">
        <el-card class="kpi-card" shadow="hover" @click="goOrders" style="cursor: pointer">
          <div class="kpi-label">待发货订单</div>
          <div class="kpi-value">{{ kpi.pendingShip }}</div>
          <div class="kpi-hint">点击前往处理</div>
        </el-card>
        <el-card class="kpi-card" shadow="hover" @click="goOrders" style="cursor: pointer">
          <div class="kpi-label">已发货</div>
          <div class="kpi-value">{{ kpi.shipping }}</div>
          <div class="kpi-hint">等待买家确认收货</div>
        </el-card>
        <el-card class="kpi-card" shadow="hover">
          <div class="kpi-label">订单总数</div>
          <div class="kpi-value">{{ kpi.totalOrders }}</div>
          <div class="kpi-hint">累计订单数</div>
        </el-card>
      </div>

      <el-card>
        <template #header>
          <div class="card-header">
            <span>最近订单</span>
            <el-button text type="primary" @click="goOrders">查看全部 ›</el-button>
          </div>
        </template>
        <el-table v-if="recentOrders.length" :data="recentOrders" stripe>
          <el-table-column prop="orderNo" label="订单号" width="180" />
          <el-table-column prop="userName" label="买家" width="120" />
          <el-table-column label="金额" width="120">
            <template #default="{ row }">{{ fmtMoney(row.totalAmount) }}</template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="statusType(row.status)">{{ statusLabel(row.status) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="下单时间" />
        </el-table>
        <div v-else class="empty">暂无订单</div>
      </el-card>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.merchant-dashboard { display: flex; flex-direction: column; gap: 16px; }
.welcome-content { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
.welcome-text h2 { margin: 0; font-size: 18px; font-weight: 500; }
.muted { color: #8c8c8c; font-size: 13px; margin: 4px 0 0 0; }
.kpi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.kpi-card { text-align: center; }
.kpi-label { color: #8c8c8c; font-size: 13px; }
.kpi-value { font-size: 24px; font-weight: 600; color: var(--color-primary); margin: 6px 0; }
.kpi-hint { font-size: 11px; color: #8c8c8c; }
.card-header { display: flex; justify-content: space-between; align-items: center; font-weight: 500; }
.empty { text-align: center; padding: 24px; color: #8c8c8c; font-size: 13px; }
@media (max-width: 900px) { .kpi-grid { grid-template-columns: repeat(2, 1fr); } }
</style>