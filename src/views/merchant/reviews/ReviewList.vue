<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { listReviews, replyReview } from '@/api/merchant/review'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const list = ref([])
const loading = ref(false)
const pageNum = ref(1)
const pageSize = 10
const total = ref(0)

const dialog = ref(false)
const submitting = ref(false)
const form = ref({ id: null, reply: '' })

const load = async () => {
  loading.value = true
  try {
    const data = (await listReviews({ pageNum: pageNum.value, pageSize })) ?? {}
    list.value = data.list ?? (Array.isArray(data) ? data : [])
    total.value = data.total ?? list.value.length
  } catch {
    list.value = []
    total.value = 0
  } finally {
    loading.value = false
  }
}

const onReplyOpen = (row) => {
  form.value = { id: row.id, reply: row.reply ?? '' }
  dialog.value = true
}

const onReplySubmit = async () => {
  if (!form.value.reply.trim()) { ElMessage.warning('请输入回复内容'); return }
  submitting.value = true
  try {
    await replyReview(form.value.id, form.value.reply.trim())
    ElMessage.success('已回复')
    dialog.value = false
    load()
  } catch { /* 拦截器已处理 */ }
  finally { submitting.value = false }
}

onMounted(load)
</script>

<template>
  <div class="review-list">
    <LoadingMask :show="loading && !list.length" text="加载评价...">
      <el-card v-if="list.length" class="table-card">
        <el-table :data="list" stripe>
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="userName" label="用户" width="120" />
          <el-table-column prop="productName" label="商品" min-width="160" />
          <el-table-column prop="rating" label="评分" width="100">
            <template #default="{ row }">
              <el-rate v-model="row.rating" disabled />
            </template>
          </el-table-column>
          <el-table-column prop="content" label="内容" min-width="200" show-overflow-tooltip />
          <el-table-column prop="reply" label="回复" min-width="160" show-overflow-tooltip>
            <template #default="{ row }">
              <span v-if="row.reply">{{ row.reply }}</span>
              <span v-else class="muted">未回复</span>
            </template>
          </el-table-column>
          <el-table-column prop="createTime" label="时间" width="160" />
          <el-table-column label="操作" width="120" fixed="right">
            <template #default="{ row }">
              <el-button size="small" type="primary" @click="onReplyOpen(row)">
                {{ row.reply ? '修改回复' : '回复' }}
              </el-button>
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

    <el-dialog v-model="dialog" title="回复评价" width="480px">
      <el-input v-model="form.reply" type="textarea" :rows="5" placeholder="请输入回复内容" maxlength="200" show-word-limit />
      <template #footer>
        <el-button @click="dialog = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="onReplySubmit">提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.review-list { display: flex; flex-direction: column; gap: 16px; }
.pagination { margin-top: 16px; display: flex; justify-content: flex-end; }
.muted { color: var(--color-text-secondary); font-size: 12px; }
</style>