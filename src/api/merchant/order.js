import request from '../request'

// 接口文档 §3.5：商家订单只保留分页/详情/发货
export const listOrders = (params) =>
  request.get('/merchant/orders', { params })

export const getOrder = (id) =>
  request.get(`/merchant/orders/${id}`)

export const shipOrder = (id, data) =>
  request.post(`/merchant/orders/${id}/ship`, data)