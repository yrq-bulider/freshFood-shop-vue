import request from '../request'

// 平台数据统计
export const getOrdersTrend = (params) =>
  request.get('/admin/stats/orders/trend', { params })

export const getUsersGrowth = (params) =>
  request.get('/admin/stats/users/growth', { params })

export const getTopProducts = (params) =>
  request.get('/admin/stats/products/top', { params })

export const getCategoryDist = (params) =>
  request.get('/admin/stats/categories/distribution', { params })

export const getMerchantsGmv = (params) =>
  request.get('/admin/stats/merchants/gmv', { params })

export const getUsersActive = (params) =>
  request.get('/admin/stats/users/active', { params })
