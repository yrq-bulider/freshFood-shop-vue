<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { listOrders } from '@/api/admin/order'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const list = ref([])
const total = ref(0)
const loading = ref(false)
const pageNum = ref(1)
const pageSize = 10
const keyword = ref('')
const status = ref('')

const statusOptions = [
  { v: 0, l: '待支付' },
  { v: 1, l: '待发货' },
  { v: 2, l: '待收货' },
  { v: 3, l: '已完成' },
  { v: 4, l: '已取消' },
  { v: 5, l: '退款中' },
]

const load = async () => {
  loading.value = true
  try {
    const data = (await listOrders({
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

const statusLabel = (s) => statusOptions.find(o => o.v === s)?.l ?? '未知'
const statusType = (s) => ({ 0: 'warning', 1: 'primary', 2: 'info', 3: 'success', 4: 'info', 5: 'danger' }[s] ?? 'info')

onMounted(load)
</script>

<template>
  <div class="order-list">
    <el-card class="filter-card">
      <el-form inline @submit.prevent>
        <el-form-item label="搜索">
          <el-input v-model="keyword" placeholder="订单号/用户" clearable style="width: 200px" @keyup.enter="onSearch" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="status" placeholder="全部" clearable style="width: 140px">
            <el-option v-for="o in statusOptions" :key="o.v" :label="o.l" :value="o.v" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSearch">查询</el-button>
          <el-button @click="onReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <LoadingMask :show="loading && !list.length" text="加载订单...">
      <el-card v-if="list.length" class="table-card">
        <el-table :data="list" stripe>
          <el-table-column prop="id" label="订单号" width="100" />
          <el-table-column prop="userName" label="用户" width="120" />
          <el-table-column prop="shopName" label="店铺" min-width="140" />
          <el-table-column prop="amount" label="金额" width="120">
            <template #default="{ row }">¥{{ Number(row.amount ?? 0).toFixed(2) }}</template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="statusType(row.status)">{{ statusLabel(row.status) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="下单时间" width="170" />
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
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
</style>
