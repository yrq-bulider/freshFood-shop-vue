import request from '../request'

// 提交订单（接口文档 §4.7）：请求体含购物车项标识与收货快照三字段
export const createOrder = (data) =>
  request.post('/orders', data)

// 模拟支付（请求体含支付方式，状态由待付款变为待发货）
export const payOrder = (id, data) =>
  request.post(`/orders/${id}/pay`, data)

// 确认收货（状态由待收货变为已完成）
export const confirmOrder = (id) =>
  request.post(`/orders/${id}/confirm`)

// 我的订单分页（按状态筛选）
export const listOrders = (params) =>
  request.get('/orders', { params })

// 订单详情
export const getOrder = (id) =>
  request.get(`/orders/${id}`)