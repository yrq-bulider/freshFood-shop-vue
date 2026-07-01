<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { listRefunds, approveRefund, rejectRefund } from '@/api/merchant/refund'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const list = ref([])
const loading = ref(false)
const pageNum = ref(1)
const pageSize = 10
const total = ref(0)

const dialog = ref(false)
const submitting = ref(false)
const currentId = ref(null)

const load = async () => {
  loading.value = true
  try {
    const data = (await listRefunds({ pageNum: pageNum.value, pageSize })) ?? {}
    list.value = data.list ?? (Array.isArray(data) ? data : [])
    total.value = data.total ?? list.value.length
  } catch {
    list.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

const onApprove = async (row) => {
  try {
    await approveRefund(row.id)
    ElMessage.success('已同意退款')
    load()
  } catch { /* 拦截器已处理 */ }
}

const onRejectOpen = (row) => {
  currentId.value = row.id
  form.value.reason = ''
  dialog.value = true
}

const form = ref({ reason: '' })

const onRejectSubmit = async () => {
  if (!form.value.reason.trim()) { ElMessage.warning('请输入拒绝原因'); return }
  submitting.value = true
  try {
    await rejectRefund(currentId.value, form.value.reason.trim())
    ElMessage.success('已拒绝')
    dialog.value = false
    load()
  } catch { /* 拦截器已处理 */ }
  finally { submitting.value = false }
}

const statusLabel = (s) => {
  const map = { 0: '待处理', 1: '已同意', 2: '已拒绝' }
  return map[s] ?? '未知'
}
const statusType = (s) => {
  const map = { 0: 'warning', 1: 'success', 2: 'danger' }
  return map[s] ?? 'info'
}

onMounted(load)
</script>

<template>
  <div class="refund-list">
    <LoadingMask :show="loading && !list.length" text="加载售后...">
      <el-card v-if="list.length" class="table-card">
        <el-table :data="list" stripe>
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="orderId" label="订单号" width="160" />
          <el-table-column prop="userName" label="申请人" width="120" />
          <el-table-column prop="amount" label="金额" width="100">
            <template #default="{ row }">¥{{ Number(row.amount ?? 0).toFixed(2) }}</template>
          </el-table-column>
          <el-table-column prop="reason" label="原因" min-width="160" show-overflow-tooltip />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="statusType(row.status)">{{ statusLabel(row.status) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="时间" width="160" />
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="{ row }">
              <template v-if="row.status === 0">
                <el-button size="small" type="success" @click="onApprove(row)">同意</el-button>
                <el-button size="small" type="danger" @click="onRejectOpen(row)">拒绝</el-button>
              </template>
              <span v-else class="muted">已处理</span>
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
      <EmptyState v-else-if="!loading" text="暂无售后" />
    </LoadingMask>

    <el-dialog v-model="dialog" title="拒绝退款" width="420px">
      <el-form label-width="80px">
        <el-form-item label="拒绝原因" required>
          <el-input v-model="form.reason" type="textarea" :rows="4" placeholder="请填写拒绝原因" maxlength="200" show-word-limit />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialog = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="onRejectSubmit">确认拒绝</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.refund-list { display: flex; flex-direction: column; gap: 16px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
.muted { color: var(--color-text-secondary); font-size: 12px; }
</style>