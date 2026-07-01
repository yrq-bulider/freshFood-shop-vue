<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getHotWords, getSearchHistory, deleteAllHistory, deleteHistory } from '@/api/user/search'
import HotWords from '../components/HotWords.vue'

const router = useRouter()
const hot = ref([])
const history = ref([])
const keyword = ref('')

const loadHistory = async () => {
  try { history.value = (await getSearchHistory()) ?? [] } catch { history.value = [] }
}

onMounted(async () => {
  try { hot.value = (await getHotWords()) ?? [] } catch { hot.value = [] }
  await loadHistory()
})

const goSearch = (kw) => {
  const word = (kw ?? keyword.value).trim()
  if (!word) return
  router.push({ path: '/search/result', query: { keyword: word } })
}

const onClearAll = async () => {
  await deleteAllHistory()
  await loadHistory()
}

const onDeleteOne = async (id) => {
  await deleteHistory(id)
  await loadHistory()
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

    <div v-if="history.length" class="section">
      <div class="section-head">
        <span>历史搜索</span>
        <el-link type="info" :underline="false" @click="onClearAll">清空</el-link>
      </div>
      <div class="history-list">
        <el-tag
          v-for="h in history"
          :key="h.id"
          class="history-tag"
          closable
          @click="goSearch(h.keyword)"
          @close="onDeleteOne(h.id)"
        >{{ h.keyword }}</el-tag>
      </div>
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
.history-list { display: flex; flex-wrap: wrap; gap: 8px; }
.history-tag { cursor: pointer; }
</style>
