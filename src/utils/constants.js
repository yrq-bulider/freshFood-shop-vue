/** 支付方式（接口文档 §2.8 payMethod） */
export const PAY_METHODS = [
  { value: 'MOCK', label: '模拟支付' },
  { value: 'ALIPAY', label: '支付宝' },
  { value: 'WECHAT', label: '微信支付' },
]

/** 订单状态（接口文档 §五 订单状态 status） */
export const ORDER_STATUS = {
  PENDING_PAY: 1,
  PENDING_SHIP: 2,
  PENDING_RECEIVE: 3,
  COMPLETED: 4,
  CANCELLED: 5,
  REFUNDING: 6,
  REFUNDED: 7,
}

/** 订单状态 tab 筛选（与接口文档对齐） */
export const ORDER_STATUS_TABS = [
  { value: 0, label: '全部' },
  { value: ORDER_STATUS.PENDING_PAY, label: '待付款' },
  { value: ORDER_STATUS.PENDING_SHIP, label: '待发货' },
  { value: ORDER_STATUS.PENDING_RECEIVE, label: '待收货' },
  { value: ORDER_STATUS.COMPLETED, label: '已完成' },
  { value: ORDER_STATUS.CANCELLED, label: '已取消' },
  { value: ORDER_STATUS.REFUNDING, label: '退款中' },
]

/** 订单状态展示 */
export const ORDER_STATUS_LABEL = {
  [ORDER_STATUS.PENDING_PAY]: '待付款',
  [ORDER_STATUS.PENDING_SHIP]: '待发货',
  [ORDER_STATUS.PENDING_RECEIVE]: '待收货',
  [ORDER_STATUS.COMPLETED]: '已完成',
  [ORDER_STATUS.CANCELLED]: '已取消',
  [ORDER_STATUS.REFUNDING]: '退款中',
  [ORDER_STATUS.REFUNDED]: '已退款',
}

/** 订单状态对应 Element Plus tag type */
export const ORDER_STATUS_TAG = {
  [ORDER_STATUS.PENDING_PAY]: 'warning',
  [ORDER_STATUS.PENDING_SHIP]: 'primary',
  [ORDER_STATUS.PENDING_RECEIVE]: 'success',
  [ORDER_STATUS.COMPLETED]: 'info',
  [ORDER_STATUS.CANCELLED]: 'info',
  [ORDER_STATUS.REFUNDING]: 'danger',
  [ORDER_STATUS.REFUNDED]: 'info',
}

/** 审核状态（接口文档 §五 审核状态 auditStatus） */
export const AUDIT_STATUS = {
  PENDING: 0,
  APPROVED: 1,
  REJECTED: 2,
}

/** 启用/上下架 状态 */
export const ENABLE_STATUS = {
  DISABLED: 0,
  ENABLED: 1,
}