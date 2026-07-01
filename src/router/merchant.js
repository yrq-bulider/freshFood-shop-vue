const merchantRoutes = [
  { path: '', redirect: 'dashboard' },
  { path: 'dashboard', component: () => import('@/views/merchant/dashboard/Dashboard.vue'), meta: { title: '工作台' } },
  { path: 'goods', component: () => import('@/views/merchant/goods/GoodsList.vue'), meta: { title: '商品管理' } },
  { path: 'goods/edit', component: () => import('@/views/merchant/goods/GoodsEdit.vue'), meta: { title: '编辑商品' } },
  { path: 'orders', component: () => import('@/views/merchant/orders/OrderList.vue'), meta: { title: '订单处理' } },
  { path: 'orders/:id', component: () => import('@/views/merchant/orders/OrderDetail.vue'), meta: { title: '订单详情' } },
  { path: 'refunds', component: () => import('@/views/merchant/refunds/RefundList.vue'), meta: { title: '售后处理' } },
  { path: 'reviews', component: () => import('@/views/merchant/reviews/ReviewList.vue'), meta: { title: '评价管理' } },
  { path: 'shop', component: () => import('@/views/merchant/shop/Shop.vue'), meta: { title: '店铺设置' } },
  { path: 'stats', component: () => import('@/views/merchant/stats/Stats.vue'), meta: { title: '数据统计' } },
]

export default merchantRoutes