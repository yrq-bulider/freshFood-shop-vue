import dayjs from 'dayjs'

/** 金额字符串格式化（"99.90" / 99.9 → "99.90"） */
export const yuan = (val) => {
  const num = typeof val === 'string' ? parseFloat(val) : val
  return isNaN(num) ? '0.00' : num.toFixed(2)
}

/** 金额转分（整数，避免精度问题） */
export const fen = (val) => Math.round(parseFloat(val) * 100)

/** 格式化日期（默认 YYYY-MM-DD HH:mm:ss） */
export const formatDate = (val, fmt = 'YYYY-MM-DD HH:mm:ss') =>
  dayjs(val).format(fmt)

/** 订单状态文案（与接口文档 §2.8 status 对齐） */
export const ORDER_STATUS = {
  1: '待付款',
  2: '待发货',
  3: '待收货',
  4: '待评价',
  5: '已完成',
  6: '售后中',
  7: '已取消',
}

export const orderStatusText = (status) => ORDER_STATUS[status] ?? '未知'
