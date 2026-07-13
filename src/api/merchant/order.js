import request from '../request'

// 接口文档 §4.9：商家订单分页查询
export const listOrders = (params) =>
  request.get('/merchant/orders', { params })

// 接口文档 §4.9：商家订单详情
export const getOrder = (id) =>
  request.get(`/merchant/orders/${id}`)

// 接口文档 §4.9：商家发货（请求体含物流公司与物流单号）
export const shipOrder = (id, data) =>
  request.post(`/merchant/orders/${id}/ship`, data)