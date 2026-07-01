import request from '../request'

export const getCart = () => request.get('/v1/cart')
export const addToCart = (skuId, quantity) =>
  request.post('/v1/cart', { skuId, quantity })
export const updateCartItem = (id, quantity) =>
  request.put(`/v1/cart/${id}`, { quantity })
export const deleteCartItem = (id) => request.delete(`/v1/cart/${id}`)
export const batchDeleteCart = (ids) => request.delete('/v1/cart', { data: { ids } })
export const toggleCartSelect = (id, selected) =>
  request.put('/v1/cart/select', { id, selected })
export const toggleSelectAll = (selected) =>
  request.put('/v1/cart/select-all', { selected })
