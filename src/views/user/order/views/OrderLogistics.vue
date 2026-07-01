<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getOrderLogistics } from '@/api/user/order'
import LoadingMask from '@/components/LoadingMask.vue'
import EmptyState from '@/components/EmptyState.vue'

const route = useRoute()
const orderId = route.params.id

const data = ref(null)
const loading = ref(true)

const load = async () => {
  loading.value = true
  try {
    data.value = (await getOrderLogistics(orderId)) ?? null
  } catch {
    data.value = null
  } finally {
    loading.value = false
  }
}
onMounted(load)
</script>

<template>
  <LoadingMask :show="loading" text="加载物流...">
    <div v-if="data" class="logistics">
      <div class="summary">
        <div class="company">{{ data.company }} · {{ data.trackingNo }}</div>
        <div class="status">{{ data.statusText }}</div>
      </div>

      <div class="timeline">
        <div
          v-for="(t, i) in data.traces ?? []"
          :key="i"
          class="trace"
          :class="{ first: i === 0 }"
        >
          <div class="dot"></div>
          <div class="content">
            <div class="desc">{{ t.desc }}</div>
            <div class="time">{{ t.time }}</div>
          </div>
        </div>
      </div>
    </div>
    <EmptyState v-else-if="!loading" text="暂无物流信息" />
  </LoadingMask>
</template>

<style lang="scss" scoped>
.logistics { padding: 16px; }
.summary {
  background: #fff; border-radius: var(--radius-md); padding: 16px; margin-bottom: 16px;
}
.company { font-size: 15px; font-weight: 500; }
.status { font-size: 13px; color: var(--color-primary); margin-top: 4px; }
.timeline { background: #fff; border-radius: var(--radius-md); padding: 16px; }
.trace {
  display: flex; gap: 16px; padding: 8px 0; position: relative;
  &:not(:last-child)::after {
    content: ''; position: absolute; left: 7px; top: 24px; bottom: -8px;
    width: 1px; background: #e0e0e0;
  }
  &.first .dot { background: var(--color-primary); box-shadow: 0 0 0 3px rgba(0,185,107,0.2); }
  &.first .desc { font-weight: 600; color: var(--color-primary); }
}
.dot {
  width: 15px; height: 15px; border-radius: 50%; background: #ccc; flex-shrink: 0; margin-top: 4px;
}
.content { flex: 1; min-width: 0; }
.desc { font-size: 14px; line-height: 1.5; }
.time { font-size: 12px; color: var(--color-text-secondary); margin-top: 4px; }
</style>
