<script setup>
defineProps({
  text: { type: String, default: '加载中...' },
  show: { type: Boolean, default: true },
})
</script>

<template>
  <div class="loading-mask" v-loading="show" :element-loading-text="text">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.loading-mask {
  position: relative;
}
</style>