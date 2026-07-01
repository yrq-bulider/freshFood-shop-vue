import request from '../request'

// 平台商家管理（入驻审核、启停）
export const listMerchants = (params) =>
  request.get('/admin/merchants', { params })

export const getMerchant = (id) =>
  request.get(`/admin/merchants/${id}`)

export const approveMerchant = (id, data = {}) =>
  request.post(`/admin/merchants/${id}/approve`, data)

export const rejectMerchant = (id, reason) =>
  request.post(`/admin/merchants/${id}/reject`, { reason })

export const enableMerchant = (id) =>
  request.put(`/admin/merchants/${id}/enable`)
