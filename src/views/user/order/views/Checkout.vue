<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useCartStore } from '@/views/user/cart/store'
import { createOrder } from '@/api/user/order'
import PriceText from '@/components/PriceText.vue'
import EmptyState from '@/components/EmptyState.vue'
import LoadingMask from '@/components/LoadingMask.vue'

const route = useRoute()
const router = useRouter()
const cart = useCartStore()

const cartIds = computed(() => {
  const raw = route.query.cartIds ?? ''
  return String(raw).split(',').map((s) => Number(s)).filter(Boolean)
})

const items = computed(() => cart.list.filter((i) => cartIds.value.includes(i.id) && i.valid))

const form = reactive({
  receiverName: '',
  receiverPhone: '',
  receiverAddress: '',
})

const loading = ref(true)
const submitting = ref(false)

const phoneRule = {
  pattern: /^1[3-9]\d{9}$/,
  message: '手机号格式不正确',
  trigger: 'blur',
}

const rules = {
  receiverName: [{ required: true, message: '请输入收货人姓名', trigger: 'blur' }],
  receiverPhone: [{ required: true, message: '请输入收货人手机号', trigger: 'blur' }, phoneRule],
  receiverAddress: [{ required: true, message: '请输入收货地址', trigger: 'blur' }],
}

const formRef = ref(null)
const total = computed(() => items.value.reduce((s, i) => s + Number(i.price) * i.quantity, 0))

onMounted(async () => {
  if (cart.list.length === 0) await cart.fetchCart()
  loading.value = false
})

const onSubmit = async () => {
  if (!cartIds.value.length) return ElMessage.warning('购物车参数缺失')
  if (!items.value.length) return ElMessage.warning('所选购物车商品已失效')
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    submitting.value = true
    try {
      const res = await createOrder({
        cartIds: cartIds.value,
        receiverName: form.receiverName,
        receiverPhone: form.receiverPhone,
        receiverAddress: form.receiverAddress,
      })
      ElMessage.success('订单创建成功')
      // 清理本地选中态后跳转支付
      cartIds.value.forEach((id) => cart.toggleSelect(id, false))
      router.replace({ name: 'UserPayment', params: { orderId: res.id } })
    } catch { /* 拦截器已弹错 */ }
    finally { submitting.value = false }
  })
}
</script>

<template>
  <LoadingMask :show="loading" text="加载结算页...">
    <div v-if="items.length" class="checkout">
      <div class="addr-card">
        <div class="title">收货信息</div>
        <el-form ref="formRef" :model="form" :rules="rules" label-width="84px" class="addr-form">
          <el-form-item label="收货人" prop="receiverName">
            <el-input v-model="form.receiverName" placeholder="姓名" maxlength="20" />
          </el-form-item>
          <el-form-item label="手机号" prop="receiverPhone">
            <el-input v-model="form.receiverPhone" placeholder="11 位手机号" maxlength="11" />
          </el-form-item>
          <el-form-item label="收货地址" prop="receiverAddress">
            <el-input v-model="form.receiverAddress" placeholder="省市区 + 详细地址" maxlength="100" />
          </el-form-item>
        </el-form>
      </div>

      <div class="goods-card">
        <div class="title">商品清单</div>
        <div
          v-for="it in items"
          :key="it.id"
          class="goods-row"
        >
          <el-image :src="it.mainImage || it.image" fit="cover" class="img">
            <template #error><div class="img-fb">无图</div></template>
          </el-image>
          <div class="info">
            <div class="name">{{ it.productName }}</div>
            <div class="spec" v-if="it.spec">{{ it.spec }}</div>
          </div>
          <div class="right">
            <PriceText :value="it.price" />
            <span class="qty">×{{ it.quantity }}</span>
          </div>
        </div>
      </div>

      <div class="amount-card">
        <div class="row total"><span>合计</span><PriceText :value="total" size="lg" color="danger" /></div>
      </div>

      <div class="submit-bar">
        <div class="pay-amt">
          实付 <PriceText :value="total" size="lg" color="danger" />
        </div>
        <el-button type="primary" :loading="submitting" size="large" @click="onSubmit">提交订单</el-button>
      </div>
    </div>
    <EmptyState v-else text="订单商品已失效" />
  </LoadingMask>
</template>

<style lang="scss" scoped>
.checkout { padding: 8px 0 100px; }
.addr-card, .goods-card, .amount-card {
  background: #fff; padding: 14px; margin-bottom: 12px;
  border: 1px solid #f0f0f0;
}
.title { font-size: 14px; font-weight: 600; margin-bottom: 12px; }
.addr-form { padding-top: 4px; }
.goods-row { display: flex; gap: 12px; padding: 8px 0; align-items: center; }
.goods-row + .goods-row { border-top: 1px solid #f5f5f5; }
.img { width: 64px; height: 64px; border-radius: 4px; background: #f5f5f5; flex-shrink: 0; }
.img-fb { display: flex; align-items: center; justify-content: center; width: 100%; height: 100%; color: #ccc; font-size: 12px; }
.info { flex: 1; min-width: 0; }
.name { font-size: 14px; line-height: 1.4; overflow: hidden; text-overflow: ellipsis; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
.spec { font-size: 12px; color: var(--color-text-secondary); margin-top: 4px; }
.right { text-align: right; flex-shrink: 0; }
.qty { display: block; font-size: 12px; color: var(--color-text-secondary); margin-top: 4px; }
.amount-card .row { display: flex; justify-content: space-between; padding: 4px 0; font-size: 14px; }
.amount-card .row.total { font-size: 16px; font-weight: 500; }
.submit-bar {
  position: fixed; bottom: 0; left: 0; right: 0;
  background: #fff; padding: 12px 16px; display: flex; justify-content: space-between; align-items: center;
  border-top: 1px solid #e8e8e8; z-index: 100;
}
.pay-amt { font-size: 14px; color: var(--color-text-regular); display: flex; align-items: center; gap: 4px; }
</style>
