import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const sourceFiles = [
  'src/views/login/Login.vue',
  'src/views/user/search/views/SearchPage.vue',
  'src/views/user/product/views/ProductDetail.vue',
  'src/views/user/cart/views/CartPage.vue',
  'src/views/user/order/views/Checkout.vue',
  'src/views/user/order/views/OrderList.vue',
  'src/views/user/order/views/OrderDetail.vue',
  'src/views/user/order/views/Payment.vue',
  'src/views/user/review/views/ReviewCreate.vue',
]

const rootLevelUserRouteFragments = [
  "path: '/search/result'",
  "router.push('/cart')",
  "router.push('/checkout?",
  'router.push(`/pay/',
  'router.replace(`/pay/',
  'router.push(`/order/',
  'router.replace(`/order/',
  'router.push(`/review/create/',
  '`/checkout?cartIds=',
]

test('用户端页面跳转不使用缺少 /user 前缀的子路由', () => {
  const violations = []

  for (const file of sourceFiles) {
    const source = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')
    for (const fragment of rootLevelUserRouteFragments) {
      if (source.includes(fragment)) violations.push(`${file}: ${fragment}`)
    }
  }

  assert.deepEqual(violations, [])
})
