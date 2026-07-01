const adminRoutes = [
  { path: '', redirect: 'dashboard' },
  { path: 'dashboard', name: 'AdminDashboard', component: () => import('@/views/admin/dashboard/Dashboard.vue'), meta: { title: '控制台' } },
]

export default adminRoutes
