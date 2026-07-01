import request from '../request'

export const getHotWords = () => request.get('/v1/search/hot-words')
export const searchProducts = (params) => request.get('/v1/search/products', { params })
export const getSearchHistory = () => request.get('/v1/search/history')
export const deleteAllHistory = () => request.delete('/v1/search/history')
export const deleteHistory = (id) => request.delete(`/v1/search/history/${id}`)
