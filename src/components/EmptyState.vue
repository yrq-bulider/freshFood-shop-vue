<script setup>
defineProps({
  text: { type: String, default: '暂无数据' },
  height: { type: String, default: '180px' },
})
</script>

<template>
  <div class="empty-state" :style="{ minHeight: height }">
    <el-empty :description="text" />
  </div>
</template>

<style lang="scss" scoped>
.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
