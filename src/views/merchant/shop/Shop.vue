<script setup>
import { onMounted, reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { getShop, updateShop } from '@/api/merchant/shop'
import LoadingMask from '@/components/LoadingMask.vue'

const loading = ref(false)
const saving = ref(false)

const form = reactive({
  name: '',
  logo: '',
  description: '',
  deliveryFee: 0,
  minOrderAmount: 0,
  deliveryScope: '',
  serviceHours: '',
  phone: '',
  address: '',
})

const load = async () => {
  loading.value = true
  try {
    const data = (await getShop()) ?? {}
    Object.assign(form, {
      name: data.name ?? '',
      logo: data.logo ?? '',
      description: data.description ?? '',
      deliveryFee: Number(data.deliveryFee ?? 0),
      minOrderAmount: Number(data.minOrderAmount ?? 0),
      deliveryScope: data.deliveryScope ?? '',
      serviceHours: data.serviceHours ?? '',
      phone: data.phone ?? '',
      address: data.address ?? '',
    })
  } catch { /* 拦截器已处理 */ }
  finally { loading.value = false }
}

const onSave = async () => {
  if (!form.name) { ElMessage.warning('请填写店铺名称'); return }
  saving.value = true
  try {
    await updateShop({ ...form })
    ElMessage.success('已保存')
  } catch { /* 拦截器已处理 */ }
  finally { saving.value = false }
}

onMounted(load)
</script>

<template>
  <LoadingMask :show="loading" text="加载店铺信息...">
    <div class="shop-edit">
      <el-card class="form-card">
        <template #header><span>店铺信息</span></template>
        <el-form :model="form" label-width="120px">
          <el-form-item label="店铺名称" required>
            <el-input v-model="form.name" placeholder="请输入店铺名称" />
          </el-form-item>
          <el-form-item label="Logo URL">
            <el-input v-model="form.logo" placeholder="https://..." />
          </el-form-item>
          <el-form-item label="店铺描述">
            <el-input v-model="form.description" type="textarea" :rows="3" placeholder="店铺简介" />
          </el-form-item>
          <el-form-item label="联系电话">
            <el-input v-model="form.phone" placeholder="客服电话" />
          </el-form-item>
          <el-form-item label="店铺地址">
            <el-input v-model="form.address" placeholder="实体店地址" />
          </el-form-item>
          <el-form-item label="营业时间">
            <el-input v-model="form.serviceHours" placeholder="例：08:00 - 22:00" />
          </el-form-item>
        </el-form>
      </el-card>

      <el-card class="form-card">
        <template #header><span>配送规则</span></template>
        <el-form :model="form" label-width="120px">
          <el-form-item label="配送费">
            <el-input-number v-model="form.deliveryFee" :min="0" :precision="2" :step="0.5" />
            <span class="unit">元</span>
          </el-form-item>
          <el-form-item label="起送金额">
            <el-input-number v-model="form.minOrderAmount" :min="0" :precision="2" :step="1" />
            <span class="unit">元</span>
          </el-form-item>
          <el-form-item label="配送范围">
            <el-input v-model="form.deliveryScope" type="textarea" :rows="2" placeholder="例：3 公里内免费配送" />
          </el-form-item>
        </el-form>
      </el-card>

      <div class="actions">
        <el-button type="primary" :loading="saving" @click="onSave">保存</el-button>
      </div>
    </div>
  </LoadingMask>
</template>

<style lang="scss" scoped>
.shop-edit { display: flex; flex-direction: column; gap: 16px; }
.form-card { margin-bottom: 0; }
.unit { margin-left: 8px; color: var(--color-text-secondary); font-size: 13px; }
.actions { display: flex; gap: 12px; justify-content: flex-end; padding-bottom: 24px; }
</style>