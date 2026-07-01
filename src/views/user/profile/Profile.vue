<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'
import { getUnreadCount } from '@/api/user/message'
import LoadingMask from '@/components/LoadingMask.vue'

const auth = useAuthStore()
const router = useRouter()
const unread = ref(0)
const loading = ref(true)

onMounted(async () => {
  try {
    unread.value = (await getUnreadCount()) ?? 0
  } catch { /* 静默 */ }
  finally { loading.value = false }
})

const onLogout = async () => {
  await auth.logout()
  ElMessage.success('已退出')
  router.push('/login')
}

const go = (path) => router.push(`/user/${path}`)
</script>

<template>
  <LoadingMask :show="loading" text="加载中...">
    <div class="profile">
      <div class="header">
        <el-avatar :size="64" :src="auth.userInfo?.avatar">{{ (auth.userInfo?.name || 'U')[0] }}</el-avatar>
        <div class="info">
          <div class="name">{{ auth.userInfo?.name || '未登录' }}</div>
          <div class="phone">{{ auth.userInfo?.phone || '' }}</div>
        </div>
        <el-button text @click="onLogout">退出</el-button>
      </div>

      <div class="grid">
        <div class="cell" @click="go('order')">
          <div class="num">—</div><div class="lbl">我的订单</div>
        </div>
        <div class="cell" @click="go('favorites')">
          <div class="num">—</div><div class="lbl">我的收藏</div>
        </div>
        <div class="cell" @click="go('address')">
          <div class="num">—</div><div class="lbl">收货地址</div>
        </div>
        <div class="cell" @click="go('messages')">
          <div class="num">{{ unread }}</div><div class="lbl">消息</div>
          <span v-if="unread > 0" class="badge">{{ unread }}</span>
        </div>
      </div>

      <div class="list-card">
        <div class="list-item" @click="go('order')">我的订单 ›</div>
        <div class="list-item" @click="go('favorites')">我的收藏 ›</div>
        <div class="list-item" @click="go('address')">地址管理 ›</div>
        <div class="list-item" @click="go('messages')">消息中心 ›</div>
        <div class="list-item" @click="ElMessage.info('设置在 P5+ 开放')">设置 ›</div>
      </div>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.profile { padding: 12px 12px 40px; }
.header {
  display: flex; align-items: center; gap: 12px;
  background: linear-gradient(135deg, var(--color-primary), #00a05d);
  color: #fff; padding: 20px 16px; border-radius: var(--radius-md);
  margin-bottom: 12px;
}
.info { flex: 1; }
.name { font-size: 18px; font-weight: 500; }
.phone { font-size: 13px; opacity: 0.9; margin-top: 4px; }
.grid {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;
  background: #fff; padding: 16px 0; border-radius: var(--radius-md); margin-bottom: 12px;
}
.cell { text-align: center; position: relative; cursor: pointer; }
.num { font-size: 18px; font-weight: 600; color: var(--color-primary); }
.lbl { font-size: 12px; color: var(--color-text-secondary); margin-top: 4px; }
.badge {
  position: absolute; top: 0; right: 25%; background: #f56c6c; color: #fff;
  font-size: 10px; padding: 0 4px; border-radius: 8px; min-width: 16px; text-align: center;
}
.list-card { background: #fff; border-radius: var(--radius-md); overflow: hidden; }
.list-item {
  padding: 14px 16px; border-bottom: 1px solid #f0f0f0; font-size: 14px; cursor: pointer;
  &:last-child { border-bottom: none; }
}
</style>
