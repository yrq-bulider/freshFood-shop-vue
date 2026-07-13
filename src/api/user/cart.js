import request from '../request'

export const getCart = () => request.get('/cart')
export const addToCart = (skuId, quantity) =>
  request.post('/cart', { skuId, quantity })
export const updateCartItem = (id, quantity) =>
  request.put(`/cart/${id}`, { quantity })
export const deleteCartItem = (id) => request.delete(`/cart/${id}`)