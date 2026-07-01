<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { listGoods, updateGoodsStatus, deleteGoods } from '@/api/merchant/goods'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const router = useRouter()

const keyword = ref('')
const status = ref('') // '' / 1=在售 / 0=下架
const list = ref([])
const loading = ref(false)
const pageNum = ref(1)
const pageSize = 10
const total = ref(0)

const load = async () => {
  loading.value = true
  try {
    const data = (await listGoods({
      keyword: keyword.value || undefined,
      status: status.value === '' ? undefined : Number(status.value),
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

const onSearch = () => { pageNum.value = 1; load() }
const onReset = () => { keyword.value = ''; status.value = ''; pageNum.value = 1; load() }

const onToggleStatus = async (row) => {
  const next = row.status === 1 ? 0 : 1
  try {
    await updateGoodsStatus(row.id, next)
    ElMessage.success(next === 1 ? '已上架' : '已下架')
    load()
  } catch { /* 拦截器已处理 */ }
}

const onDelete = async (row) => {
  try {
    await ElMessageBox.confirm(`确认删除「${row.name}」？`, '提示', { type: 'warning' }).catch(() => { throw new Error('cancel') })
    await deleteGoods(row.id)
    ElMessage.success('已删除')
    load()
  } catch (e) {
    if (e?.message !== 'cancel') { /* 拦截器已处理 */ }
  }
}

const onEdit = (row) => {
  router.push({ path: '/merchant/goods/edit', query: { id: row.id } })
}

const onCreate = () => {
  router.push({ path: '/merchant/goods/edit' })
}

onMounted(load)
</script>

<template>
  <div class="goods-list">
    <el-card class="filter-card">
      <el-form inline @submit.prevent="onSearch">
        <el-form-item label="关键词">
          <el-input v-model="keyword" placeholder="商品名" clearable @clear="onSearch" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="status" placeholder="全部" clearable style="width: 140px" @change="onSearch">
            <el-option label="在售" :value="1" />
            <el-option label="下架" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSearch">搜索</el-button>
          <el-button @click="onReset">重置</el-button>
          <el-button type="success" @click="onCreate">新增商品</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <LoadingMask :show="loading && !list.length" text="加载商品...">
      <el-card v-if="list.length" class="table-card">
        <el-table :data="list" stripe>
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="name" label="商品名" min-width="180" />
          <el-table-column prop="categoryName" label="分类" width="120" />
          <el-table-column prop="price" label="价格" width="100">
            <template #default="{ row }">¥{{ Number(row.price ?? 0).toFixed(2) }}</template>
          </el-table-column>
          <el-table-column prop="stock" label="库存" width="80" />
          <el-table-column prop="sales" label="销量" width="80" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="row.status === 1 ? 'success' : 'info'">
                {{ row.status === 1 ? '在售' : '下架' }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="240" fixed="right">
            <template #default="{ row }">
              <el-button size="small" :type="row.status === 1 ? 'warning' : 'success'" @click="onToggleStatus(row)">
                {{ row.status === 1 ? '下架' : '上架' }}
              </el-button>
              <el-button size="small" type="primary" @click="onEdit(row)">编辑</el-button>
              <el-button size="small" type="danger" @click="onDelete(row)">删除</el-button>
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
.goods-list { display: flex; flex-direction: column; gap: 16px; }
.filter-card { margin-bottom: 0; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
</style>