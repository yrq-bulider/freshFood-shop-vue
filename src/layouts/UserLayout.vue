<!-- 用户端默认布局：顶部 nav + 内容区 + 底部 Tab -->
<script setup>
// 默认布局：顶部 nav + 内容区 + 底部 Tab
</script>

<template>
  <div class="layout-default">
    <header class="layout-header">
      <div class="layout-header__inner">
        <span class="logo">鲜购</span>
      </div>
    </header>
    <main class="layout-main">
      <router-view />
    </main>
    <nav class="layout-tabbar">
      <router-link to="/user/home" class="tab">首页</router-link>
      <router-link to="/user/search" class="tab">分类</router-link>
      <router-link to="/user/cart" class="tab">购物车</router-link>
      <router-link to="/user/messages" class="tab">消息</router-link>
      <router-link to="/user/profile" class="tab">我的</router-link>
    </nav>
  </div>
</template>

<style lang="scss" scoped>
.layout-default {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
}

.layout-header {
  height: var(--header-height);
  background: var(--color-bg-card);
  border-bottom: 1px solid var(--color-border);
  position: sticky;
  top: 0;
  z-index: 10;

  &__inner {
    max-width: var(--layout-max-width);
    margin: 0 auto;
    height: 100%;
    display: flex;
    align-items: center;
    padding: 0 24px;
  }

  .logo {
    font-size: 20px;
    font-weight: 600;
    color: var(--color-primary);
  }
}

.layout-main {
  flex: 1;
  max-width: var(--layout-max-width);
  width: 100%;
  margin: 0 auto;
  padding: 24px;
  padding-bottom: calc(var(--tabbar-height) + 24px);
}

.layout-tabbar {
  height: var(--tabbar-height);
  background: var(--color-bg-card);
  border-top: 1px solid var(--color-border);
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  z-index: 10;

  .tab {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-secondary);
    font-size: 14px;

    &.router-link-active {
      color: var(--color-primary);
    }
  }
}
</style>
