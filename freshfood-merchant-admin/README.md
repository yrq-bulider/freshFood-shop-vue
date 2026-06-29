# freshfood-merchant-admin · 商家后台

## 启动

```bash
npm install
npm run dev
```

访问 http://localhost:5174

## 后端

需要 `localhost:8080` 上有 Spring Boot 后端运行（商家端接口走 `/api/v1/merchant`）。本项目通过 Vite proxy 联调。

## 目录结构

同 user-web。详见 user-web/README.md。

## 主要页面（P5 阶段实现）

| 路径 | 页面 |
|---|---|
| /login | 商家登录 |
| /dashboard | 工作台 |
| /products | 商品管理 |
| /products/create | 新增商品 |
| /orders | 订单发货 |
| /orders/:id | 订单详情 |
| /refunds | 售后处理 |
| /reviews | 评价管理 |
| /shop | 店铺管理 |
| /stats | 店铺数据 |

## 技术栈

Vue 3 + Vite + Pinia + Element Plus + Axios + ECharts。SSE 监听新订单。
