import request from '../request'

// 平台订单管控
export const listOrders = (params) =>
  request.get('/admin/orders', { params })

export const getOrder = (id) =>
  request.get(`/admin/orders/${id}`)

export const refundOrder = (id, data) =>
  request.post(`/admin/orders/${id}/refund`, data ?? {})
