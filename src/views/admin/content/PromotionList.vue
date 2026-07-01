<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { listPromotions, createPromotion, updatePromotion, deletePromotion } from '@/api/admin/content'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const list = ref([])
const loading = ref(false)
const dialog = ref(false)
const submitting = ref(false)
const editing = ref(null)
const form = ref({ name: '', type: 1, discount: 0, startTime: '', endTime: '', status: 1 })

const typeOptions = [
  { v: 1, l: '满减' },
  { v: 2, l: '折扣' },
  { v: 3, l: '限时特价' },
]

const load = async () => {
  loading.value = true
  try {
    const data = (await listPromotions()) ?? {}
    list.value = Array.isArray(data) ? data : (data.list ?? [])
  } catch {
    list.value = []
  } finally {
    loading.value = false
  }
}

const resetForm = () => {
  editing.value = null
  form.value = { name: '', type: 1, discount: 0, startTime: '', endTime: '', status: 1 }
}

const onAdd = () => { resetForm(); dialog.value = true }

const onEdit = (row) => {
  editing.value = row
  form.value = {
    name: row.name ?? '',
    type: row.type ?? 1,
    discount: row.discount ?? 0,
    startTime: row.startTime ?? '',
    endTime: row.endTime ?? '',
    status: row.status ?? 1,
  }
  dialog.value = true
}

const onSubmit = async () => {
  if (!form.value.name.trim()) { ElMessage.warning('请填写活动名'); return }
  if (!form.value.startTime || !form.value.endTime) { ElMessage.warning('请选择时间范围'); return }
  submitting.value = true
  try {
    if (editing.value) {
      await updatePromotion(editing.value.id, form.value)
      ElMessage.success('已更新')
    } else {
      await createPromotion(form.value)
      ElMessage.success('已创建')
    }
    dialog.value = false
    load()
  } catch { /* 拦截器已处理 */ }
  finally { submitting.value = false }
}

const onDelete = async (row) => {
  try {
    await ElMessageBox.confirm(`确定删除活动「${row.name}」？`, '提示', { type: 'warning' })
  } catch { return }
  try {
    await deletePromotion(row.id)
    ElMessage.success('已删除')
    load()
  } catch { /* 拦截器已处理 */ }
}

const typeLabel = (t) => typeOptions.find(o => o.v === t)?.l ?? '未知'

onMounted(load)
</script>

<template>
  <div class="promotion-list">
    <el-card class="toolbar-card">
      <div class="toolbar">
        <span class="title">活动管理</span>
        <el-button type="primary" @click="onAdd">新增活动</el-button>
      </div>
    </el-card>

    <LoadingMask :show="loading && !list.length" text="加载活动...">
      <el-card v-if="list.length" class="table-card">
        <el-table :data="list" stripe>
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="name" label="活动名" min-width="180" />
          <el-table-column prop="type" label="类型" width="120">
            <template #default="{ row }">{{ typeLabel(row.type) }}</template>
          </el-table-column>
          <el-table-column prop="discount" label="力度" width="100" />
          <el-table-column prop="startTime" label="开始" width="170" />
          <el-table-column prop="endTime" label="结束" width="170" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="row.status === 1 ? 'success' : 'info'">{{ row.status === 1 ? '进行中' : '已结束' }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="180" fixed="right">
            <template #default="{ row }">
              <el-button size="small" @click="onEdit(row)">编辑</el-button>
              <el-button size="small" type="danger" @click="onDelete(row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
      <EmptyState v-else-if="!loading" text="暂无活动" />
    </LoadingMask>

    <el-dialog v-model="dialog" :title="editing ? '编辑活动' : '新增活动'" width="540px">
      <el-form label-width="100px">
        <el-form-item label="活动名" required>
          <el-input v-model="form.name" maxlength="50" show-word-limit />
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="form.type" style="width: 100%">
            <el-option v-for="o in typeOptions" :key="o.v" :label="o.l" :value="o.v" />
          </el-select>
        </el-form-item>
        <el-form-item label="力度">
          <el-input-number v-model="form.discount" :min="0" :max="100" :precision="2" :step="0.1" />
        </el-form-item>
        <el-form-item label="开始时间" required>
          <el-date-picker v-model="form.startTime" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" style="width: 100%" />
        </el-form-item>
        <el-form-item label="结束时间" required>
          <el-date-picker v-model="form.endTime" type="datetime" value-format="YYYY-MM-DD HH:mm:ss" style="width: 100%" />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio :value="1">进行中</el-radio>
            <el-radio :value="0">停用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialog = false">取消</el-button>
        <el-button type="primary" :loading="submitting" @click="onSubmit">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.promotion-list { display: flex; flex-direction: column; gap: 16px; }
.toolbar { display: flex; justify-content: space-between; align-items: center; }
.title { font-weight: 600; }
</style>
