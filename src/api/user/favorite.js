import request from '../request'

export const listFavorites = (params) => request.get('/favorites', { params })
export const deleteFavorite = (id) => request.delete(`/favorites/${id}`)
