<template>
  <div class="layout-blank">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.layout-blank {
  min-height: 100vh;
  background: var(--color-bg);
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
