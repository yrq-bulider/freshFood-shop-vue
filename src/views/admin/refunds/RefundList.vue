<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { listRefunds, platformIntervene } from '@/api/admin/refund'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const list = ref([])
const total = ref(0)
const loading = ref(false)
const pageNum = ref(1)
const pageSize = 10
const status = ref('')

const interveneForm = ref({ id: null, remark: '' })
const interveneDialog = ref(false)
const submitting = ref(false)

const load = async () => {
  loading.value = true
  try {
    const data = (await listRefunds({
      pageNum: pageNum.value,
      pageSize,
      status: status.value === '' ? undefined : Number(status.value),
    })) ?? {}
    list.value = Array.isArray(data) ? data : (data.list ?? [])
    total.value = data.total ?? list.value.length
  } catch {
    list.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

const onFilter = () => { pageNum.value = 1; load() }

const statusLabel = (s) => ({ 0: '待处理', 1: '已同意', 2: '已拒绝', 3: '平台介入' }[s] ?? '未知')
const statusType = (s) => ({ 0: 'warning', 1: 'success', 2: 'danger', 3: 'info' }[s] ?? 'info')

const onInterveneOpen = (row) => {
  interveneForm.value = { id: row.id, remark: '' }
  interveneDialog.value = true
}

const onInterveneSubmit = async () => {
  if (!interveneForm.value.remark.trim()) { ElMessage.warning('请输入处理说明'); return }
  submitting.value = true
  try {
    await platformIntervene(interveneForm.value.id, { remark: interveneForm.value.remark.trim() })
    ElMessage.success('已平台介入')
    interveneDialog.value = false
    load()
  } catch { /* 拦截器已处理 */ }
  finally { submitting.value = false }
}

const onQuickIntervene = async (row) => {
  try {
    await ElMessageBox.confirm(`确定为「${row.orderId}」发起平台介入？`, '提示', { type: 'warning' })
  } catch { return }
  try {
    await platformIntervene(row.id, { remark: '平台介入处理' })
    ElMessage.success('已介入')
    load()
  } catch { /* 拦截器已处理 */ }
}

onMounted(load)
</script>

<template>
  <div class="refund-list">
    <el-card class="filter-card">
      <el-form inline @submit.prevent>
        <el-form-item label="状态">
          <el-select v-model="status" placeholder="全部" clearable style="width: 160px" @change="onFilter">
            <el-option label="待处理" :value="0" />
            <el-option label="已同意" :value="1" />
            <el-option label="已拒绝" :value="2" />
            <el-option label="平台介入" :value="3" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button @click="load">刷新</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <LoadingMask :show="loading && !list.length" text="加载售后...">
      <el-card v-if="list.length" class="table-card">
        <el-table :data="list" stripe>
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="orderId" label="订单号" width="120" />
          <el-table-column prop="userName" label="申请人" width="120" />
          <el-table-column prop="shopName" label="店铺" min-width="140" />
          <el-table-column prop="amount" label="金额" width="100">
            <template #default="{ row }">¥{{ Number(row.amount ?? 0).toFixed(2) }}</template>
          </el-table-column>
          <el-table-column prop="reason" label="原因" min-width="160" show-overflow-tooltip />
          <el-table-column prop="status" label="状态" width="110">
            <template #default="{ row }">
              <el-tag :type="statusType(row.status)">{{ statusLabel(row.status) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="时间" width="170" />
          <el-table-column label="操作" width="180" fixed="right">
            <template #default="{ row }">
              <template v-if="row.status === 0">
                <el-button size="small" type="warning" @click="onQuickIntervene(row)">快速介入</el-button>
                <el-button size="small" @click="onInterveneOpen(row)">详细处理</el-button>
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

    <el-dialog v-model="interveneDialog" title="平台介入处理" width="460px">
      <el-form label-width="80px">
        <el-form-item label="处理说明" required>
          <el-input v-model="interveneForm.remark" type="textarea" :rows="5" placeholder="请输入处理说明" maxlength="300" show-word-limit />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="interveneDialog = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="onInterveneSubmit">确认介入</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.refund-list { display: flex; flex-direction: column; gap: 16px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
.muted { color: var(--color-text-secondary); font-size: 12px; }
</style>
