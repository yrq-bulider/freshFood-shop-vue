<script setup>
import { computed } from 'vue'

const props = defineProps({
  message: { type: Object, required: true },
})

const emit = defineEmits(['click'])

const typeMap = { 1: '系统通知', 2: '订单通知', 3: '活动通知' }
const typeColor = { 1: 'info', 2: 'primary', 3: 'warning' }
const tagText = computed(() => typeMap[props.message.type] ?? '消息')
const tagType = computed(() => typeColor[props.message.type] ?? 'info')
</script>

<template>
  <div class="msg-card" :class="{ unread: !message.read }" @click="emit('click', message)">
    <div class="row1">
      <el-tag :type="tagType" size="small">{{ tagText }}</el-tag>
      <span class="title">{{ message.title }}</span>
      <span v-if="!message.read" class="dot"></span>
    </div>
    <div class="content">{{ message.content }}</div>
    <div class="time">{{ message.createTime }}</div>
  </div>
</template>

<style lang="scss" scoped>
.msg-card { background: #fff; border-radius: var(--radius-md); padding: 12px; margin-bottom: 8px; cursor: pointer; position: relative; }
.msg-card.unread { background: #fffbf0; }
.row1 { display: flex; align-items: center; gap: 8px; }
.title { font-size: 14px; font-weight: 500; flex: 1; }
.dot { width: 8px; height: 8px; background: var(--color-primary); border-radius: 50%; }
.content { color: var(--color-text-secondary); font-size: 13px; margin-top: 6px; line-height: 1.5; }
.time { font-size: 12px; color: var(--color-text-secondary); margin-top: 6px; text-align: right; }
</style>
