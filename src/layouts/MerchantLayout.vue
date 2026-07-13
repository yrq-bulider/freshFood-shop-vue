<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import {
  Odometer,
  List,
} from '@element-plus/icons-vue'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const menus = [
  { path: '/merchant/dashboard', label: '工作台', icon: Odometer },
  { path: '/merchant/orders', label: '订单处理', icon: List },
]

const activeMenu = computed(() => {
  const p = route.path
  const parts = p.split('/').filter(Boolean)
  if (parts.length > 2) return '/' + parts.slice(0, 2).join('/')
  return p
})

const currentMenu = computed(() => menus.find((m) => m.path === activeMenu.value) ?? menus[0])
const currentIcon = computed(() => currentMenu.value.icon)
const currentLabel = computed(() => currentMenu.value.label)

const onLogout = async () => {
  await auth.logout()
  router.push('/login')
}
</script>

<template>
  <div class="merchant-layout">
    <aside class="sidebar">
      <div class="logo-wrap">
        <div class="logo-text">
          <div class="logo-title">鲜锋商家后台</div>
          <div class="logo-sub">Merchant Center</div>
        </div>
      </div>
      <el-menu :default-active="activeMenu" router>
        <el-menu-item v-for="m in menus" :key="m.path" :index="m.path">
          <el-icon><component :is="m.icon" /></el-icon>
          <span>{{ m.label }}</span>
        </el-menu-item>
      </el-menu>
    </aside>
    <div class="main">
      <header class="topbar">
        <div class="crumb">
          <el-icon><component :is="currentIcon" /></el-icon>
          <span>{{ currentLabel }}</span>
        </div>
        <div class="user-area">
          <span class="user-name">{{ auth.userInfo?.shopName || auth.userInfo?.username || '商家' }}</span>
          <el-button text @click="onLogout">退出</el-button>
        </div>
      </header>
      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.merchant-layout { display: flex; min-height: 100vh; }
.sidebar {
  width: 220px;
  background: linear-gradient(180deg, #001529 0%, #002140 100%);
  color: #fff;
  display: flex;
  flex-direction: column;
}
.logo-wrap {
  padding: 18px 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.logo-title { font-size: 15px; font-weight: 600; letter-spacing: 1px; }
.logo-sub { font-size: 10px; color: rgba(255, 255, 255, 0.5); letter-spacing: 1px; margin-top: 2px; }
.sidebar :deep(.el-menu) { background: transparent; border: none; flex: 1; }
.sidebar :deep(.el-menu-item) {
  color: rgba(255, 255, 255, 0.85);
  font-size: 13px;
  height: 44px;
  line-height: 44px;
  margin: 0 8px;
}
.sidebar :deep(.el-menu-item.is-active) {
  background: #ff9800 !important;
  color: #fff !important;
}
.sidebar :deep(.el-menu-item:hover) { background: rgba(255, 152, 0, 0.12) !important; color: #fff; }

.main { flex: 1; display: flex; flex-direction: column; background: var(--color-bg); min-width: 0; }
.topbar {
  height: 56px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.06);
}
.crumb {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--color-text-primary);
  font-weight: 500;
  :deep(.el-icon) { color: #ff9800; }
}
.user-area { display: flex; align-items: center; gap: 12px; }
.user-name {
  font-size: 13px;
  color: var(--color-text-regular);
  padding: 4px 12px;
  background: var(--color-bg);
  border-radius: 999px;
}
.content { flex: 1; padding: 20px 24px; overflow: auto; }
</style>