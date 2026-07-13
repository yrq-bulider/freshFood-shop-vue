<script setup>
import { computed, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()
const submitting = ref(false)
const formRef = ref(null)

// 角色：1=商家 / 2=买家；后端 RegisterDTO 接受数字
const activeRole = ref(2)

// 买家表单
const buyer = reactive({
  username: '',
  password: '',
  confirmPassword: '',
  phone: '',
  nickname: '',
})

// 商家表单
const merchant = reactive({
  username: '',
  password: '',
  confirmPassword: '',
  shopName: '',
  contactName: '',
  contactPhone: '',
  logo: '',
})

const isMerchant = computed(() => activeRole.value === 1)
const form = computed(() => (isMerchant.value ? merchant : buyer))

const phoneRule = {
  pattern: /^1[3-9]\d{9}$/,
  message: '手机号格式不正确',
  trigger: 'blur',
}

const passwordRule = (getConfirm) => ({
  validator: (rule, value, cb) => {
    if (!value) return cb(new Error('请再次输入密码'))
    if (value !== getConfirm()) return cb(new Error('两次输入密码不一致'))
    cb()
  },
  trigger: 'blur',
})

const rules = computed(() => {
  const f = form.value
  const base = {
    username: [
      { required: true, message: '请输入账号', trigger: 'blur' },
      { min: 3, max: 20, message: '账号长度 3-20 位', trigger: 'blur' },
    ],
    password: [
      { required: true, message: '请输入密码', trigger: 'blur' },
      { min: 6, max: 20, message: '密码长度 6-20 位', trigger: 'blur' },
    ],
    confirmPassword: [passwordRule(() => f.password)],
  }
  if (isMerchant.value) {
    return {
      ...base,
      shopName: [
        { required: true, message: '请输入店铺名称', trigger: 'blur' },
        { max: 100, message: '店铺名不超过 100 字', trigger: 'blur' },
      ],
      contactName: [{ max: 50, message: '联系人姓名不超过 50 字', trigger: 'blur' }],
      contactPhone: [phoneRule],
      logo: [{ type: 'url', message: '请输入合法的 URL', trigger: 'blur' }],
    }
  }
  return {
    ...base,
    phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }, phoneRule],
    nickname: [{ max: 20, message: '昵称不超过 20 字', trigger: 'blur' }],
  }
})

const onSubmit = async () => {
  if (!formRef.value) return
  await formRef.value.validate(async (valid) => {
    if (!valid) return
    submitting.value = true
    try {
      const payload = isMerchant.value
        ? {
            username: merchant.username,
            password: merchant.password,
            role: 1,
            shopName: merchant.shopName,
            contactName: merchant.contactName || undefined,
            contactPhone: merchant.contactPhone || undefined,
            logo: merchant.logo || undefined,
          }
        : {
            username: buyer.username,
            password: buyer.password,
            phone: buyer.phone,
            nickname: buyer.nickname || undefined,
            role: 2,
          }
      const role = await auth.register(payload)
      const homePath = role === 'MERCHANT' ? '/merchant' : '/user'
      const label = isMerchant.value ? '商家' : '买家'
      ElMessage.success(`注册成功，已自动登录进入${label}端`)
      await router.push(homePath)
    } catch (e) {
      // 拦截器已弹错
    } finally {
      submitting.value = false
    }
  })
}
</script>

<template>
  <div class="register-page">
    <div class="register-card">
      <h1 class="brand">鲜锋商城</h1>
      <p class="brand-sub">注册新账号</p>

      <el-tabs v-model="activeRole" class="role-tabs">
        <el-tab-pane :name="2" label="买家注册" />
        <el-tab-pane :name="1" label="商家入驻" />
      </el-tabs>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="84px"
        class="register-form"
        :key="activeRole"
        @submit.prevent="onSubmit"
      >
        <el-form-item label="账号" prop="username">
          <el-input v-model="form.username" placeholder="3-20 位" maxlength="20" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password" show-password placeholder="6-20 位" maxlength="20" />
        </el-form-item>
        <el-form-item label="确认密码" prop="confirmPassword">
          <el-input v-model="form.confirmPassword" type="password" show-password placeholder="再输入一次" maxlength="20" />
        </el-form-item>

        <template v-if="isMerchant">
          <el-form-item label="店铺名称" prop="shopName">
            <el-input v-model="form.shopName" placeholder="必填，如：鲜果园旗舰店" maxlength="100" />
          </el-form-item>
          <el-form-item label="联系人" prop="contactName">
            <el-input v-model="form.contactName" placeholder="选填" maxlength="50" />
          </el-form-item>
          <el-form-item label="联系电话" prop="contactPhone">
            <el-input v-model="form.contactPhone" placeholder="选填，11 位手机号" maxlength="11" />
          </el-form-item>
          <el-form-item label="店铺 Logo" prop="logo">
            <el-input v-model="form.logo" placeholder="选填，图片 URL" />
          </el-form-item>
        </template>

        <template v-else>
          <el-form-item label="手机号" prop="phone">
            <el-input v-model="form.phone" placeholder="11 位手机号" maxlength="11" />
          </el-form-item>
          <el-form-item label="昵称" prop="nickname">
            <el-input v-model="form.nickname" placeholder="选填" maxlength="20" />
          </el-form-item>
        </template>

        <el-button type="primary" size="large" :loading="submitting" class="submit-btn" @click="onSubmit">
          {{ isMerchant ? '提交入驻' : '注册' }}
        </el-button>
      </el-form>

      <p class="footer">
        已有账号？<router-link to="/login">返回登录</router-link>
      </p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.register-page {
  min-height: 100vh;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  background: #f5f5f5;
  padding: 40px 20px;
}
.register-card {
  width: 100%;
  max-width: 460px;
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 6px;
  padding: 28px 32px 24px;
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
  margin: 0 0 16px;
  font-size: 13px;
  color: #8c8c8c;
  text-align: center;
}
.role-tabs {
  margin-bottom: 12px;
  :deep(.el-tabs__nav-wrap::after) { background: transparent; }
  :deep(.el-tabs__item) { font-size: 14px; }
}
.register-form {
  padding-top: 8px;
  :deep(.el-input__wrapper) {
    padding: 4px 12px;
    border-radius: 4px;
  }
}
.submit-btn {
  width: 100%;
  height: 40px;
  font-size: 14px;
  border-radius: 4px;
  margin-top: 8px;
}
.footer {
  text-align: center;
  font-size: 13px;
  color: #8c8c8c;
  margin: 20px 0 0;
  :deep(a) {
    color: var(--color-primary);
    text-decoration: none;
  }
}
</style>