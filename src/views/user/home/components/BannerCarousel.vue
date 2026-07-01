<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  banners: { type: Array, default: () => [] },
  // 期望: [{ id, image, title, linkType, linkTarget }]
})

const router = useRouter()
const onClick = (b) => {
  if (b.linkType === 'PRODUCT') router.push(`/product/${b.linkTarget}`)
  else if (b.linkType === 'CATEGORY') router.push(`/category/${b.linkTarget}`)
  // NONE / URL 暂不处理
}
</script>

<template>
  <el-carousel v-if="banners.length" height="200px" indicator-position="outside" arrow="always">
    <el-carousel-item v-for="b in banners" :key="b.id" @click="onClick(b)">
      <el-image :src="b.image" fit="cover" class="banner-img">
        <template #error><div class="banner-fallback">{{ b.title || 'Banner' }}</div></template>
      </el-image>
    </el-carousel-item>
  </el-carousel>
  <el-empty v-else description="暂无轮播图" />
</template>

<style lang="scss" scoped>
.banner-img { width: 100%; height: 200px; cursor: pointer; }
.banner-fallback {
  display:flex; align-items:center; justify-content:center;
  width:100%; height:100%; background: var(--color-primary-light); color: var(--color-primary);
}
</style>
