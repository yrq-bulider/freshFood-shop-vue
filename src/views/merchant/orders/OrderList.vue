<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { listOrders, confirmOrder, rejectOrder, shipOrder } from '@/api/merchant/order'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const router = useRouter()

const tabs = [
  { value: '', label: '全部' },
  { value: 1, label: '待接单' },
  { value: 2, label: '待发货' },
  { value: 3, label: '已发货' },
  { value: 4, label: '已完成' },
  { value: 5, label: '已取消' },
]

const activeTab = ref('')
const list = ref([])
const loading = ref(false)
const pageNum = ref(1)
const pageSize = 10
const total = ref(0)

const load = async () => {
  loading.value = true
  try {
    const data = (await listOrders({
      status: activeTab.value === '' ? undefined : Number(activeTab.value),
      pageNum: pageNum.value,
      pageSize,
    })) ?? {}
    list.value = data.list ?? (Array.isArray(data) ? data : [])
    total.value = data.total ?? list.value.length
  } catch {
    list.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

watch(activeTab, () => { pageNum.value = 1; load() })
onMounted(load)

const onConfirm = async (row) => {
  try {
    await ElMessageBox.confirm(`确认接单 #${row.orderId}？`, '提示', { type: 'warning' }).catch(() => { throw new Error('cancel') })
    await confirmOrder(row.orderId)
    ElMessage.success('已接单')
    load()
  } catch (e) { if (e?.message !== 'cancel') { /* 拦截器已处理 */ } }
}

const onReject = async (row) => {
  try {
    const { value: reason } = await ElMessageBox.prompt('请输入拒单原因', '拒单', {
      inputPattern: /\S+/,
      inputErrorMessage: '原因不能为空',
    }).catch(() => { throw new Error('cancel') })
    await rejectOrder(row.orderId, reason)
    ElMessage.success('已拒单')
    load()
  } catch (e) { if (e?.message !== 'cancel') { /* 拦截器已处理 */ } }
}

const onShip = async (row) => {
  try {
    const { value: trackingNo } = await ElMessageBox.prompt('请输入物流单号', '发货', {
      inputPattern: /\S+/,
      inputErrorMessage: '单号不能为空',
    }).catch(() => { throw new Error('cancel') })
    await shipOrder(row.orderId, { logisticsCompany: '顺丰', trackingNo })
    ElMessage.success('已发货')
    load()
  } catch (e) { if (e?.message !== 'cancel') { /* 拦截器已处理 */ } }
}

const onDetail = (row) => {
  router.push(`/merchant/orders/${row.orderId}`)
}

const statusLabel = (s) => {
  const map = { 1: '待接单', 2: '待发货', 3: '已发货', 4: '已完成', 5: '已取消' }
  return map[s] ?? '未知'
}
const statusType = (s) => {
  const map = { 1: 'warning', 2: 'primary', 3: 'info', 4: 'success', 5: 'danger' }
  return map[s] ?? 'info'
}
</script>

<template>
  <div class="order-list">
    <div class="tabs">
      <div
        v-for="t in tabs"
        :key="t.value"
        class="tab"
        :class="{ active: String(activeTab) === String(t.value) }"
        @click="activeTab = t.value"
      >{{ t.label }}</div>
    </div>

    <LoadingMask :show="loading && !list.length" text="加载订单...">
      <el-card v-if="list.length" class="table-card">
        <el-table :data="list" stripe @row-click="onDetail" style="cursor: pointer">
          <el-table-column prop="orderId" label="订单号" width="160" />
          <el-table-column prop="userName" label="买家" width="120" />
          <el-table-column prop="totalAmount" label="金额" width="120">
            <template #default="{ row }">¥{{ Number(row.totalAmount ?? 0).toFixed(2) }}</template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="statusType(row.status)">{{ statusLabel(row.status) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="下单时间" min-width="180" />
          <el-table-column label="操作" width="280" fixed="right">
            <template #default="{ row }">
              <el-button v-if="row.status === 1" size="small" type="success" @click.stop="onConfirm(row)">接单</el-button>
              <el-button v-if="row.status === 1" size="small" type="danger" @click.stop="onReject(row)">拒单</el-button>
              <el-button v-if="row.status === 2" size="small" type="primary" @click.stop="onShip(row)">发货</el-button>
              <el-button size="small" type="info" @click.stop="onDetail(row)">详情</el-button>
            </template>
          </el-table-column>
        </el-table>
        <div class="pagination">
          <el-pagination
            v-model:current-page="pageNum"
            :page-size="pageSize"
            :total="total"
            layout="prev, pager, next, total"
            background
            @current-change="load"
          />
        </div>
      </el-card>
      <EmptyState v-else-if="!loading" text="暂无订单" />
    </LoadingMask>
  </div>
</template>

<style lang="scss" scoped>
.order-list { display: flex; flex-direction: column; gap: 16px; }
.tabs {
  display: flex; background: #fff; border-radius: 4px;
  box-shadow: 0 1px 4px rgba(0,21,41,0.04); overflow-x: auto;
}
.tab {
  flex: 1; min-width: 80px; padding: 14px 12px; text-align: center;
  font-size: 14px; color: var(--color-text-regular); cursor: pointer; white-space: nowrap;
  border-bottom: 2px solid transparent;
  &.active { color: var(--color-primary); font-weight: 600; border-bottom-color: var(--color-primary); }
}
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
</style>