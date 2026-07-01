# 鲜锋商城 · 前端

单 SPA Vue 3 应用，根据登录身份路由到用户端 / 商家端 / 管理端。

## 开发

```bash
npm install
npm run dev    # http://localhost:5173
```

## 测试账号

| 角色 | 账号 | 密码 |
| --- | --- | --- |
| 普通用户 | user01 | 123456 |
| 商家 | merchant01 | 123456 |
| 管理员 | admin | admin123 |

> 实际账号以后端为准。

## 目录结构

```
src/
├── api/{auth,user,merchant,admin}/
├── components/
├── composables/
├── stores/
├── layouts/{User,Merchant,Admin,Blank}Layout.vue
├── router/{index,user,merchant,admin}.js
├── views/{login,user,merchant,admin}/
├── styles/ utils/ assets/
```

## 构建

```bash
npm run build
npm run preview
```
