<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { listReviews, deleteReview } from '@/api/admin/content'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const list = ref([])
const total = ref(0)
const loading = ref(false)
const pageNum = ref(1)
const pageSize = 10
const keyword = ref('')
const rating = ref('')

const load = async () => {
  loading.value = true
  try {
    const data = (await listReviews({
      pageNum: pageNum.value,
      pageSize,
      keyword: keyword.value || undefined,
      rating: rating.value === '' ? undefined : Number(rating.value),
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
const onReset = () => { keyword.value = ''; rating.value = ''; pageNum.value = 1; load() }

const onDelete = async (row) => {
  try {
    await ElMessageBox.confirm('确定删除此条评价？此操作不可恢复。', '提示', { type: 'warning' })
  } catch { return }
  try {
    await deleteReview(row.id)
    ElMessage.success('已删除')
    load()
  } catch { /* 拦截器已处理 */ }
}

onMounted(load)
</script>

<template>
  <div class="review-list">
    <el-card class="filter-card">
      <el-form inline @submit.prevent>
        <el-form-item label="搜索">
          <el-input v-model="keyword" placeholder="商品名/内容" clearable style="width: 200px" @keyup.enter="onSearch" />
        </el-form-item>
        <el-form-item label="评分">
          <el-select v-model="rating" placeholder="全部" clearable style="width: 120px">
            <el-option label="5 星" :value="5" />
            <el-option label="4 星" :value="4" />
            <el-option label="3 星" :value="3" />
            <el-option label="2 星" :value="2" />
            <el-option label="1 星" :value="1" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="onSearch">查询</el-button>
          <el-button @click="onReset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <LoadingMask :show="loading && !list.length" text="加载评价...">
      <el-card v-if="list.length" class="table-card">
        <el-table :data="list" stripe>
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="productName" label="商品" min-width="160" show-overflow-tooltip />
          <el-table-column prop="userName" label="用户" width="120" />
          <el-table-column prop="rating" label="评分" width="100">
            <template #default="{ row }">
              <el-rate :model-value="row.rating" disabled show-score :score-template="String(row.rating ?? 0)" />
            </template>
          </el-table-column>
          <el-table-column prop="content" label="内容" min-width="220" show-overflow-tooltip />
          <el-table-column prop="createTime" label="时间" width="170" />
          <el-table-column label="操作" width="100" fixed="right">
            <template #default="{ row }">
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
      <EmptyState v-else-if="!loading" text="暂无评价" />
    </LoadingMask>
  </div>
</template>

<style lang="scss" scoped>
.review-list { display: flex; flex-direction: column; gap: 16px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
</style>
