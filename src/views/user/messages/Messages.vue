<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { listMessages, markRead, markAllRead } from '@/api/user/message'
import MessageCard from '@/components/MessageCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const list = ref([])
const loading = ref(true)

const load = async () => {
  loading.value = true
  try {
    const data = (await listMessages()) ?? []
    list.value = Array.isArray(data) ? data : (data.list ?? [])
  } catch { list.value = [] }
  finally { loading.value = false }
}
onMounted(load)

const onClick = async (m) => {
  if (!m.read) {
    try { await markRead(m.id); m.read = true } catch { /* 静默 */ }
  }
  if (m.linkUrl) window.open(m.linkUrl, '_blank')
}

const onReadAll = async () => {
  try {
    await markAllRead()
    ElMessage.success('已全部标记为已读')
    list.value.forEach(m => m.read = true)
  } catch { /* 拦截器已处理 */ }
}
</script>

<template>
  <div class="messages">
    <div class="bar">
      <span class="title">消息中心</span>
      <el-button text @click="onReadAll">全部已读</el-button>
    </div>
    <LoadingMask :show="loading" text="加载消息...">
      <div v-if="list.length" class="list">
        <MessageCard v-for="m in list" :key="m.id" :message="m" @click="onClick" />
      </div>
      <EmptyState v-else-if="!loading" text="暂无消息" />
    </LoadingMask>
  </div>
</template>

<style lang="scss" scoped>
.messages { padding: 12px 12px 40px; }
.bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.title { font-size: 16px; font-weight: 600; }
.list { padding: 0; }
</style>
