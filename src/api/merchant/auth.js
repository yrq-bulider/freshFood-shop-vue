import request from '../request'

// 商家登录（接口文档 §3.1）
export const login = (data) =>
  request.post('/merchant/auth/login', data)