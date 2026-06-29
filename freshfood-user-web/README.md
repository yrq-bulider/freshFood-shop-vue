# freshfood-user-web · 用户端

## 启动

```bash
npm install
npm run dev
```

访问 http://localhost:5173

## 后端

需要 `localhost:8080` 上有 Spring Boot 后端运行；本项目通过 Vite proxy `/api → http://localhost:8080` 联调。

无后端时也能启动，但调用接口会报网络错误。

## 目录

```
src/
├── api/             # axios + 拦截器 + 各模块接口
├── components/      # 跨模块通用组件
├── composables/     # 组合式 API
├── layouts/         # 布局
├── modules/         # 业务模块（按业务领域拆分）
├── router/          # 路由
├── stores/          # Pinia
├── styles/          # 全局样式
├── utils/           # 工具
├── App.vue
└── main.js
```

## 主要页面

| 路径 | 页面 | 阶段 |
|---|---|---|
| /home | 首页 | P2 |
| /search | 搜索 | P2 |
| /product/:id | 商品详情 | P2 |
| /cart | 购物车 | P2 |
| /checkout | 下单 | P3 |
| /order | 订单列表 | P3 |
| /order/:id | 订单详情 | P3 |
| /review/create/:orderItemId | 评价 | P3 |
| /address | 收货地址 | P4 |
| /me | 个人中心 | P4 |
| /login | 登录 | P4 |
| /register | 注册 | P4 |

## 技术栈

Vue 3 + Vite + Pinia + Element Plus + Axios。详见仓库根 README。
