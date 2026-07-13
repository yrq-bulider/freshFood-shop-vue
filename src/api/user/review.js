import request from '../request'

// 发表评价（接口文档 §4.8 ⑯）：orderId + orderItemId + rating + 可选多维评分/images + content
export const createReview = (data) =>
  request.post('/reviews', data)