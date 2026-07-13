<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import HotWords from '../components/HotWords.vue'

const router = useRouter()
const keyword = ref('')

// 精简版无热搜词接口，前端硬编码
const hot = ['苹果', '香蕉', '车厘子', '鸡蛋', '牛奶', '蔬菜礼盒', '海鲜']

const goSearch = (kw) => {
  const word = (kw ?? keyword.value).trim()
  if (!word) return
  router.push({ name: 'UserSearchResult', query: { keyword: word } })
}
</script>

<template>
  <div class="search-page">
    <el-input
      v-model="keyword"
      placeholder="搜索商品"
      size="large"
      clearable
      @keyup.enter="goSearch()"
    >
      <template #append>
        <el-button type="primary" @click="goSearch()">搜索</el-button>
      </template>
    </el-input>

    <div class="section">
      <div class="section-head"><span>热门搜索</span></div>
      <HotWords :words="hot" @select="goSearch" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.search-page { padding: 8px 0; }
.section { margin-top: 24px; }
.section-head {
  display: flex; justify-content: space-between; align-items: center;
  font-size: 14px; font-weight: 600;
  margin-bottom: 12px;
  color: var(--color-text-primary);
}
</style>
