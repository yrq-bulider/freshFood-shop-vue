import request from '../request'

export const listGoods = (params) =>
  request.get('/merchant/products', { params })

export const getGoods = (id) =>
  request.get(`/merchant/products/${id}`)

export const createGoods = (data) =>
  request.post('/merchant/products', data)

export const updateGoods = (id, data) =>
  request.put(`/merchant/products/${id}`, data)

export const updateGoodsStatus = (id, status) =>
  request.put(`/merchant/products/${id}/status`, { status })

export const updateGoodsStock = (id, stock) =>
  request.put(`/merchant/products/${id}/stock`, { stock })

export const deleteGoods = (id) =>
  request.delete(`/merchant/products/${id}`)