<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { listPendingProducts, approveProduct, rejectProduct } from '@/api/admin/product'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const list = ref([])
const total = ref(0)
const loading = ref(false)
const pageNum = ref(1)
const pageSize = 10

const rejectForm = ref({ id: null, reason: '' })
const rejectDialog = ref(false)
const submitting = ref(false)

const load = async () => {
  loading.value = true
  try {
    const data = (await listPendingProducts({ pageNum: pageNum.value, pageSize })) ?? {}
    list.value = Array.isArray(data) ? data : (data.list ?? [])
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
    await ElMessageBox.confirm(`确定通过「${row.name}」的审核？`, '提示', { type: 'success' })
  } catch { return }
  try {
    await approveProduct(row.id)
    ElMessage.success('已通过')
    load()
  } catch { /* 拦截器已处理 */ }
}

const onRejectOpen = (row) => {
  rejectForm.value = { id: row.id, reason: '' }
  rejectDialog.value = true
}

const onRejectSubmit = async () => {
  if (!rejectForm.value.reason.trim()) { ElMessage.warning('请输入拒绝原因'); return }
  submitting.value = true
  try {
    await rejectProduct(rejectForm.value.id, rejectForm.value.reason.trim())
    ElMessage.success('已拒绝')
    rejectDialog.value = false
    load()
  } catch { /* 拦截器已处理 */ }
  finally { submitting.value = false }
}

onMounted(load)
</script>

<template>
  <div class="product-audit">
    <LoadingMask :show="loading && !list.length" text="加载待审商品...">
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
          <el-table-column prop="createTime" label="提交时间" width="170" />
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="{ row }">
              <el-button size="small" type="success" @click="onApprove(row)">通过</el-button>
              <el-button size="small" type="danger" @click="onRejectOpen(row)">拒绝</el-button>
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
      <EmptyState v-else-if="!loading" text="暂无待审商品" />
    </LoadingMask>

    <el-dialog v-model="rejectDialog" title="拒绝商品" width="420px">
      <el-form label-width="80px">
        <el-form-item label="拒绝原因" required>
          <el-input v-model="rejectForm.reason" type="textarea" :rows="4" placeholder="请填写拒绝原因" maxlength="200" show-word-limit />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="rejectDialog = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="onRejectSubmit">确认拒绝</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.product-audit { display: flex; flex-direction: column; gap: 16px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
</style>
