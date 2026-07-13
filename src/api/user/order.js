import request from '../request'

// 提交订单（接口文档 §2.6），body 含 cartItemIds + 收货快照
export const createOrder = (data) =>
  request.post('/orders', data)

// 模拟支付（body { payMethod: "MOCK" }，状态 2→3）
export const payOrder = (id, data) =>
  request.post(`/orders/${id}/pay`, data)

// 确认收货（状态 3→4→5）
export const confirmOrder = (id) =>
  request.post(`/orders/${id}/confirm`)

// 我的订单分页（query status）
export const listOrders = (params) =>
  request.get('/orders', { params })

// 订单详情
export const getOrder = (id) =>
  request.get(`/orders/${id}`)