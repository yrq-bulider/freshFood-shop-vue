<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import * as echarts from 'echarts'
import { getSalesTrend } from '@/api/merchant/shop'
import LoadingMask from '@/components/LoadingMask.vue'

const loading = ref(true)
const lineRef = ref(null)
const barRef = ref(null)
let lineChart = null
let barChart = null

const renderLine = (data) => {
  if (!lineRef.value) return
  if (!lineChart) lineChart = echarts.init(lineRef.value)
  lineChart.setOption({
    title: { text: '近 30 日销量趋势', left: 'center', textStyle: { fontSize: 14 } },
    tooltip: { trigger: 'axis' },
    grid: { left: 50, right: 30, top: 50, bottom: 40 },
    xAxis: { type: 'category', data: data.dates ?? [], axisLabel: { rotate: 30 } },
    yAxis: { type: 'value', name: 'GMV (元)' },
    series: [{
      type: 'line',
      smooth: true,
      data: data.values ?? [],
      areaStyle: { opacity: 0.3 },
      itemStyle: { color: '#00b86b' },
    }],
  })
}

const renderBar = (data) => {
  if (!barRef.value) return
  if (!barChart) barChart = echarts.init(barRef.value)
  barChart.setOption({
    title: { text: '近 30 日订单量', left: 'center', textStyle: { fontSize: 14 } },
    tooltip: { trigger: 'axis' },
    grid: { left: 50, right: 30, top: 50, bottom: 40 },
    xAxis: { type: 'category', data: data.dates ?? [], axisLabel: { rotate: 30 } },
    yAxis: { type: 'value', name: '订单数' },
    series: [{
      type: 'bar',
      data: data.orders ?? [],
      itemStyle: { color: '#409eff' },
    }],
  })
}

onMounted(async () => {
  try {
    const data = (await getSalesTrend({ days: 30 })) ?? {}
    renderLine(data)
    renderBar(data)
  } catch { /* 静默 */ }
  finally { loading.value = false }
})

onBeforeUnmount(() => {
  if (lineChart) { lineChart.dispose(); lineChart = null }
  if (barChart) { barChart.dispose(); barChart = null }
})

const onResize = () => {
  lineChart?.resize()
  barChart?.resize()
}
window.addEventListener('resize', onResize)
onBeforeUnmount(() => window.removeEventListener('resize', onResize))
</script>

<template>
  <LoadingMask :show="loading" text="加载统计数据...">
    <div class="stats-page">
      <el-card class="chart-card">
        <div ref="lineRef" style="width: 100%; height: 360px"></div>
      </el-card>
      <el-card class="chart-card">
        <div ref="barRef" style="width: 100%; height: 360px"></div>
      </el-card>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.stats-page { display: flex; flex-direction: column; gap: 16px; }
.chart-card { margin-bottom: 0; }
</style>