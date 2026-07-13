import request from './request'

// 统一登录入口（后端按 user → merchant 顺序匹配账号）
export const login = (data) => request.post('/auth/login', data)

// 用户注册（接口文档 §2.1）
export const register = (data) => request.post('/auth/register', data)