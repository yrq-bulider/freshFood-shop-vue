# freshfood-admin-web · 平台管理端

## 启动

```bash
npm install
npm run dev
```

访问 http://localhost:5175

## 后端

需要 `localhost:8080` 上有 Spring Boot 后端（管理端接口走 `/api/v1/admin`）。

## 主要页面（P6 阶段实现）

| 路径 | 页面 |
|---|---|
| /login | 管理员登录 |
| /dashboard | 总览（4 KPI + 趋势小图） |
| /users | 用户管理 |
| /merchants | 商家管理 / 审核 |
| /products | 商品审核 |
| /orders | 订单监控 |
| /refunds | 售后管控 |
| /reviews | 评价管理 |
| /banners | Banner 管理 |
| /promotions | 活动管理 |
| /stats/orders | 订单统计 |
| /stats/products | 商品统计 |
| /stats/users | 用户统计 |
| /stats/categories | 品类分布 |

## 技术栈

Vue 3 + Vite + Pinia + Element Plus + Axios + ECharts。
