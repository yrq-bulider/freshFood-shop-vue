const merchantRoutes = [
  { path: '', redirect: 'dashboard' },
  { path: 'dashboard', component: () => import('@/views/merchant/dashboard/Dashboard.vue'), meta: { title: '工作台' } },
  { path: 'orders', component: () => import('@/views/merchant/orders/OrderList.vue'), meta: { title: '订单处理' } },
  { path: 'orders/:id', component: () => import('@/views/merchant/orders/OrderDetail.vue'), meta: { title: '订单详情' } },
]

export default merchantRoutes