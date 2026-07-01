<script setup>
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore()
</script>

<template>
  <div class="dashboard">
    <el-card>
      <h2>管理控制台</h2>
      <p>欢迎 {{ auth.userInfo?.name || '管理员' }}</p>
      <p class="placeholder">P6 阶段填充：用户管理、商家审核、内容审核、统计</p>
    </el-card>
  </div>
</template>

<style lang="scss" scoped>
.dashboard { max-width: 1200px; margin: 0 auto; }
.placeholder { color: var(--color-text-secondary); font-size: 13px; margin-top: 12px; }
</style>
