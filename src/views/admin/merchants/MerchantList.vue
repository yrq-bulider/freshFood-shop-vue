<script setup>
import { onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { listMerchants, approveMerchant, rejectMerchant, enableMerchant } from '@/api/admin/merchant'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const router = useRouter()

const list = ref([])
const total = ref(0)
const loading = ref(false)
const pageNum = ref(1)
const pageSize = 10
const status = ref(0)
const keyword = ref('')

const statusOptions = [
  { value: 0, label: '待审核' },
  { value: 1, label: '已通过' },
  { value: 2, label: '已拒绝' },
  { value: 3, label: '已停用' },
]

const load = async () => {
  loading.value = true
  try {
    const data = (await listMerchants({
      pageNum: pageNum.value,
      pageSize,
      status: status.value,
      keyword: keyword.value || undefined,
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

watch(status, () => { pageNum.value = 1; load() })

const statusLabel = (s) => ({ 0: '待审核', 1: '已通过', 2: '已拒绝', 3: '已停用' }[s] ?? '未知')
const statusType = (s) => ({ 0: 'warning', 1: 'success', 2: 'danger', 3: 'info' }[s] ?? 'info')

const goDetail = (row) => router.push(`/admin/merchants/${row.id}`)

const onApprove = async (row) => {
  try {
    await ElMessageBox.confirm(`确定通过商家「${row.shopName || row.name}」的入驻申请？`, '提示', { type: 'success' })
  } catch { return }
  try {
    await approveMerchant(row.id)
    ElMessage.success('已通过')
    load()
  } catch { /* 拦截器已处理 */ }
}

const onReject = async (row) => {
  let reason = ''
  try {
    const { value } = await ElMessageBox.prompt('请输入拒绝原因', '拒绝入驻', {
      inputValidator: (v) => (v && v.trim() ? true : '原因不能为空'),
    })
    reason = value
  } catch { return }
  try {
    await rejectMerchant(row.id, reason.trim())
    ElMessage.success('已拒绝')
    load()
  } catch { /* 拦截器已处理 */ }
}

const onEnable = async (row) => {
  try {
    await ElMessageBox.confirm(`确定启用商家「${row.shopName || row.name}」？`, '提示', { type: 'warning' })
  } catch { return }
  try {
    await enableMerchant(row.id)
    ElMessage.success('已启用')
    load()
  } catch { /* 拦截器已处理 */ }
}

onMounted(load)
</script>

<template>
  <div class="merchant-list">
    <el-card class="filter-card">
      <el-tabs v-model="status">
        <el-tab-pane v-for="opt in statusOptions" :key="opt.value" :name="opt.value" :label="opt.label" />
      </el-tabs>
      <el-form inline @submit.prevent>
        <el-form-item label="搜索">
          <el-input v-model="keyword" placeholder="店铺名/联系人" clearable style="width: 200px" @keyup.enter="() => { pageNum = 1; load() }" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="() => { pageNum = 1; load() }">查询</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <LoadingMask :show="loading && !list.length" text="加载商家...">
      <el-card v-if="list.length" class="table-card">
        <el-table :data="list" stripe>
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="shopName" label="店铺名" min-width="160" />
          <el-table-column prop="contactName" label="联系人" width="120" />
          <el-table-column prop="contactPhone" label="联系电话" width="140" />
          <el-table-column prop="category" label="经营类目" min-width="120" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="statusType(row.status)">{{ statusLabel(row.status) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="申请时间" width="170" />
          <el-table-column label="操作" width="280" fixed="right">
            <template #default="{ row }">
              <el-button size="small" @click="goDetail(row)">详情</el-button>
              <template v-if="row.status === 0">
                <el-button size="small" type="success" @click="onApprove(row)">通过</el-button>
                <el-button size="small" type="danger" @click="onReject(row)">拒绝</el-button>
              </template>
              <template v-else-if="row.status === 3">
                <el-button size="small" type="success" @click="onEnable(row)">启用</el-button>
              </template>
              <span v-else class="muted">—</span>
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
      <EmptyState v-else-if="!loading" text="暂无商家" />
    </LoadingMask>
  </div>
</template>

<style lang="scss" scoped>
.merchant-list { display: flex; flex-direction: column; gap: 16px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
.muted { color: var(--color-text-secondary); font-size: 12px; }
:deep(.el-tabs__header) { margin-bottom: 8px; }
</style>
