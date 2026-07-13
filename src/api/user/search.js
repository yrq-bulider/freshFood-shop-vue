import request from '../request'

// 搜索商品（接口文档 §2.4），keyword/categoryId/minPrice/maxPrice/sort/pageNum/pageSize
export const searchProducts = (params) => request.get('/search/products', { params })