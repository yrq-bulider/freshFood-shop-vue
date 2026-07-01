import request from '../request'

export const listReviews = (params) =>
  request.get('/merchant/reviews', { params })

export const replyReview = (id, reply) =>
  request.post(`/merchant/reviews/${id}/reply`, { reply })