import request from '../request'

export const getProductDetail = (id) => request.get(`/v1/products/${id}`)
export const getProductReviews = (id, params) =>
  request.get(`/v1/products/${id}/reviews`, { params })
export const getProductRecommendations = (id) =>
  request.get(`/v1/products/${id}/recommendations`)
