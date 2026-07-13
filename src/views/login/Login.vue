<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()
const router = useRouter()

const form = reactive({ username: '', password: '' })
const loading = ref(false)
const formRef = ref(null)

const rules = {
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
}

const onSubmit = async () => {
  if (!formRef.value) return
  try {
    const valid = await formRef.value.validate()
    if (!valid) return
    loading.value = true
    await auth.login(form.username, form.password)
    const homePath = auth.homePath
    const roleLabel = { '/user': '用户端', '/merchant': '商家端' }[homePath] || '用户端'
    ElMessage.success(`欢迎回来，进入${roleLabel}`)
    if (!homePath) throw new Error('homePath 为空，路由未配置')
    await router.push(homePath)
  } catch (e) {
    console.warn('[login] failed', e)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <h1 class="brand">鲜锋商城</h1>
      <p class="brand-sub">线上生鲜购物平台</p>

      <el-form ref="formRef" :model="form" :rules="rules" @submit.prevent="onSubmit" class="login-form">
        <el-form-item prop="username">
          <el-input
            v-model="form.username"
            placeholder="账号"
            size="large"
            :prefix-icon="'User'"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="密码"
            size="large"
            show-password
            :prefix-icon="'Lock'"
            @keyup.enter="onSubmit"
          />
        </el-form-item>
        <el-button
          type="primary"
          size="large"
          :loading="loading"
          class="login-btn"
          @click="onSubmit"
        >
          登录
        </el-button>
      </el-form>

      <p class="hint">
        测试账号见 README.md ·
        <router-link to="/register" class="link">注册新账号</router-link>
      </p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f5f5f5;
  padding: 20px;
}
.login-card {
  width: 100%;
  max-width: 380px;
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 6px;
  padding: 36px 32px 28px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}
.brand {
  margin: 0 0 4px;
  font-size: 22px;
  font-weight: 600;
  color: #1f1f1f;
  text-align: center;
  letter-spacing: 1px;
}
.brand-sub {
  margin: 0 0 28px;
  font-size: 13px;
  color: #8c8c8c;
  text-align: center;
}
.login-form {
  :deep(.el-input__wrapper) {
    padding: 4px 12px;
    border-radius: 4px;
  }
}
.login-btn {
  width: 100%;
  height: 40px;
  font-size: 14px;
  border-radius: 4px;
  margin-top: 4px;
}
.hint {
  text-align: center;
  font-size: 12px;
  color: #8c8c8c;
  margin: 16px 0 0;
}
.link {
  color: var(--color-primary);
  text-decoration: none;
}
</style>