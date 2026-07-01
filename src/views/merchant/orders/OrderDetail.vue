<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getOrder, confirmOrder, rejectOrder, shipOrder } from '@/api/merchant/order'
import LoadingMask from '@/components/LoadingMask.vue'

const route = useRoute()
const router = useRouter()

const order = ref(null)
const loading = ref(false)
const shipping = ref(false)
const shipDialog = ref(false)
const shipForm = reactive({
  logisticsCompany: '顺丰',
  trackingNo: '',
})

const load = async () => {
  loading.value = true
  try {
    order.value = (await getOrder(route.params.id)) ?? null
  } catch { /* 拦截器已处理 */ }
  finally { loading.value = false }
}

const onConfirm = async () => {
  try {
    await confirmOrder(order.value.orderId)
    ElMessage.success('已接单')
    load()
  } catch { /* 拦截器已处理 */ }
}

const onReject = async () => {
  try {
    const { value: reason } = await ElMessageBox.prompt('请输入拒绝原因', '拒绝订单', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
    }).catch(() => { throw new Error('cancel') })
    await rejectOrder(order.value.orderId, reason)
    ElMessage.success('已拒单')
    load()
  } catch (e) { if (e?.message !== 'cancel') { /* 拦截器已处理 */ } }
}

const onShipOpen = () => {
  shipForm.logisticsCompany = '顺丰'
  shipForm.trackingNo = ''
  shipDialog.value = true
}

const onShipSubmit = async () => {
  if (!shipForm.trackingNo) { ElMessage.warning('请输入物流单号'); return }
  shipping.value = true
  try {
    await shipOrder(order.value.orderId, { ...shipForm })
    ElMessage.success('已发货')
    shipDialog.value = false
    load()
  } catch { /* 拦截器已处理 */ }
  finally { shipping.value = false }
}

const statusLabel = (s) => {
  const map = { 1: '待接单', 2: '待发货', 3: '已发货', 4: '已完成', 5: '已取消' }
  return map[s] ?? '未知'
}
const statusType = (s) => {
  const map = { 1: 'warning', 2: 'primary', 3: 'info', 4: 'success', 5: 'danger' }
  return map[s] ?? 'info'
}

onMounted(load)
</script>

<template>
  <LoadingMask :show="loading" text="加载订单...">
    <div v-if="order" class="order-detail">
      <el-page-header @back="router.back()" content="订单详情" style="margin-bottom: 16px" />

      <el-card class="info-card">
        <template #header>
          <div class="card-header">
            <span>订单信息</span>
            <el-tag :type="statusType(order.status)">{{ statusLabel(order.status) }}</el-tag>
          </div>
        </template>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="订单号">{{ order.orderId }}</el-descriptions-item>
          <el-descriptions-item label="买家">{{ order.userName ?? '-' }}</el-descriptions-item>
          <el-descriptions-item label="收货人">{{ order.receiverName ?? '-' }}</el-descriptions-item>
          <el-descriptions-item label="电话">{{ order.receiverPhone ?? '-' }}</el-descriptions-item>
          <el-descriptions-item label="地址" :span="2">{{ order.address ?? '-' }}</el-descriptions-item>
          <el-descriptions-item label="下单时间">{{ order.createTime ?? '-' }}</el-descriptions-item>
          <el-descriptions-item label="备注">{{ order.remark ?? '-' }}</el-descriptions-item>
        </el-descriptions>
      </el-card>

      <el-card class="items-card">
        <template #header><span>商品明细</span></template>
        <el-table :data="order.items ?? []" border>
          <el-table-column prop="productName" label="商品" min-width="200" />
          <el-table-column prop="spec" label="规格" width="120" />
          <el-table-column prop="price" label="单价" width="100">
            <template #default="{ row }">¥{{ Number(row.price ?? 0).toFixed(2) }}</template>
          </el-table-column>
          <el-table-column prop="quantity" label="数量" width="80" />
          <el-table-column label="小计" width="120">
            <template #default="{ row }">¥{{ ((row.price ?? 0) * (row.quantity ?? 0)).toFixed(2) }}</template>
          </el-table-column>
        </el-table>
        <div class="total">
          <span>合计：</span>
          <span class="amount">¥{{ Number(order.totalAmount ?? 0).toFixed(2) }}</span>
        </div>
      </el-card>

      <el-card v-if="order.logistics" class="items-card">
        <template #header><span>物流信息</span></template>
        <el-descriptions :column="2" border>
          <el-descriptions-item label="物流公司">{{ order.logistics.logisticsCompany }}</el-descriptions-item>
          <el-descriptions-item label="单号">{{ order.logistics.trackingNo }}</el-descriptions-item>
        </el-descriptions>
      </el-card>

      <div class="actions">
        <el-button v-if="order.status === 1" type="success" @click="onConfirm">接单</el-button>
        <el-button v-if="order.status === 1" type="danger" @click="onReject">拒单</el-button>
        <el-button v-if="order.status === 2" type="primary" @click="onShipOpen">发货</el-button>
      </div>
    </div>

    <el-dialog v-model="shipDialog" title="发货" width="420px">
      <el-form :model="shipForm" label-width="100px">
        <el-form-item label="物流公司">
          <el-select v-model="shipForm.logisticsCompany" style="width: 100%">
            <el-option label="顺丰" value="顺丰" />
            <el-option label="圆通" value="圆通" />
            <el-option label="中通" value="中通" />
            <el-option label="韵达" value="韵达" />
            <el-option label="京东" value="京东" />
          </el-select>
        </el-form-item>
        <el-form-item label="物流单号" required>
          <el-input v-model="shipForm.trackingNo" placeholder="请输入单号" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="shipDialog = false">取消</el-button>
        <el-button type="primary" :loading="shipping" @click="onShipSubmit">确认发货</el-button>
      </template>
    </el-dialog>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.order-detail { display: flex; flex-direction: column; gap: 16px; }
.card-header { display: flex; justify-content: space-between; align-items: center; }
.total { text-align: right; padding: 16px 12px; font-size: 15px; }
.total .amount { color: var(--color-primary); font-weight: 600; font-size: 18px; margin-left: 6px; }
.actions { display: flex; gap: 12px; justify-content: flex-end; padding-bottom: 24px; }
</style>