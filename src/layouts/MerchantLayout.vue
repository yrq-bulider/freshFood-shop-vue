<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

const onLogout = async () => {
  await auth.logout()
  router.push('/login')
}
</script>

<template>
  <div class="merchant-layout">
    <header class="header">
      <h2>商家后台</h2>
      <div class="user-info">
        <span>{{ auth.userInfo?.name || '商家' }}</span>
        <el-button text @click="onLogout">退出</el-button>
      </div>
    </header>
    <main class="main">
      <router-view />
    </main>
  </div>
</template>

<style lang="scss" scoped>
.merchant-layout { min-height: 100vh; background: #f5f7fa; }
.header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 0 24px; height: 60px; background: #fff;
  border-bottom: 1px solid #eee;
}
.user-info { display: flex; gap: 12px; align-items: center; }
.main { padding: 24px; }
</style>
