import request from '../request'

// 平台售后管控
export const listRefunds = (params) =>
  request.get('/admin/refunds', { params })

export const platformIntervene = (id, data) =>
  request.post(`/admin/refunds/${id}/intervene`, data ?? {})
