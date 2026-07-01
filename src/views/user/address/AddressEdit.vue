<script setup>
import { onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { listAddresses, createAddress, updateAddress } from '@/api/user/address'

const route = useRoute()
const router = useRouter()
const editId = route.query.id ? Number(route.query.id) : null

const form = reactive({
  receiverName: '', phone: '', province: '', city: '', district: '', detail: '', isDefault: false,
})
const loading = ref(false)
const submitting = ref(false)
const formRef = ref(null)

const rules = {
  receiverName: [{ required: true, message: '请输入收件人', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确', trigger: 'blur' },
  ],
  province: [{ required: true, message: '请输入省份', trigger: 'blur' }],
  city: [{ required: true, message: '请输入城市', trigger: 'blur' }],
  district: [{ required: true, message: '请输入区/县', trigger: 'blur' }],
  detail: [{ required: true, message: '请输入详细地址', trigger: 'blur' }],
}

onMounted(async () => {
  if (!editId) return
  loading.value = true
  try {
    const data = (await listAddresses()) ?? []
    const list = Array.isArray(data) ? data : (data.list ?? [])
    const a = list.find(x => x.id === editId)
    if (a) Object.assign(form, a)
  } finally { loading.value = false }
})

const onSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    submitting.value = true
    try {
      if (editId) {
        await updateAddress(editId, form)
        ElMessage.success('已修改')
      } else {
        await createAddress(form)
        ElMessage.success('已新增')
      }
      router.replace('/user/address')
    } catch { /* 拦截器已处理 */ }
    finally { submitting.value = false }
  })
}
</script>

<template>
  <div v-loading="loading" class="address-edit">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="80px" @submit.prevent="onSubmit">
      <el-form-item label="收件人" prop="receiverName"><el-input v-model="form.receiverName" placeholder="姓名" /></el-form-item>
      <el-form-item label="手机号" prop="phone"><el-input v-model="form.phone" placeholder="11 位手机号" maxlength="11" /></el-form-item>
      <el-form-item label="省份" prop="province"><el-input v-model="form.province" /></el-form-item>
      <el-form-item label="城市" prop="city"><el-input v-model="form.city" /></el-form-item>
      <el-form-item label="区/县" prop="district"><el-input v-model="form.district" /></el-form-item>
      <el-form-item label="详细地址" prop="detail"><el-input v-model="form.detail" type="textarea" :rows="2" /></el-form-item>
      <el-form-item label="设为默认"><el-switch v-model="form.isDefault" /></el-form-item>
      <el-button type="primary" size="large" :loading="submitting" style="width: 100%; margin-top: 16px" @click="onSubmit">保存</el-button>
    </el-form>
  </div>
</template>

<style lang="scss" scoped>
.address-edit { padding: 16px; }
</style>
