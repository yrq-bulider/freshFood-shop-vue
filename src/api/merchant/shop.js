import request from '../request'

export const getShop = () =>
  request.get('/merchant/shop')

export const updateShop = (data) =>
  request.put('/merchant/shop', data)

export const getOverview = () =>
  request.get('/merchant/stats/overview')

export const getSalesTrend = (params) =>
  request.get('/merchant/stats/sales-trend', { params })