import request from '../request'

export const listReviewableItems = (orderId) =>
  request.get(`/orders/${orderId}/reviewable-items`)

export const createReview = (data) =>
  request.post('/reviews', data)

export const appendReview = (id, data) =>
  request.post(`/reviews/${id}/append`, data)

export const getReview = (id) =>
  request.get(`/reviews/${id}`)
