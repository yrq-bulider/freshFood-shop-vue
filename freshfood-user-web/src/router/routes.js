const routes = [
  {
    path: '/',
    component: () => import('@/layouts/DefaultLayout.vue'),
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/modules/home/views/HomePage.vue'),
        meta: { title: '首页', tab: 'home' },
      },
      {
        path: 'search',
        name: 'Search',
        component: () => import('@/modules/search/views/SearchPage.vue'),
        meta: { title: '搜索' },
      },
      {
        path: 'search/result',
        name: 'SearchResult',
        component: () => import('@/modules/search/views/SearchResult.vue'),
        meta: { title: '搜索结果' },
      },
      {
        path: 'category/:id',
        name: 'Category',
        component: () => import('@/modules/product/views/ProductList.vue'),
        meta: { title: '商品分类' },
      },
      {
        path: 'product/:id',
        name: 'ProductDetail',
        component: () => import('@/modules/product/views/ProductDetail.vue'),
        meta: { title: '商品详情' },
      },
      {
        path: 'cart',
        name: 'Cart',
        component: () => import('@/modules/cart/views/CartPage.vue'),
        meta: { title: '购物车', tab: 'cart', auth: true },
      },
      {
        path: 'order',
        name: 'OrderList',
        component: () => import('@/modules/order/views/OrderList.vue'),
        meta: { title: '我的订单', auth: true },
      },
    ],
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: () => import('@/modules/order/views/Checkout.vue'),
    meta: { title: '订单确认', auth: true },
  },
  {
    path: '/pay/:orderId',
    name: 'Payment',
    component: () => import('@/modules/order/views/Payment.vue'),
    meta: { title: '支付', auth: true },
  },
  {
    path: '/order/:id',
    name: 'OrderDetail',
    component: () => import('@/modules/order/views/OrderDetail.vue'),
    meta: { title: '订单详情', auth: true },
  },
  {
    path: '/order/:id/logistics',
    name: 'OrderLogistics',
    component: () => import('@/modules/order/views/OrderLogistics.vue'),
    meta: { title: '物流轨迹', auth: true },
  },
  {
    path: '/review/create/:orderItemId',
    name: 'ReviewCreate',
    component: () => import('@/modules/review/views/ReviewCreate.vue'),
    meta: { title: '评价', auth: true },
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/home',
  },
]

export default routes
