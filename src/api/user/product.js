import request from '../request'

// 商品详情（接口文档 §2.3，响应体含 reviews 数组，最近 10 条评价）
export const getProductDetail = (id) => request.get(`/products/${id}`)