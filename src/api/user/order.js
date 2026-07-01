import request from '../request'

export const previewOrder = (data) =>
  request.post('/orders/preview', data)

export const createOrder = (data) =>
  request.post('/orders', data)

export const payOrder = (id, data) =>
  request.post(`/orders/${id}/pay`, data)

export const cancelOrder = (id, reason) =>
  request.post(`/orders/${id}/cancel`, { reason })

export const listOrders = (params) =>
  request.get('/orders', { params })

export const getOrder = (id) =>
  request.get(`/orders/${id}`)

export const getOrderLogistics = (id) =>
  request.get(`/orders/${id}/logistics`)

export const confirmOrder = (id) =>
  request.post(`/orders/${id}/confirm`)

export const rebuyOrder = (id) =>
  request.post(`/orders/${id}/rebuy`)
