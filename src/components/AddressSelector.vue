<script setup>
import { ref, watch } from 'vue'
import { listAddresses } from '@/api/user'

const props = defineProps({
  modelValue: { type: Object, default: null },
})
const emit = defineEmits(['update:modelValue', 'change'])

const list = ref([])
const loading = ref(false)
const dialogVisible = ref(false)

const load = async () => {
  loading.value = true
  try {
    const data = (await listAddresses()) ?? []
    list.value = Array.isArray(data) ? data : (data.list ?? [])
  } catch {
    list.value = []
  } finally {
    loading.value = false
  }
}

watch(dialogVisible, (v) => { if (v) load() })

const pick = (addr) => {
  emit('update:modelValue', addr)
  emit('change', addr)
  dialogVisible.value = false
}
</script>

<template>
  <div class="address-selector">
    <div v-if="modelValue" class="current" @click="dialogVisible = true">
      <div class="row1">
        <span class="name">{{ modelValue.receiverName }}</span>
        <span class="phone">{{ modelValue.phone }}</span>
        <span v-if="modelValue.isDefault" class="default">默认</span>
      </div>
      <div class="addr">{{ modelValue.province }}{{ modelValue.city }}{{ modelValue.district }} {{ modelValue.detail }}</div>
      <div class="change">更换 ›</div>
    </div>
    <div v-else class="empty" @click="dialogVisible = true">
      <el-icon><Location /></el-icon>
      <span>请选择收货地址</span>
    </div>

    <el-dialog v-model="dialogVisible" title="选择地址" width="90%" max-width="500px">
      <div v-loading="loading">
        <div v-if="!list.length" class="no-addr">暂无收货地址，请到「我的」添加</div>
        <div
          v-for="a in list"
          :key="a.id"
          class="addr-item"
          :class="{ active: modelValue?.id === a.id }"
          @click="pick(a)"
        >
          <div class="row1">
            <span class="name">{{ a.receiverName }}</span>
            <span class="phone">{{ a.phone }}</span>
            <span v-if="a.isDefault" class="default">默认</span>
          </div>
          <div class="addr">{{ a.province }}{{ a.city }}{{ a.district }} {{ a.detail }}</div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.address-selector { background: #fff; border-radius: var(--radius-md); padding: 12px; }
.current { position: relative; cursor: pointer; padding-right: 50px; }
.row1 { display: flex; gap: 8px; align-items: center; font-size: 14px; }
.name { font-weight: 600; }
.phone { color: var(--color-text-regular); }
.default {
  background: var(--color-primary); color: #fff;
  font-size: 10px; padding: 1px 4px; border-radius: 2px;
}
.addr { color: var(--color-text-secondary); font-size: 13px; margin-top: 4px; line-height: 1.5; }
.change { position: absolute; right: 0; top: 0; color: var(--color-text-secondary); font-size: 13px; }
.empty {
  display: flex; gap: 8px; align-items: center; justify-content: center;
  color: var(--color-primary); padding: 20px; cursor: pointer;
}
.no-addr { text-align: center; color: var(--color-text-secondary); padding: 40px 0; }
.addr-item {
  padding: 12px; border-bottom: 1px solid #f0f0f0; cursor: pointer;
  &:last-child { border-bottom: none; }
  &.active { background: rgba(0, 185, 107, 0.05); }
}
</style>
