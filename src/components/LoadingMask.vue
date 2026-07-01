<script setup>
defineProps({
  text: { type: String, default: '加载中...' },
  show: { type: Boolean, default: true },
})
</script>

<template>
  <div v-if="show" class="loading-mask" v-loading="true" :element-loading-text="text">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.loading-mask {
  position: relative;
  min-height: 200px;
}
</style>
