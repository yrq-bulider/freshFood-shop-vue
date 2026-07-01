import request from '../request'

// 平台用户管理
export const listUsers = (params) =>
  request.get('/admin/users', { params })

export const getUser = (id) =>
  request.get(`/admin/users/${id}`)

export const enableUser = (id) =>
  request.put(`/admin/users/${id}/enable`)

export const disableUser = (id) =>
  request.put(`/admin/users/${id}/disable`)

export const resetUserPassword = (id, newPassword) =>
  request.put(`/admin/users/${id}/reset-password`, { newPassword })
