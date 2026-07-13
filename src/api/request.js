import axios from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'
import { getToken, setToken, removeToken } from '@/utils/auth'

const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '/api/v1',
  timeout: 15000,
})

request.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers['satoken'] = token
  }
  return config
})

request.interceptors.response.use(
  (response) => {
    const body = response.data ?? {}
    const code = body.code
    const msg = body.msg ?? body.message
    const data = body.data
    if (code === 0) return data
    if (code === 401) {
      removeToken()
      ElMessage.error('登录已过期，请重新登录')
      router.push('/login')
      return Promise.reject(new Error(msg ?? '未登录'))
    }
    if (code === 403) {
      ElMessage.error('没有权限')
      return Promise.reject(new Error(msg ?? '无权限'))
    }
    ElMessage.error(msg ?? '请求失败')
    return Promise.reject(new Error(msg ?? '请求失败'))
  },
  (error) => {
    const status = error.response?.status
    if (status === 401) {
      removeToken()
      ElMessage.error('登录已过期，请重新登录')
      router.push('/login')
    } else {
      ElMessage.error(error.message ?? '网络异常')
    }
    return Promise.reject(error)
  },
)

export default request
export { setToken }