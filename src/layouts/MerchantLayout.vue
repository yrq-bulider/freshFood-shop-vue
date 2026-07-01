<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import {
  Odometer,
  Goods,
  List,
  RefreshLeft,
  ChatDotRound,
  Shop,
  TrendCharts,
} from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const menus = [
  { path: '/merchant/dashboard', label: '工作台', icon: Odometer },
  { path: '/merchant/goods', label: '商品管理', icon: Goods },
  { path: '/merchant/orders', label: '订单处理', icon: List },
  { path: '/merchant/refunds', label: '售后处理', icon: RefreshLeft },
  { path: '/merchant/reviews', label: '评价管理', icon: ChatDotRound },
  { path: '/merchant/shop', label: '店铺设置', icon: Shop },
  { path: '/merchant/stats', label: '数据统计', icon: TrendCharts },
]

const activeMenu = computed(() => {
  const p = route.path
  // If path has more than 2 segments beyond /merchant, drop the last
  const parts = p.split('/').filter(Boolean)
  if (parts.length > 2) return '/' + parts.slice(0, 2).join('/')
  return p
})

const onLogout = async () => {
  await auth.logout()
  router.push('/login')
}
</script>

<template>
  <div class="merchant-layout">
    <aside class="sidebar">
      <h2 class="logo">商家后台</h2>
      <el-menu :default-active="activeMenu" router>
        <el-menu-item v-for="m in menus" :key="m.path" :index="m.path">
          <el-icon><component :is="m.icon" /></el-icon>
          <span>{{ m.label }}</span>
        </el-menu-item>
      </el-menu>
    </aside>
    <div class="main">
      <header class="topbar">
        <span class="title">{{ auth.userInfo?.name || '商家' }}</span>
        <el-button text @click="onLogout">退出</el-button>
      </header>
      <main class="content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.merchant-layout { display: flex; min-height: 100vh; }
.sidebar { width: 200px; background: #001529; color: #fff; }
.logo { padding: 16px; margin: 0; font-size: 16px; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1); }
.sidebar :deep(.el-menu) { background: transparent; border: none; }
.sidebar :deep(.el-menu-item) { color: rgba(255,255,255,0.85); }
.sidebar :deep(.el-menu-item.is-active) { background: var(--color-primary); color: #fff; }
.main { flex: 1; display: flex; flex-direction: column; background: #f5f7fa; }
.topbar {
  height: 56px; background: #fff; display: flex; align-items: center; justify-content: space-between;
  padding: 0 24px; box-shadow: 0 1px 4px rgba(0,21,41,0.08);
}
.content { flex: 1; padding: 24px; overflow: auto; }
</style>