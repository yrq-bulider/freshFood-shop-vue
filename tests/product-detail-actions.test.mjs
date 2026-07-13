import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const source = readFileSync(
  new URL('../src/views/user/product/views/ProductDetail.vue', import.meta.url),
  'utf8',
)

const template = source.slice(source.indexOf('<template>'), source.lastIndexOf('</template>'))
const style = source.slice(source.indexOf('<style'), source.indexOf('</style>'))

test('商品操作按钮位于商品信息卡片内且不再固定在页面底部', () => {
  const infoStart = template.indexOf('<div class="info">')
  const infoEnd = template.indexOf('</div>\n        </div>\n      </el-card>', infoStart)
  const actionBar = template.indexOf('<div class="action-bar">')

  assert.ok(actionBar > infoStart && actionBar < infoEnd)
  assert.match(style, /\.action-bar\s*\{/)
  assert.doesNotMatch(style, /\.action-bar\s*\{[^}]*position:\s*fixed/s)
})

test('立即购买只在加入购物车成功后跳转', () => {
  assert.match(
    source,
    /const added = await onAddCart\(\)\s*if \(!added\) return\s*router\.push\(\{ name: 'UserCart' \}\)/,
  )
})
