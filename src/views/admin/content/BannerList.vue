<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { listBanners, createBanner, updateBanner, deleteBanner } from '@/api/admin/content'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const list = ref([])
const loading = ref(false)
const dialog = ref(false)
const submitting = ref(false)
const editing = ref(null)
const form = ref({ title: '', imageUrl: '', linkUrl: '', sort: 0, status: 1 })

const load = async () => {
  loading.value = true
  try {
    const data = (await listBanners()) ?? {}
    list.value = Array.isArray(data) ? data : (data.list ?? [])
  } catch {
    list.value = []
  } finally {
    loading.value = false
  }
}

const resetForm = () => {
  editing.value = null
  form.value = { title: '', imageUrl: '', linkUrl: '', sort: 0, status: 1 }
}

const onAdd = () => { resetForm(); dialog.value = true }

const onEdit = (row) => {
  editing.value = row
  form.value = {
    title: row.title ?? '',
    imageUrl: row.imageUrl ?? '',
    linkUrl: row.linkUrl ?? '',
    sort: row.sort ?? 0,
    status: row.status ?? 1,
  }
  dialog.value = true
}

const onSubmit = async () => {
  if (!form.value.title.trim()) { ElMessage.warning('请填写标题'); return }
  if (!form.value.imageUrl.trim()) { ElMessage.warning('请填写图片 URL'); return }
  submitting.value = true
  try {
    if (editing.value) {
      await updateBanner(editing.value.id, form.value)
      ElMessage.success('已更新')
    } else {
      await createBanner(form.value)
      ElMessage.success('已创建')
    }
    dialog.value = false
    load()
  } catch { /* 拦截器已处理 */ }
  finally { submitting.value = false }
}

const onDelete = async (row) => {
  try {
    await ElMessageBox.confirm(`确定删除 Banner「${row.title}」？`, '提示', { type: 'warning' })
  } catch { return }
  try {
    await deleteBanner(row.id)
    ElMessage.success('已删除')
    load()
  } catch { /* 拦截器已处理 */ }
}

onMounted(load)
</script>

<template>
  <div class="banner-list">
    <el-card class="toolbar-card">
      <div class="toolbar">
        <span class="title">Banner 管理</span>
        <el-button type="primary" @click="onAdd">新增 Banner</el-button>
      </div>
    </el-card>

    <LoadingMask :show="loading && !list.length" text="加载 Banner...">
      <el-card v-if="list.length" class="table-card">
        <el-table :data="list" stripe>
          <el-table-column prop="id" label="ID" width="80" />
          <el-table-column prop="title" label="标题" min-width="160" />
          <el-table-column label="图片" width="200">
            <template #default="{ row }">
              <el-image v-if="row.imageUrl" :src="row.imageUrl" fit="cover" style="width:160px;height:60px;border-radius:4px" />
              <span v-else class="muted">—</span>
            </template>
          </el-table-column>
          <el-table-column prop="linkUrl" label="链接" min-width="180" show-overflow-tooltip />
          <el-table-column prop="sort" label="排序" width="80" />
          <el-table-column prop="status" label="状态" width="100">
            <template #default="{ row }">
              <el-tag :type="row.status === 1 ? 'success' : 'info'">{{ row.status === 1 ? '启用' : '停用' }}</el-tag>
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
      <EmptyState v-else-if="!loading" text="暂无 Banner" />
    </LoadingMask>

    <el-dialog v-model="dialog" :title="editing ? '编辑 Banner' : '新增 Banner'" width="520px">
      <el-form label-width="100px">
        <el-form-item label="标题" required>
          <el-input v-model="form.title" maxlength="50" show-word-limit />
        </el-form-item>
        <el-form-item label="图片 URL" required>
          <el-input v-model="form.imageUrl" placeholder="https://..." />
        </el-form-item>
        <el-form-item label="跳转链接">
          <el-input v-model="form.linkUrl" placeholder="可空" />
        </el-form-item>
        <el-form-item label="排序">
          <el-input-number v-model="form.sort" :min="0" :max="999" />
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio :value="1">启用</el-radio>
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
.banner-list { display: flex; flex-direction: column; gap: 16px; }
.toolbar { display: flex; justify-content: space-between; align-items: center; }
.title { font-weight: 600; }
.muted { color: var(--color-text-secondary); font-size: 12px; }
</style>
