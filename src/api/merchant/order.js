import request from '../request'

export const listOrders = (params) =>
  request.get('/merchant/orders', { params })

export const getOrder = (id) =>
  request.get(`/merchant/orders/${id}`)

export const confirmOrder = (id) =>
  request.post(`/merchant/orders/${id}/confirm`)

export const rejectOrder = (id, reason) =>
  request.post(`/merchant/orders/${id}/reject`, { reason })

export const shipOrder = (id, data) =>
  request.post(`/merchant/orders/${id}/ship`, data)