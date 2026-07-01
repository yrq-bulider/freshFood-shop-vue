<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: { type: Number, required: true },
  statusText: { type: String, default: '' },
})

const map = {
  0: { text: '已取消', type: 'danger' },
  1: { text: '待付款', type: 'warning' },
  2: { text: '待发货', type: 'info' },
  3: { text: '待收货', type: 'primary' },
  4: { text: '待评价', type: 'success' },
  5: { text: '已完成', type: 'info' },
  6: { text: '售后中', type: 'danger' },
}

const cfg = computed(() => map[props.status] ?? { text: '未知', type: 'info' })
const label = computed(() => props.statusText || cfg.value.text)
</script>

<template>
  <el-tag :type="cfg.type" size="small" effect="light" round>{{ label }}</el-tag>
</template>
