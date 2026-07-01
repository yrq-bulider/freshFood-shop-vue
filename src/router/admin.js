const adminRoutes = [
  { path: '', redirect: 'dashboard' },
  { path: 'dashboard', name: 'AdminDashboard', component: () => import('@/views/admin/dashboard/Dashboard.vue'), meta: { title: '控制台' } },
  { path: 'users', name: 'AdminUsers', component: () => import('@/views/admin/users/UserList.vue'), meta: { title: '用户管理' } },
  { path: 'merchants', name: 'AdminMerchants', component: () => import('@/views/admin/merchants/MerchantList.vue'), meta: { title: '商家管理' } },
  { path: 'merchants/:id', name: 'AdminMerchantDetail', component: () => import('@/views/admin/merchants/MerchantDetail.vue'), meta: { title: '商家详情' } },
  { path: 'products/audit', name: 'AdminProductAudit', component: () => import('@/views/admin/products/ProductAudit.vue'), meta: { title: '商品审核' } },
  { path: 'products', name: 'AdminProducts', component: () => import('@/views/admin/products/ProductList.vue'), meta: { title: '全部商品' } },
  { path: 'orders', name: 'AdminOrders', component: () => import('@/views/admin/orders/OrderList.vue'), meta: { title: '订单管控' } },
  { path: 'refunds', name: 'AdminRefunds', component: () => import('@/views/admin/refunds/RefundList.vue'), meta: { title: '售后管控' } },
  { path: 'content/reviews', name: 'AdminReviews', component: () => import('@/views/admin/content/ReviewList.vue'), meta: { title: '评价管理' } },
  { path: 'content/banners', name: 'AdminBanners', component: () => import('@/views/admin/content/BannerList.vue'), meta: { title: 'Banner' } },
  { path: 'content/promotions', name: 'AdminPromotions', component: () => import('@/views/admin/content/PromotionList.vue'), meta: { title: '活动' } },
  { path: 'stats', name: 'AdminStats', component: () => import('@/views/admin/stats/Stats.vue'), meta: { title: '数据统计' } },
]

export default adminRoutes
