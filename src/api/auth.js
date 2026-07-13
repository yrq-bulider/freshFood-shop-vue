import request from './request'

// 统一登录入口（接口文档 §4.1），后端按 user → merchant 顺序匹配
export const login = (data) => request.post('/auth/login', data)

// 用户注册（接口文档 §4.2 ②）
export const register = (data) => request.post('/auth/register', data)

// 退出登录（接口文档 §4.2 ③，需 USER token）
export const logout = () => request.post('/auth/logout')