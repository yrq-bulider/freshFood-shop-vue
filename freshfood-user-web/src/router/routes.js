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
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/home',
  },
]

export default routes
