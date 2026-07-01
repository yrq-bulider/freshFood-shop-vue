import request from '../request'

export const listRefunds = (params) =>
  request.get('/merchant/refunds', { params })

export const getRefund = (id) =>
  request.get(`/merchant/refunds/${id}`)

export const approveRefund = (id, data) =>
  request.post(`/merchant/refunds/${id}/approve`, data ?? {})

export const rejectRefund = (id, reason) =>
  request.post(`/merchant/refunds/${id}/reject`, { reason })