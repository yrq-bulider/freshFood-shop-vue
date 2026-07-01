<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import * as echarts from 'echarts'
import {
  getOrdersTrend,
  getUsersGrowth,
  getTopProducts,
  getCategoryDist,
} from '@/api/admin/stats'
import LoadingMask from '@/components/LoadingMask.vue'

// 用 id-ref 模式避免 ref="charts" 数组绑定问题
const loading = ref(true)
const chartIds = ['chart-orders', 'chart-users', 'chart-top', 'chart-cat']
let chartInstances = []

const renderOrders = (data) => {
  const inst = chartInstances[0]
  if (!inst) return
  inst.setOption({
    title: { text: '订单趋势（近 30 日）', left: 'center', textStyle: { fontSize: 14 } },
    tooltip: { trigger: 'axis' },
    grid: { left: 50, right: 30, top: 50, bottom: 40 },
    xAxis: { type: 'category', data: data?.dates ?? [], axisLabel: { rotate: 30 } },
    yAxis: { type: 'value', name: '订单数' },
    series: [{
      type: 'line', smooth: true, data: data?.values ?? [],
      areaStyle: { opacity: 0.25 },
      itemStyle: { color: '#00b86b' },
    }],
  })
}

const renderUsers = (data) => {
  const inst = chartInstances[1]
  if (!inst) return
  inst.setOption({
    title: { text: '用户增长（近 30 日）', left: 'center', textStyle: { fontSize: 14 } },
    tooltip: { trigger: 'axis' },
    grid: { left: 50, right: 30, top: 50, bottom: 40 },
    xAxis: { type: 'category', data: data?.dates ?? [], axisLabel: { rotate: 30 } },
    yAxis: { type: 'value', name: '新增用户' },
    series: [{
      type: 'line', smooth: true, data: data?.values ?? [],
      itemStyle: { color: '#409eff' },
    }],
  })
}

const renderTop = (data) => {
  const inst = chartInstances[2]
  if (!inst) return
  inst.setOption({
    title: { text: '商品销量 Top 10', left: 'center', textStyle: { fontSize: 14 } },
    tooltip: { trigger: 'axis' },
    grid: { left: 110, right: 30, top: 50, bottom: 30 },
    xAxis: { type: 'value', name: '销量' },
    yAxis: { type: 'category', data: data?.names ?? [], inverse: true, axisLabel: { fontSize: 12 } },
    series: [{
      type: 'bar', data: data?.values ?? [],
      itemStyle: { color: '#e6a23c' },
    }],
  })
}

const renderCategory = (data) => {
  const inst = chartInstances[3]
  if (!inst) return
  inst.setOption({
    title: { text: '品类销售占比', left: 'center', textStyle: { fontSize: 14 } },
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    legend: { bottom: 0 },
    series: [{
      type: 'pie', radius: ['40%', '70%'],
      data: data?.items ?? [],
    }],
  })
}

const initCharts = async () => {
  chartInstances = chartIds.map(id => echarts.init(document.getElementById(id)))
  try {
    const [trend, growth, top, cat] = await Promise.all([
      getOrdersTrend({ days: 30 }).catch(() => null),
      getUsersGrowth({ days: 30 }).catch(() => null),
      getTopProducts({ limit: 10 }).catch(() => null),
      getCategoryDist().catch(() => null),
    ])
    renderOrders(trend)
    renderUsers(growth)
    renderTop(top)
    renderCategory(cat)
  } catch { /* 静默 */ }
  finally {
    loading.value = false
  }
}

const onResize = () => chartInstances.forEach(c => c?.resize())

onMounted(() => {
  initCharts()
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  chartInstances.forEach(c => { c?.dispose() })
  chartInstances = []
})
</script>

<template>
  <LoadingMask :show="loading" text="加载统计...">
    <div class="stats-page">
      <h2 class="page-title">数据统计</h2>
      <div class="grid">
        <el-card class="chart-card">
          <div :id="chartIds[0]" class="chart-box"></div>
        </el-card>
        <el-card class="chart-card">
          <div :id="chartIds[1]" class="chart-box"></div>
        </el-card>
      </div>
      <div class="grid">
        <el-card class="chart-card">
          <div :id="chartIds[2]" class="chart-box-tall"></div>
        </el-card>
        <el-card class="chart-card">
          <div :id="chartIds[3]" class="chart-box-tall"></div>
        </el-card>
      </div>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.stats-page { display: flex; flex-direction: column; gap: 16px; }
.page-title { font-size: 18px; margin: 0; }
.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.chart-box { width: 100%; height: 320px; }
.chart-box-tall { width: 100%; height: 360px; }
@media (max-width: 900px) { .grid { grid-template-columns: 1fr; } }
</style>
