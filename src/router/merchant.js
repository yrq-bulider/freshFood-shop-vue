const merchantRoutes = [
  { path: '', redirect: 'dashboard' },
  { path: 'dashboard', name: 'MerchantDashboard', component: () => import('@/views/merchant/dashboard/Dashboard.vue'), meta: { title: '工作台' } },
]

export default merchantRoutes
