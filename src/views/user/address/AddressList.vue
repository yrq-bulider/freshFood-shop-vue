<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { listAddresses, deleteAddress, setDefaultAddress } from '@/api/user/address'
import LoadingMask from '@/components/LoadingMask.vue'
import EmptyState from '@/components/EmptyState.vue'

const router = useRouter()
const list = ref([])
const loading = ref(true)

const load = async () => {
  loading.value = true
  try {
    const data = (await listAddresses()) ?? []
    list.value = Array.isArray(data) ? data : (data.list ?? [])
  } catch { list.value = [] }
  finally { loading.value = false }
}

onMounted(load)

const onSetDefault = async (id) => {
  try {
    await setDefaultAddress(id)
    ElMessage.success('已设为默认')
    load()
  } catch { /* 拦截器已处理 */ }
}

const onDelete = async (item) => {
  try {
    await ElMessageBox.confirm(`删除「${item.receiverName}」的地址？`, '提示', { type: 'warning' }).catch(() => { throw new Error('cancel') })
    await deleteAddress(item.id)
    ElMessage.success('已删除')
    load()
  } catch (e) {
    if (e?.message !== 'cancel') { /* 拦截器已处理 */ }
  }
}
</script>

<template>
  <LoadingMask :show="loading" text="加载地址...">
    <div class="address-list">
      <div v-if="list.length">
        <div v-for="a in list" :key="a.id" class="addr-card">
          <div class="row1">
            <span class="name">{{ a.receiverName }}</span>
            <span class="phone">{{ a.phone }}</span>
            <span v-if="a.isDefault" class="default-tag">默认</span>
          </div>
          <div class="addr">{{ a.province }}{{ a.city }}{{ a.district }} {{ a.detail }}</div>
          <div class="actions">
            <el-button v-if="!a.isDefault" size="small" @click="onSetDefault(a.id)">设为默认</el-button>
            <el-button size="small" @click="router.push(`/user/address/edit?id=${a.id}`)">编辑</el-button>
            <el-button size="small" type="danger" @click="onDelete(a)">删除</el-button>
          </div>
        </div>
      </div>
      <EmptyState v-else-if="!loading" text="暂无收货地址" />
      <div class="add-bar">
        <el-button type="primary" size="large" style="width: 100%" @click="router.push('/user/address/edit')">+ 新增收货地址</el-button>
      </div>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.address-list { padding: 12px 12px 80px; }
.addr-card { background: #fff; border-radius: var(--radius-md); padding: 12px; margin-bottom: 12px; }
.row1 { display: flex; gap: 8px; align-items: center; font-size: 15px; }
.name { font-weight: 600; }
.phone { color: var(--color-text-regular); }
.default-tag { background: var(--color-primary); color: #fff; font-size: 10px; padding: 1px 6px; border-radius: 2px; }
.addr { color: var(--color-text-secondary); font-size: 13px; margin-top: 8px; line-height: 1.5; }
.actions { display: flex; gap: 8px; margin-top: 12px; justify-content: flex-end; }
.add-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: #fff; padding: 12px 16px; border-top: 1px solid #eee; z-index: 10;
}
</style>
