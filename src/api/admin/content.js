import request from '../request'

// 评价管控
export const listReviews = (params) =>
  request.get('/admin/content/reviews', { params })

export const deleteReview = (id) =>
  request.delete(`/admin/content/reviews/${id}`)

// Banner 管控
export const listBanners = () =>
  request.get('/admin/content/banners')

export const createBanner = (data) =>
  request.post('/admin/content/banners', data)

export const updateBanner = (id, data) =>
  request.put(`/admin/content/banners/${id}`, data)

export const deleteBanner = (id) =>
  request.delete(`/admin/content/banners/${id}`)

// 活动（促销）管控
export const listPromotions = () =>
  request.get('/admin/content/promotions')

export const createPromotion = (data) =>
  request.post('/admin/content/promotions', data)

export const updatePromotion = (id, data) =>
  request.put(`/admin/content/promotions/${id}`, data)

export const deletePromotion = (id) =>
  request.delete(`/admin/content/promotions/${id}`)

// 管理员账号
export const listAdminUsers = () =>
  request.get('/admin/content/admin-users')

export const createAdminUser = (data) =>
  request.post('/admin/content/admin-users', data)
