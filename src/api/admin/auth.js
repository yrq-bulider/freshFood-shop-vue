import request from '../request'

// 管理员登录（统一用 /auth/login，后端按 role 区分）
export const login = (data) =>
  request.post('/auth/login', data)

export const logout = () =>
  request.post('/auth/logout')

export const getProfile = () =>
  request.get('/admin/profile')
