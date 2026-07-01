const userRoutes = [
  { path: '', redirect: 'home' },
  { path: 'home', name: 'UserHome', component: () => import('@/views/user/home/views/HomePage.vue'), meta: { title: '首页', tab: 'home' } },
  { path: 'search', name: 'UserSearch', component: () => import('@/views/user/search/views/SearchPage.vue'), meta: { title: '搜索' } },
  { path: 'search/result', name: 'UserSearchResult', component: () => import('@/views/user/search/views/SearchResult.vue'), meta: { title: '搜索结果' } },
  { path: 'category/:id', name: 'UserCategory', component: () => import('@/views/user/product/views/ProductList.vue'), meta: { title: '商品分类' } },
  { path: 'product/:id', name: 'UserProductDetail', component: () => import('@/views/user/product/views/ProductDetail.vue'), meta: { title: '商品详情' } },
  { path: 'cart', name: 'UserCart', component: () => import('@/views/user/cart/views/CartPage.vue'), meta: { title: '购物车', tab: 'cart', auth: true } },
  { path: 'order', name: 'UserOrderList', component: () => import('@/views/user/order/views/OrderList.vue'), meta: { title: '我的订单', auth: true } },
  { path: 'checkout', name: 'UserCheckout', component: () => import('@/views/user/order/views/Checkout.vue'), meta: { title: '订单确认', auth: true, fullscreen: true } },
  { path: 'pay/:orderId', name: 'UserPayment', component: () => import('@/views/user/order/views/Payment.vue'), meta: { title: '支付', auth: true, fullscreen: true } },
  { path: 'order/:id', name: 'UserOrderDetail', component: () => import('@/views/user/order/views/OrderDetail.vue'), meta: { title: '订单详情', auth: true, fullscreen: true } },
  { path: 'order/:id/logistics', name: 'UserOrderLogistics', component: () => import('@/views/user/order/views/OrderLogistics.vue'), meta: { title: '物流轨迹', auth: true, fullscreen: true } },
  { path: 'review/create/:orderItemId', name: 'UserReviewCreate', component: () => import('@/views/user/review/views/ReviewCreate.vue'), meta: { title: '评价', auth: true, fullscreen: true } },
  { path: 'profile', name: 'UserProfile', component: () => import('@/views/user/profile/Profile.vue'), meta: { title: '我的', tab: 'profile', auth: true } },
  { path: 'address', name: 'UserAddressList', component: () => import('@/views/user/address/AddressList.vue'), meta: { title: '收货地址', auth: true } },
  { path: 'address/edit', name: 'UserAddressEdit', component: () => import('@/views/user/address/AddressEdit.vue'), meta: { title: '编辑地址', auth: true } },
  { path: 'favorites', name: 'UserFavorites', component: () => import('@/views/user/favorites/Favorites.vue'), meta: { title: '我的收藏', auth: true } },
  { path: 'messages', name: 'UserMessages', component: () => import('@/views/user/messages/Messages.vue'), meta: { title: '消息中心', auth: true } },
]

export default userRoutes
