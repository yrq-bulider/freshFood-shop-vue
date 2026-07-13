<script setup>
import { useRouter } from 'vue-router'

defineProps({
  categories: { type: Array, default: () => [] },
})

const router = useRouter()
const onClick = (c) => router.push(`/user/category/${c.id}`)

// 取类目名首字做图标（没有 logo 时兜底）
const pickChar = (name) => (name || '?').slice(0, 1)
</script>

<template>
  <div v-if="categories.length" class="category-card">
    <div class="category-grid">
      <div v-for="c in categories" :key="c.id" class="cat-item" @click="onClick(c)">
        <div class="cat-icon">
          <img v-if="c.icon" :src="c.icon" :alt="c.name" />
          <span v-else>{{ pickChar(c.name) }}</span>
        </div>
        <div class="cat-name">{{ c.name }}</div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.category-card {
  background: #fff;
  border: 1px solid #f0f0f0;
  padding: 16px 8px;
}
.category-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  @media (max-width: 900px) { grid-template-columns: repeat(3, 1fr); }
  @media (max-width: 560px) { grid-template-columns: repeat(2, 1fr); }
  gap: 16px 8px;
}
.cat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}
.cat-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--color-primary-light);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  overflow: hidden;
  img { width: 100%; height: 100%; object-fit: cover; }
}
.cat-name {
  font-size: 12px;
  color: var(--color-text-regular);
  margin-top: 6px;
  text-align: center;
}
</style>