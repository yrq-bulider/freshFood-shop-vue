<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { previewOrder, createOrder } from '@/api/user/order'
import { listAddresses } from '@/api/user/address'
import PriceText from '@/components/PriceText.vue'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const route = useRoute()
const router = useRouter()

const cartIds = computed(() => {
  const raw = route.query.cartIds ?? ''
  return String(raw).split(',').map((s) => Number(s)).filter(Boolean)
})

const address = ref(null)

const preview = ref(null)
const loading = ref(true)
const submitting = ref(false)
const remark = ref('')
const couponId = ref(null)

const loadAddresses = async () => {
  try {
    const data = (await listAddresses()) ?? []
    const list = Array.isArray(data) ? data : (data.list ?? [])
    const def = list.find(x => x.isDefault) ?? list[0]
    address.value = def ?? null
  } catch {
    address.value = null
  }
}

const loadPreview = async () => {
  loading.value = true
  try {
    const data = await previewOrder({ cartIds: cartIds.value, addressId: address.value?.id || 0 })
    preview.value = data ?? null
  } catch {
    preview.value = null
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  if (!cartIds.value.length) {
    loading.value = false
    return
  }
  await loadAddresses()
  await loadPreview()
})

const onPickCoupon = (c) => {
  couponId.value = couponId.value === c.id ? null : c.id
}

const onSubmit = async () => {
  if (!address.value?.id) return ElMessage.warning('请选择收货地址')
  if (!cartIds.value.length) return ElMessage.warning('购物车参数缺失')
  submitting.value = true
  try {
    const res = await createOrder({
      cartIds: cartIds.value,
      addressId: address.value.id,
      couponId: couponId.value,
      remark: remark.value,
    })
    ElMessage.success('订单创建成功')
    router.replace(`/pay/${res.orderId}`)
  } catch { /* 拦截器已弹错 */ }
  finally { submitting.value = false }
}

const onPickAddress = async () => {
  await router.push('/user/address')
  await loadAddresses()
  await loadPreview()
}
</script>

<template>
  <LoadingMask :show="loading" text="加载订单预览...">
    <div v-if="preview" class="checkout">
      <div class="addr-card" @click="onPickAddress">
        <template v-if="address">
          <div class="row1">
            <span class="name">{{ address.receiverName }}</span>
            <span class="phone">{{ address.phone }}</span>
            <span v-if="address.isDefault" class="default-tag">默认</span>
          </div>
          <div class="addr">{{ address.province }}{{ address.city }}{{ address.district }} {{ address.detail }}</div>
        </template>
        <div v-else class="addr-empty">请选择收货地址</div>
      </div>

      <div class="goods-card">
        <div
          v-for="it in preview.items ?? []"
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
          <div class="right">
            <PriceText :value="it.price" />
            <span class="qty">×{{ it.quantity }}</span>
          </div>
        </div>
      </div>

      <div v-if="(preview.availableCoupons ?? []).length" class="coupon-card">
        <div class="title">可用优惠券</div>
        <div class="coupons">
          <div
            v-for="c in preview.availableCoupons"
            :key="c.id"
            class="coupon"
            :class="{ active: couponId === c.id }"
            @click="onPickCoupon(c)"
          >
            <PriceText :value="c.amount" color="danger" />
            <span class="c-name">{{ c.name }}</span>
          </div>
        </div>
      </div>

      <div class="remark-card">
        <div class="title">订单备注</div>
        <el-input v-model="remark" type="textarea" :rows="2" placeholder="选填，可备注口味/送达时间等" maxlength="100" show-word-limit />
      </div>

      <div class="amount-card">
        <div class="row"><span>商品总额</span><PriceText :value="preview.totalAmount" /></div>
        <div class="row"><span>运费</span><PriceText :value="preview.shippingFee" /></div>
        <div v-if="preview.discountAmount" class="row"><span>优惠</span><PriceText :value="'-' + preview.discountAmount" color="danger" /></div>
        <div class="row total"><span>实付</span><PriceText :value="preview.payableAmount" size="lg" color="danger" /></div>
      </div>

      <div class="submit-bar">
        <div class="pay-amt">
          实付 <PriceText :value="preview.payableAmount" size="lg" color="danger" />
        </div>
        <el-button type="primary" :loading="submitting" size="large" @click="onSubmit">提交订单</el-button>
      </div>
    </div>
    <EmptyState v-else-if="!loading" text="订单预览加载失败" />
  </LoadingMask>
</template>

<style lang="scss" scoped>
.checkout { padding: 8px 0 100px; }
.addr-card, .goods-card, .coupon-card, .remark-card, .amount-card {
  background: #fff; border-radius: var(--radius-md); padding: 12px; margin-bottom: 12px;
}
.addr-card { cursor: pointer; }
.row1 { display: flex; gap: 12px; font-size: 15px; font-weight: 500; align-items: center; }
.addr { color: var(--color-text-secondary); font-size: 13px; margin-top: 6px; line-height: 1.5; }
.default-tag { background: var(--color-primary); color: #fff; font-size: 10px; padding: 1px 6px; border-radius: 2px; }
.addr-empty { color: var(--color-primary); font-size: 14px; padding: 8px 0; }
.goods-row { display: flex; gap: 12px; padding: 8px 0; align-items: center; }
.goods-row + .goods-row { border-top: 1px solid #f5f5f5; }
.img { width: 64px; height: 64px; border-radius: 4px; background: #f5f5f5; flex-shrink: 0; }
.img-fb { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; color: #ccc; font-size: 12px; }
.info { flex: 1; min-width: 0; }
.name { font-size: 14px; line-height: 1.4; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.spec { font-size: 12px; color: var(--color-text-secondary); margin-top: 4px; }
.right { text-align: right; flex-shrink: 0; }
.qty { display: block; font-size: 12px; color: var(--color-text-secondary); margin-top: 4px; }
.title { font-size: 14px; font-weight: 500; margin-bottom: 8px; }
.coupons { display: flex; flex-wrap: wrap; gap: 8px; }
.coupon {
  border: 1px solid #eee; padding: 8px 12px; border-radius: 4px; cursor: pointer;
  display: flex; gap: 8px; align-items: center;
  &.active { border-color: var(--color-primary); background: rgba(0,185,107,0.05); }
}
.c-name { font-size: 12px; color: var(--color-text-secondary); }
.amount-card .row { display: flex; justify-content: space-between; padding: 4px 0; font-size: 14px; }
.amount-card .row.total { border-top: 1px solid #f0f0f0; margin-top: 8px; padding-top: 12px; font-size: 16px; }
.submit-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: #fff; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center;
  border-top: 1px solid #eee; z-index: 10;
}
.pay-amt { font-size: 14px; }
</style>
