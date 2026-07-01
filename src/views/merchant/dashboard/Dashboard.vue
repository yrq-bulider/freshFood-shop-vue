<script setup>
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore()
</script>

<template>
  <div class="dashboard">
    <el-card>
      <h2>商家工作台</h2>
      <p>欢迎 {{ auth.userInfo?.name || '商家' }}</p>
      <p class="placeholder">P5 阶段填充：商品管理、订单处理、统计图表</p>
    </el-card>
  </div>
</template>

<style lang="scss" scoped>
.dashboard { max-width: 1200px; margin: 0 auto; }
.placeholder { color: var(--color-text-secondary); font-size: 13px; margin-top: 12px; }
</style>
