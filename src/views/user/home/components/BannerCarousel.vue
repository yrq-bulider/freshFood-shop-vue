<script setup>
import { useRouter } from 'vue-router'

defineProps({
  banners: { type: Array, default: () => [] },
})

const router = useRouter()
const onClick = (b) => {
  if (b.linkType === 'PRODUCT') router.push(`/user/product/${b.linkTarget}`)
  else if (b.linkType === 'CATEGORY') router.push(`/user/category/${b.linkTarget}`)
}
</script>

<template>
  <div v-if="banners.length" class="banner-wrap">
    <el-carousel height="180px" indicator-position="outside" arrow="always" :autoplay="true" :interval="4000">
      <el-carousel-item v-for="b in banners" :key="b.id" @click="onClick(b)">
        <el-image :src="b.image" fit="cover" class="banner-img">
          <template #error>
            <div class="banner-fallback">{{ b.title || 'Banner' }}</div>
          </template>
        </el-image>
      </el-carousel-item>
    </el-carousel>
  </div>
  <div v-else class="banner-empty">
    <span>暂无轮播图</span>
  </div>
</template>

<style lang="scss" scoped>
.banner-wrap {
  border-radius: var(--radius-md);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  background: #fff;
  :deep(.el-carousel__button) {
    width: 16px; height: 3px; border-radius: 2px;
  }
  :deep(.el-carousel__indicators--outside) {
    margin-top: 8px;
  }
}
.banner-img {
  width: 100%; height: 180px; cursor: pointer;
  display: block;
}
.banner-fallback {
  width: 100%; height: 100%;
  display: flex; align-items: center; justify-content: center;
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-size: 14px;
}
.banner-empty {
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  border: 1px solid #f0f0f0;
  color: #8c8c8c;
  font-size: 13px;
}
</style>