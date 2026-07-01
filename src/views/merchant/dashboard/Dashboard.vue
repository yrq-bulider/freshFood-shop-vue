<script setup>
import { onMounted, ref, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts'
import { getOverview } from '@/api/merchant/shop'
import LoadingMask from '@/components/LoadingMask.vue'

const router = useRouter()
const overview = ref(null)
const loading = ref(true)
const chartRef = ref(null)
let chart = null

const renderChart = (data) => {
  if (!chartRef.value) return
  if (!chart) chart = echarts.init(chartRef.value)
  chart.setOption({
    title: { text: '近 7 日销量', left: 'center', textStyle: { fontSize: 14 } },
    tooltip: { trigger: 'axis' },
    grid: { left: 30, right: 20, top: 40, bottom: 30 },
    xAxis: { type: 'category', data: data.dates ?? [] },
    yAxis: { type: 'value' },
    series: [{ type: 'line', smooth: true, data: data.values ?? [], areaStyle: { opacity: 0.3 } }],
  })
}

onMounted(async () => {
  try {
    overview.value = (await getOverview()) ?? null
    if (overview.value?.salesTrend) renderChart(overview.value.salesTrend)
  } catch { /* 静默 */ }
  finally { loading.value = false }
})

onBeforeUnmount(() => { if (chart) { chart.dispose(); chart = null } })

const fmt = (v) => `¥${Number(v ?? 0).toFixed(2)}`
</script>

<template>
  <LoadingMask :show="loading" text="加载工作台...">
    <div class="dashboard">
      <div class="kpi-grid">
        <div class="kpi"><div class="num">{{ overview?.todayOrders ?? 0 }}</div><div class="lbl">今日订单</div></div>
        <div class="kpi"><div class="num">{{ fmt(overview?.todayGmv) }}</div><div class="lbl">今日 GMV</div></div>
        <div class="kpi"><div class="num">{{ overview?.pendingShip ?? 0 }}</div><div class="lbl">待发货</div></div>
        <div class="kpi"><div class="num">{{ overview?.pendingReply ?? 0 }}</div><div class="lbl">待回复评价</div></div>
      </div>

      <el-card class="quick">
        <template #header><span>快捷入口</span></template>
        <div class="quick-grid">
          <div class="quick-item" @click="router.push('/merchant/goods')">📦 商品管理</div>
          <div class="quick-item" @click="router.push('/merchant/orders')">📋 订单处理</div>
          <div class="quick-item" @click="router.push('/merchant/refunds')">↩️ 售后处理</div>
          <div class="quick-item" @click="router.push('/merchant/reviews')">💬 评价管理</div>
          <div class="quick-item" @click="router.push('/merchant/shop')">🏪 店铺设置</div>
          <div class="quick-item" @click="router.push('/merchant/stats')">📊 数据统计</div>
        </div>
      </el-card>

      <el-card class="chart-card">
        <div ref="chartRef" style="width: 100%; height: 280px"></div>
      </el-card>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.dashboard { display: flex; flex-direction: column; gap: 16px; }
.kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.kpi {
  background: #fff; padding: 20px 16px; border-radius: 8px; text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}
.kpi .num { font-size: 24px; font-weight: 600; color: var(--color-primary); }
.kpi .lbl { font-size: 13px; color: var(--color-text-secondary); margin-top: 6px; }
.quick-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.quick-item {
  padding: 16px; text-align: center; cursor: pointer; border-radius: 4px;
  background: #f8f9fa; transition: background 0.15s;
  &:hover { background: rgba(0,185,107,0.08); }
}
.chart-card { margin-bottom: 16px; }
</style>