import request from '../request'

// 平台商品审核
export const listPendingProducts = (params) =>
  request.get('/admin/products/pending', { params })

export const listAllProducts = (params) =>
  request.get('/admin/products', { params })

export const approveProduct = (id) =>
  request.post(`/admin/products/${id}/approve`)

export const rejectProduct = (id, reason) =>
  request.post(`/admin/products/${id}/reject`, { reason })

export const forceOfflineProduct = (id, reason) =>
  request.put(`/admin/products/${id}/force-offline`, { reason })
