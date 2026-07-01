<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { listAllProducts, forceOfflineProduct } from '@/api/admin/product'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const list = ref([])
const total = ref(0)
const loading = ref(false)
const pageNum = ref(1)
const pageSize = 10
const keyword = ref('')
const status = ref('')

const load = async () => {
  loading.value = true
  try {
    const data = (await listAllProducts({
      pageNum: pageNum.value,
      pageSize,
      keyword: keyword.value || undefined,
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

const onSearch = () => { pageNum.value = 1; load() }
const onReset = () => { keyword.value = ''; status.value = ''; pageNum.value = 1; load() }

const statusLabel = (s) => ({ 0: '已下架', 1: '在售', 2: '强制下架' }[s] ?? '未知')
const statusType = (s) => ({ 0: 'info', 1: 'success', 2: 'danger' }[s] ?? 'info')

const onForceOffline = async (row) => {
  let reason = ''
  try {
    const { value } = await ElMessageBox.prompt('请输入强制下架原因', '强制下架', {
      inputValidator: (v) => (v && v.trim() ? true : '原因不能为空'),
    })
    reason = value
  } catch { return }
  try {
    await forceOfflineProduct(row.id, reason.trim())
    ElMessage.success('已强制下架')
    load()
  } catch { /* 拦截器已处理 */ }
}

onMounted(load)
</script>

<template>
  <div class="product-list">
    <el-card class="filter-card">
      <el-form inline @submit.prevent>
        <el-form-item label="搜索">
          <el-input v-model="keyword" placeholder="商品名/店铺" clearable style="width: 200px" @keyup.enter="onSearch" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="status" placeholder="全部" clearable style="width: 140px">
            <el-option label="在售" :value="1" />
            <el-option label="已下架" :value="0" />
            <el-option label="强制下架" :value="2" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSearch">查询</el-button>
          <el-button @click="onReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <LoadingMask :show="loading && !list.length" text="加载商品...">
      <el-card v-if="list.length" class="table-card">
        <el-table :data="list" stripe>
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="name" label="商品名" min-width="200" show-overflow-tooltip />
          <el-table-column prop="shopName" label="所属店铺" min-width="140" />
          <el-table-column prop="category" label="类目" width="120" />
          <el-table-column prop="price" label="价格" width="100">
            <template #default="{ row }">¥{{ Number(row.price ?? 0).toFixed(2) }}</template>
          </el-table-column>
          <el-table-column prop="stock" label="库存" width="80" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="statusType(row.status)">{{ statusLabel(row.status) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="160" fixed="right">
            <template #default="{ row }">
              <el-button v-if="row.status === 1" size="small" type="danger" @click="onForceOffline(row)">强制下架</el-button>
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
      <EmptyState v-else-if="!loading" text="暂无商品" />
    </LoadingMask>
  </div>
</template>

<style lang="scss" scoped>
.product-list { display: flex; flex-direction: column; gap: 16px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
.muted { color: var(--color-text-secondary); font-size: 12px; }
</style>
