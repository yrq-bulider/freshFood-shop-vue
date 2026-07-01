import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'
import { getToken, removeToken } from '@/utils/auth'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 15000,
})

request.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers['satoken'] = token
  return config
})

request.interceptors.response.use(
  (response) => {
    const { code, message, data } = response.data ?? {}
    if (code === 0) return data
    if (code === 401) {
      removeToken()
      ElMessage.error('登录已过期，请重新登录')
      router.push('/login')
      return Promise.reject(new Error(message ?? '未登录'))
    }
    if (code === 403) {
      ElMessage.error('没有权限')
      return Promise.reject(new Error(message ?? '无权限'))
    }
    ElMessage.error(message ?? '请求失败')
    return Promise.reject(new Error(message ?? '请求失败'))
  },
  (error) => {
    ElMessage.error(error.message ?? '网络异常')
    return Promise.reject(error)
  },
)

export default request
