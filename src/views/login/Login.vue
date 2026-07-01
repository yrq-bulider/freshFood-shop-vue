<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

const form = reactive({ account: '', password: '' })
const loading = ref(false)
const formRef = ref(null)

const rules = {
  account: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

const onSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    loading.value = true
    try {
      const role = await auth.login(form.account, form.password)
      ElMessage.success(`欢迎回来，${role === 'user' ? '用户' : role === 'merchant' ? '商家' : '管理员'}`)
      router.push(`/${role}`)
    } catch { /* 拦截器已弹错 */ }
    finally { loading.value = false }
  })
}
</script>

<template>
  <div class="login-page">
    <div class="card">
      <h1 class="title">鲜锋商城</h1>
      <p class="subtitle">登录后按身份进入对应端</p>
      <el-form ref="formRef" :model="form" :rules="rules" @submit.prevent="onSubmit">
        <el-form-item prop="account">
          <el-input v-model="form.account" placeholder="账号" prefix-icon="User" size="large" />
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="form.password" type="password" placeholder="密码" prefix-icon="Lock" size="large" show-password @keyup.enter="onSubmit" />
        </el-form-item>
        <el-button type="primary" size="large" :loading="loading" style="width: 100%" @click="onSubmit">登录</el-button>
      </el-form>
      <p class="hint">测试账号见 README.md</p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh; display: flex; align-items: center; justify-content: center;
  background: linear-gradient(135deg, var(--color-primary), #00a05d);
}
.card {
  background: #fff; border-radius: 12px; padding: 40px 32px; width: 90%;
  max-width: 380px; box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
}
.title { font-size: 28px; text-align: center; margin: 0 0 4px; color: var(--color-primary); }
.subtitle { text-align: center; color: var(--color-text-secondary); font-size: 13px; margin: 0 0 24px; }
.hint { text-align: center; color: var(--color-text-secondary); font-size: 12px; margin-top: 16px; }
</style>
