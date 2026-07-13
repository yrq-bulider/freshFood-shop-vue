<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const tabs = [
  { path: '/user/home', label: '首页' },
  { path: '/user/cart', label: '购物车' },
  { path: '/user/order', label: '我的订单' },
]

const isHome = () => route.path === '/user/home'
</script>

<template>
  <div class="layout-default">
    <header class="layout-header">
      <div class="layout-header__inner">
        <div v-if="isHome()" class="home-brand">
          <span class="brand-logo">鲜锋商城</span>
        </div>
        <div v-else class="search-bar" @click="router.push('/user/search')">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span class="placeholder">搜索商品</span>
        </div>
      </div>
    </header>

    <main class="layout-main">
      <router-view />
    </main>

    <nav class="layout-tabbar">
      <router-link
        v-for="t in tabs"
        :key="t.path"
        :to="t.path"
        class="tab"
        active-class="active"
      >
        <span class="tab-label">{{ t.label }}</span>
      </router-link>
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
  background: #fff;
  border-bottom: 1px solid #e8e8e8;
  position: sticky;
  top: 0;
  z-index: 100;

  &__inner {
    height: var(--header-height);
    max-width: var(--layout-max-width);
    margin: 0 auto;
    display: flex;
    align-items: center;
    padding: 0 16px;
  }
}

.home-brand {
  display: flex;
  align-items: center;
  gap: 6px;
}
.brand-logo {
  font-size: 18px;
  font-weight: 600;
  color: var(--color-primary);
  letter-spacing: 1px;
}

.search-bar {
  flex: 1;
  height: 36px;
  background: var(--color-bg);
  border-radius: 18px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 14px;
  color: var(--color-text-secondary);
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background: #ececec; }

  .placeholder { font-size: 13px; }
}

.layout-main {
  flex: 1;
  max-width: var(--layout-max-width);
  width: 100%;
  margin: 0 auto;
  padding: 12px;
  padding-bottom: calc(var(--tabbar-height) + 16px);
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
  z-index: 100;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.04);

  .tab {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--color-text-secondary);
    font-size: 14px;
    transition: color 0.2s;
    position: relative;

    &.active {
      color: var(--color-primary);
      font-weight: 500;

      &::before {
        content: '';
        position: absolute;
        top: 6px;
        width: 28px;
        height: 3px;
        background: var(--color-primary);
        border-radius: 2px;
      }
    }
  }
}
</style>