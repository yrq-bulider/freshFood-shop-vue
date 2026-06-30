<script setup>
import { computed } from 'vue'
import PriceText from './PriceText.vue'
import StatusTag from './StatusTag.vue'

const props = defineProps({
  order: { type: Object, required: true },
  showActions: { type: Boolean, default: true },
})

const emit = defineEmits(['cancel', 'pay', 'confirm', 'review', 'rebuy', 'logistics', 'click'])

const totalQty = computed(() =>
  (props.order.items ?? []).reduce((s, i) => s + (i.quantity ?? 0), 0)
)

const actions = computed(() => {
  const s = props.order.status
  const acts = []
  if (s === 1) acts.push({ key: 'cancel', text: '取消订单', plain: true }, { key: 'pay', text: '去支付', primary: true })
  else if (s === 3) acts.push({ key: 'logistics', text: '查看物流', plain: true }, { key: 'confirm', text: '确认收货', primary: true })
  else if (s === 4) acts.push({ key: 'review', text: '去评价', primary: true })
  else if (s === 5) acts.push({ key: 'rebuy', text: '再次购买', primary: true })
  return acts
})

const onAction = (key) => emit(key)
</script>

<template>
  <div class="order-item" @click="emit('click', order)">
    <div class="header">
      <span class="shop">订单号 {{ order.orderId }}</span>
      <StatusTag :status="order.status" :status-text="order.statusText" />
    </div>
    <div
      v-for="it in (order.items ?? []).slice(0, 3)"
      :key="it.id"
      class="goods-row"
    >
      <el-image :src="it.image" fit="cover" class="img">
        <template #error><div class="img-fb">无图</div></template>
      </el-image>
      <div class="info">
        <div class="name">{{ it.name }}</div>
        <div class="spec" v-if="it.specText">{{ it.specText }}</div>
      </div>
      <div class="price-qty">
        <PriceText :value="it.price" />
        <span class="qty">×{{ it.quantity }}</span>
      </div>
    </div>
    <div v-if="(order.items?.length ?? 0) > 3" class="more">共 {{ totalQty }} 件商品...</div>
    <div class="footer">
      <div class="total">
        共 {{ totalQty }} 件，实付：
        <PriceText :value="order.payableAmount ?? order.totalAmount" size="md" color="danger" />
      </div>
      <div v-if="showActions" class="actions" @click.stop>
        <el-button
          v-for="a in actions"
          :key="a.key"
          :type="a.primary ? 'primary' : 'default'"
          :plain="!a.primary"
          size="small"
          @click="onAction(a.key)"
        >{{ a.text }}</el-button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.order-item {
  background: #fff; border-radius: var(--radius-md); padding: 12px;
  margin-bottom: 12px; cursor: pointer;
}
.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
.shop { font-size: 13px; color: var(--color-text-secondary); }
.goods-row { display: flex; gap: 12px; padding: 8px 0; align-items: center; }
.img { width: 64px; height: 64px; border-radius: 4px; background: #f5f5f5; flex-shrink: 0; }
.img-fb { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; color: #ccc; font-size: 12px; }
.info { flex: 1; min-width: 0; }
.name { font-size: 14px; line-height: 1.4; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.spec { font-size: 12px; color: var(--color-text-secondary); margin-top: 4px; }
.price-qty { text-align: right; flex-shrink: 0; }
.qty { display: block; font-size: 12px; color: var(--color-text-secondary); margin-top: 4px; }
.more { font-size: 12px; color: var(--color-text-secondary); text-align: center; padding: 4px 0; }
.footer {
  display: flex; justify-content: space-between; align-items: center;
  padding-top: 12px; margin-top: 8px; border-top: 1px solid #f0f0f0;
}
.total { font-size: 14px; }
.actions { display: flex; gap: 8px; }
</style>
