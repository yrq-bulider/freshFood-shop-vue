# 鲜购生鲜购物平台 · 前端

线上生鲜购物平台课程设计的前端仓库，三端独立项目，与后端通过 RESTful 接口对接。

## 三端

| 子项目 | 端口 | 角色 | 启动 |
|---|---|---|---|
| `freshfood-user-web` | 5173 | 普通用户（购物） | `cd freshfood-user-web && npm install && npm run dev` |
| `freshfood-merchant-admin` | 5174 | 商家（商品 / 订单 / 售后） | `cd freshfood-merchant-admin && npm install && npm run dev` |
| `freshfood-admin-web` | 5175 | 平台管理员 | `cd freshfood-admin-web && npm install && npm run dev` |

## 后端联调

后端 Spring Boot 跑在 `localhost:8080`，Vite 已配置 proxy `/api → http://localhost:8080`。
详见 `接口文档.md`（在仓库上级目录）。

## Git 工作流

- 单仓（monorepo 形式但三端独立）
- 主分支：`main`
- 开发分支：`feature/<scope>-<name>`（例：`feature/user-home`）
- Commit 规范：Conventional Commits（`<type>(<scope>): <subject>`）
- 不直推 main，不 `git push --force`，不 `git add -A`，详见 `.gitignore` 与 git-agent-protocol

## 技术栈

Vue 3 + Vite + Pinia + Element Plus + Axios + Vue Router，JavaScript（不用 TypeScript）。详细设计文档存放在仓库上级目录的 `docs/superpowers/specs/2026-06-29-freshfood-frontend-design.md`（不进 git）。
