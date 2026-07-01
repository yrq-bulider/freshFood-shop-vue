<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { listUsers, enableUser, disableUser, resetUserPassword } from '@/api/admin/user'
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
    const data = (await listUsers({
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

const statusLabel = (s) => ({ 0: '已禁用', 1: '正常' }[s] ?? '未知')
const statusType = (s) => ({ 0: 'info', 1: 'success' }[s] ?? 'info')

const onEnable = async (row) => {
  try {
    await ElMessageBox.confirm(`确定要启用用户「${row.username || row.id}」吗？`, '提示', { type: 'warning' })
  } catch { return }
  try {
    await enableUser(row.id)
    ElMessage.success('已启用')
    load()
  } catch { /* 拦截器已处理 */ }
}

const onDisable = async (row) => {
  try {
    await ElMessageBox.confirm(`确定要禁用用户「${row.username || row.id}」吗？`, '提示', { type: 'warning' })
  } catch { return }
  try {
    await disableUser(row.id)
    ElMessage.success('已禁用')
    load()
  } catch { /* 拦截器已处理 */ }
}

const onResetPwd = async (row) => {
  let value = ''
  try {
    const { value: v } = await ElMessageBox.prompt('请输入新密码（6-20 位）', '重置密码', {
      inputPattern: /^.{6,20}$/,
      inputErrorMessage: '密码长度需 6-20 位',
    })
    value = v
  } catch { return }
  try {
    await resetUserPassword(row.id, value)
    ElMessage.success('密码已重置')
  } catch { /* 拦截器已处理 */ }
}

onMounted(load)
</script>

<template>
  <div class="user-list">
    <el-card class="filter-card">
      <el-form inline @submit.prevent>
        <el-form-item label="搜索">
          <el-input v-model="keyword" placeholder="用户名/手机号" clearable style="width: 200px" @keyup.enter="onSearch" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="status" placeholder="全部" clearable style="width: 140px">
            <el-option label="正常" :value="1" />
            <el-option label="已禁用" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSearch">查询</el-button>
          <el-button @click="onReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <LoadingMask :show="loading && !list.length" text="加载用户...">
      <el-card v-if="list.length" class="table-card">
        <el-table :data="list" stripe>
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="username" label="用户名" min-width="120" />
          <el-table-column prop="phone" label="手机号" width="140" />
          <el-table-column prop="nickname" label="昵称" min-width="120" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="statusType(row.status)">{{ statusLabel(row.status) }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="注册时间" width="170" />
          <el-table-column label="操作" width="240" fixed="right">
            <template #default="{ row }">
              <template v-if="row.status === 1">
                <el-button size="small" type="danger" @click="onDisable(row)">禁用</el-button>
              </template>
              <template v-else>
                <el-button size="small" type="success" @click="onEnable(row)">启用</el-button>
              </template>
              <el-button size="small" @click="onResetPwd(row)">重置密码</el-button>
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
      <EmptyState v-else-if="!loading" text="暂无用户" />
    </LoadingMask>
  </div>
</template>

<style lang="scss" scoped>
.user-list { display: flex; flex-direction: column; gap: 16px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
</style>
