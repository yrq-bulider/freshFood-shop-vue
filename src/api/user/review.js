import request from '../request'

// 发表评价（接口文档 §2.7）：orderId + productId + rating + content
export const createReview = (data) =>
  request.post('/reviews', data)