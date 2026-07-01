<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  categories: { type: Array, default: () => [] },
  // 期望: [{ id, name, icon? }] —— 后端最多两级，前端只展一级
})

const router = useRouter()
const onClick = (c) => router.push(`/category/${c.id}`)
</script>

<template>
  <div class="category-grid">
    <div v-for="c in categories" :key="c.id" class="cat-item" @click="onClick(c)">
      <div class="cat-icon">{{ c.name?.charAt(0) || '?' }}</div>
      <div class="cat-name">{{ c.name }}</div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  padding: 16px 0;
}
.cat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}
.cat-icon {
  width: 48px; height: 48px;
  border-radius: 50%;
  background: var(--color-primary-light);
  color: var(--color-primary);
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; font-weight: 600;
  transition: transform 0.2s;
}
.cat-item:hover .cat-icon { transform: scale(1.08); }
.cat-name { font-size: 12px; color: var(--color-text-regular); margin-top: 6px; }
</style>
