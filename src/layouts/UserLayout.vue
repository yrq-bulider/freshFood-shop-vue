<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { House, ShoppingCart, List } from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()

const tabs = [
  { path: '/user/home',  label: '首页',     icon: House },
  { path: '/user/cart',  label: '购物车',   icon: ShoppingCart },
  { path: '/user/order', label: '我的订单', icon: List },
]

const isHome = computed(() => route.path === '/user/home')
const goSearch = () => router.push('/user/search')
</script>

<template>
  <div class="layout-default">
    <header class="layout-header">
      <div class="layout-header__inner">
        <div class="brand" :class="{ compact: !isHome }">
          <span class="brand-logo">鲜锋商城</span>
          <span class="brand-tag">产地直发 · 当日配送</span>
        </div>
        <div class="search-bar" @click="goSearch">
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span class="placeholder">搜索商品 / 产地</span>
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
        <el-icon class="tab-icon"><component :is="t.icon" /></el-icon>
        <span class="tab-label">{{ t.label }}</span>
      </router-link>
    </nav>
  </div>
</template>

<style lang="scss" scoped>
.layout-default {
  display: flex;
  flex-direction: column;
  background: var(--color-bg);
  // 固定底栏占位，避免最后一条内容被遮挡
  padding-bottom: var(--tabbar-height);
}

.layout-header {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  position: sticky;
  top: 0;
  z-index: 100;
  color: #fff;

  &__inner {
    min-height: var(--header-height);
    max-width: var(--layout-max-width);
    margin: 0 auto;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 16px;
  }
}

.brand {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex-shrink: 0;
  transition: all 0.2s;

  &.compact {
    flex-direction: row;
    align-items: baseline;
    .brand-tag { display: none; }
  }
}
.brand-logo {
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 1px;
}
.brand-tag {
  font-size: 11px;
  opacity: 0.85;
}

.search-bar {
  flex: 1;
  min-width: 0;
  height: 34px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 18px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 14px;
  color: var(--color-text-secondary);
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background: #fff; }

  .placeholder { font-size: 13px; }
}

.layout-main {
  flex: 1;
  max-width: var(--layout-max-width);
  width: 100%;
  margin: 0 auto;
  padding: 12px;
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
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2px;
    color: var(--color-text-secondary);
    font-size: 12px;
    transition: color 0.2s;

    &.active {
      color: var(--color-primary);
      font-weight: 500;
    }
  }
  .tab-icon {
    font-size: 20px;
  }
}
</style>
