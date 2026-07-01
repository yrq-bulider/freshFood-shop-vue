/** 支付方式（与接口文档 §2.7 payMethod 对齐） */
export const PAY_METHODS = [
  { value: 'MOCK', label: '模拟支付' },
  { value: 'ALIPAY', label: '支付宝' },
  { value: 'WECHAT', label: '微信支付' },
]

/** 订单状态 tab 筛选（与接口文档 §2.8 status 对齐） */
export const ORDER_STATUS_TABS = [
  { value: 0, label: '全部' },
  { value: 1, label: '待付款' },
  { value: 2, label: '待发货' },
  { value: 3, label: '待收货' },
  { value: 4, label: '待评价' },
  { value: 5, label: '已完成' },
  { value: 6, label: '售后中' },
]
