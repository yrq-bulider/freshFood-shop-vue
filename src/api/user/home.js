import request from '../request'

export const getBanners = () => request.get('/v1/home/banners')
export const getCategories = () => request.get('/v1/home/categories')
export const getRecommendations = () => request.get('/v1/home/recommendations')
