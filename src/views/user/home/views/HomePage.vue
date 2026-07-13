<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getCategories } from '@/api/user/home'
import { searchProducts } from '@/api/user/search'
import LoadingMask from '@/components/LoadingMask.vue'
import EmptyState from '@/components/EmptyState.vue'
import BannerCarousel from '../components/BannerCarousel.vue'
import CategoryGrid from '../components/CategoryGrid.vue'
import RecommendList from '../components/RecommendList.vue'

const router = useRouter()

// 接口文档约定：banner / 热搜词前端硬编码
const banners = [
  { id: 1, title: '当季鲜果 5 折起',     image: 'https://picsum.photos/seed/freshfood-banner-1/960/360', linkType: 'CATEGORY', linkTarget: 1 },
  { id: 2, title: '海鲜水产 当日达',     image: 'https://picsum.photos/seed/freshfood-banner-2/960/360', linkType: 'CATEGORY', linkTarget: 3 },
  { id: 3, title: '粮油调味 满 99 减 20', image: 'https://picsum.photos/seed/freshfood-banner-3/960/360', linkType: 'CATEGORY', linkTarget: 4 },
]

const hotWords = ['车厘子 J 级', '农家土鸡蛋', '海南金煌芒', '乳品烘焙', '北极虾', '当季鲜果', '海鲜水产']

const categories = ref([])
const featured = ref([])
const loading = ref(true)
const featuredLoading = ref(false)

const countdown = ref({ h: '00', m: '00', s: '00' })
let timer = null
const startCountdown = () => {
  const tick = () => {
    const now = new Date()
    const target = new Date(now)
    target.setHours(20, 0, 0, 0)
    if (now >= target) target.setDate(target.getDate() + 1)
    const diff = Math.max(0, Math.floor((target - now) / 1000))
    countdown.value = {
      h: String(Math.floor(diff / 3600)).padStart(2, '0'),
      m: String(Math.floor((diff % 3600) / 60)).padStart(2, '0'),
      s: String(diff % 60).padStart(2, '0'),
    }
  }
  tick()
  timer = setInterval(tick, 1000)
}

onMounted(async () => {
  loading.value = true
  try {
    const cats = await getCategories().catch(() => [])
    categories.value = cats ?? []
  } catch { /* 静默 */ }
  finally { loading.value = false }

  loadFeatured()
  startCountdown()
})

onBeforeUnmount(() => { if (timer) clearInterval(timer) })

const loadFeatured = async () => {
  featuredLoading.value = true
  try {
    const page = await searchProducts({ pageNum: 1, pageSize: 10, sort: 'sales_desc' }).catch(() => null)
    featured.value = page?.list ?? []
  } catch { /* 静默 */ }
  finally { featuredLoading.value = false }
}

const onHotWord = (w) => router.push({ path: '/user/search/result', query: { keyword: w } })
</script>

<template>
  <LoadingMask :show="loading" text="加载首页...">
    <div class="home">
      <div class="hot-words">
        <span class="hot-icon">HOT</span>
        <div class="hot-list">
          <span
            v-for="w in hotWords"
            :key="w"
            class="hot-tag"
            @click="onHotWord(w)"
          >{{ w }}</span>
        </div>
      </div>

      <BannerCarousel :banners="banners" />

      <div class="promo-grid">
        <div class="promo-card seckill">
          <div class="promo-head">
            <span class="promo-title">限时秒杀</span>
            <span class="promo-sub">每天 20:00 准时开抢</span>
          </div>
          <div class="countdown">
            <span class="cd-num">{{ countdown.h }}</span>
            <span class="cd-dot">:</span>
            <span class="cd-num">{{ countdown.m }}</span>
            <span class="cd-dot">:</span>
            <span class="cd-num">{{ countdown.s }}</span>
          </div>
          <el-button type="primary" size="small" round @click="router.push('/user/category/2')">去看看</el-button>
        </div>
        <div class="promo-card brand">
          <div class="promo-head">
            <span class="promo-title">品牌特卖</span>
            <span class="promo-sub">产地直发 · 假一赔十</span>
          </div>
          <div class="promo-feature">
            <span class="feat-tag">新鲜</span>
            <span class="feat-tag">实惠</span>
            <span class="feat-tag">极速达</span>
          </div>
          <el-button type="warning" size="small" round @click="router.push('/user/category/1')">逛逛</el-button>
        </div>
      </div>

      <section class="section">
        <div class="section-head">
          <h3 class="section-title">商品分类</h3>
          <span class="section-sub">共 {{ categories.length }} 个品类</span>
        </div>
        <CategoryGrid :categories="categories" />
        <EmptyState
          v-if="!loading && !categories.length"
          text="首页暂无内容"
          height="120px"
        />
      </section>

      <section class="section">
        <div class="section-head">
          <h3 class="section-title">为你精选</h3>
          <span class="section-sub">销量优先 · 每日更新</span>
        </div>
        <LoadingMask :show="featuredLoading && !featured.length" text="加载精选...">
          <RecommendList :products="featured" />
        </LoadingMask>
      </section>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.home {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.hot-words {
  background: #fff;
  border-radius: var(--radius-md);
  padding: 10px 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  box-shadow: var(--shadow-card);
}
.hot-icon {
  background: linear-gradient(135deg, #ff6b35, #ff3030);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  letter-spacing: 1px;
  flex-shrink: 0;
}
.hot-list {
  flex: 1;
  display: flex;
  gap: 10px;
  overflow-x: auto;
  scrollbar-width: none;
  &::-webkit-scrollbar { display: none; }
}
.hot-tag {
  flex-shrink: 0;
  font-size: 13px;
  color: var(--color-text-regular);
  padding: 2px 4px;
  cursor: pointer;
  white-space: nowrap;
  &:hover { color: var(--color-primary); }
}

.promo-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}
.promo-card {
  background: #fff;
  border-radius: var(--radius-md);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: var(--shadow-card);
  position: relative;
  overflow: hidden;
  min-height: 130px;

  &.seckill {
    background: linear-gradient(135deg, #fff5f0 0%, #ffffff 70%);
  }
  &.brand {
    background: linear-gradient(135deg, #f0f8ff 0%, #ffffff 70%);
  }
}
.promo-head { display: flex; flex-direction: column; gap: 2px; }
.promo-title { font-size: 17px; font-weight: 700; color: var(--color-text-primary); }
.promo-sub   { font-size: 11px; color: var(--color-text-secondary); }

.countdown { display: flex; align-items: center; gap: 4px; }
.cd-num {
  background: #1f1f1f;
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  padding: 3px 6px;
  border-radius: 4px;
  min-width: 24px;
  text-align: center;
  font-variant-numeric: tabular-nums;
}
.cd-dot { font-size: 13px; font-weight: 700; color: #1f1f1f; }

.promo-feature { display: flex; gap: 6px; }
.feat-tag {
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
}

.section {
  background: transparent;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 0 2px;
}
.section-title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  color: var(--color-text-primary);
  position: relative;
  padding-left: 10px;
  &::before {
    content: '';
    position: absolute;
    left: 0; top: 4px; bottom: 4px;
    width: 3px;
    background: var(--color-primary);
    border-radius: 2px;
  }
}
.section-sub {
  font-size: 12px;
  color: var(--color-text-secondary);
}
</style>
