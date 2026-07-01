<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
import { listUsers } from '@/api/admin/user'
import { listMerchants } from '@/api/admin/merchant'
import { listPendingProducts } from '@/api/admin/product'
import { listOrders } from '@/api/admin/order'
import LoadingMask from '@/components/LoadingMask.vue'

const router = useRouter()

const loading = ref(false)
const kpi = ref({
  userCount: 0,
  merchantCount: 0,
  todayOrders: 0,
  todayGmv: 0,
  pendingMerchants: 0,
  pendingProducts: 0,
})

const recentMerchants = ref([])
const recentProducts = ref([])
const recentOrders = ref([])

const load = async () => {
  loading.value = true
  try {
    const [u, m, p, o] = await Promise.all([
      listUsers({ pageNum: 1, pageSize: 1 }).catch(() => null),
      listMerchants({ pageNum: 1, pageSize: 5, status: 0 }).catch(() => null),
      listPendingProducts({ pageNum: 1, pageSize: 5 }).catch(() => null),
      listOrders({ pageNum: 1, pageSize: 5 }).catch(() => null),
    ])
    kpi.value.userCount = u?.total ?? 0
    kpi.value.merchantCount = (m?.total) ?? 0
    kpi.value.pendingMerchants = m?.total ?? 0
    kpi.value.pendingProducts = p?.total ?? 0
    kpi.value.todayOrders = o?.total ?? 0
    kpi.value.todayGmv = o?.todayGmv ?? 0
    recentMerchants.value = Array.isArray(m?.list) ? m.list : []
    recentProducts.value = Array.isArray(p?.list) ? p.list : []
    recentOrders.value = Array.isArray(o?.list) ? o.list : []
  } catch (e) {
    ElMessage.error('加载概览失败：' + (e?.message ?? ''))
  } finally {
    loading.value = false
  }
}

const fmtMoney = (n) => `¥${Number(n ?? 0).toFixed(2)}`
const goMerchants = () => router.push('/admin/merchants')
const goProducts = () => router.push('/admin/products/audit')

onMounted(load)
</script>

<template>
  <LoadingMask :show="loading" text="加载概览...">
    <div class="admin-dashboard">
      <h2 class="page-title">平台总览</h2>

      <div class="kpi-grid">
        <el-card class="kpi-card" shadow="hover">
          <div class="kpi-label">平台用户数</div>
          <div class="kpi-value">{{ kpi.userCount }}</div>
        </el-card>
        <el-card class="kpi-card" shadow="hover">
          <div class="kpi-label">入驻商家数</div>
          <div class="kpi-value">{{ kpi.merchantCount }}</div>
        </el-card>
        <el-card class="kpi-card" shadow="hover">
          <div class="kpi-label">今日订单</div>
          <div class="kpi-value">{{ kpi.todayOrders }}</div>
        </el-card>
        <el-card class="kpi-card" shadow="hover">
          <div class="kpi-label">今日 GMV</div>
          <div class="kpi-value">{{ fmtMoney(kpi.todayGmv) }}</div>
        </el-card>
        <el-card class="kpi-card kpi-warn" shadow="hover" @click="goMerchants" style="cursor:pointer">
          <div class="kpi-label">待审商家</div>
          <div class="kpi-value">{{ kpi.pendingMerchants }}</div>
          <div class="kpi-hint">点击前往审核</div>
        </el-card>
        <el-card class="kpi-card kpi-warn" shadow="hover" @click="goProducts" style="cursor:pointer">
          <div class="kpi-label">待审商品</div>
          <div class="kpi-value">{{ kpi.pendingProducts }}</div>
          <div class="kpi-hint">点击前往审核</div>
        </el-card>
      </div>

      <h3 class="section-title">待办事项</h3>
      <el-row :gutter="16">
        <el-col :span="8">
          <el-card>
            <template #header>
              <div class="card-header">
                <span>待审核商家 ({{ recentMerchants.length }})</span>
                <el-button text type="primary" @click="goMerchants">查看全部</el-button>
              </div>
            </template>
            <ul v-if="recentMerchants.length" class="todo-list">
              <li v-for="r in recentMerchants" :key="r.id" class="todo-item">
                <span>{{ r.shopName || r.name || ('#' + r.id) }}</span>
                <span class="muted">{{ r.createTime }}</span>
              </li>
            </ul>
            <div v-else class="empty">暂无待审商家</div>
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card>
            <template #header>
              <div class="card-header">
                <span>待审核商品 ({{ recentProducts.length }})</span>
                <el-button text type="primary" @click="goProducts">查看全部</el-button>
              </div>
            </template>
            <ul v-if="recentProducts.length" class="todo-list">
              <li v-for="r in recentProducts" :key="r.id" class="todo-item">
                <span>{{ r.name || ('#' + r.id) }}</span>
                <span class="muted">{{ r.createTime }}</span>
              </li>
            </ul>
            <div v-else class="empty">暂无待审商品</div>
          </el-card>
        </el-col>
        <el-col :span="8">
          <el-card>
            <template #header>
              <div class="card-header">
                <span>最新订单 ({{ recentOrders.length }})</span>
              </div>
            </template>
            <ul v-if="recentOrders.length" class="todo-list">
              <li v-for="r in recentOrders" :key="r.id" class="todo-item">
                <span>订单 #{{ r.id }}</span>
                <span class="muted">{{ fmtMoney(r.amount) }}</span>
              </li>
            </ul>
            <div v-else class="empty">暂无订单</div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.admin-dashboard { display: flex; flex-direction: column; gap: 16px; }
.page-title { font-size: 18px; margin: 0 0 8px 0; }
.kpi-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 12px; }
.kpi-card { text-align: center; }
.kpi-label { color: var(--color-text-secondary); font-size: 13px; }
.kpi-value { font-size: 24px; font-weight: 600; color: var(--color-primary); margin-top: 6px; }
.kpi-hint { font-size: 11px; color: var(--color-text-secondary); margin-top: 4px; }
.kpi-warn .kpi-value { color: #e6a23c; }
.section-title { font-size: 15px; margin: 8px 0 0 0; }
.card-header { display: flex; justify-content: space-between; align-items: center; font-weight: 500; }
.todo-list { list-style: none; padding: 0; margin: 0; }
.todo-item { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dashed #eee; font-size: 13px; }
.todo-item:last-child { border-bottom: none; }
.muted { color: var(--color-text-secondary); font-size: 12px; }
.empty { color: var(--color-text-secondary); font-size: 13px; text-align: center; padding: 16px 0; }
@media (max-width: 1200px) { .kpi-grid { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 700px) { .kpi-grid { grid-template-columns: repeat(2, 1fr); } }
</style>
