# vite-vue3-vant-template

一个偏移动端场景的 Vue 3 底座模板，内置 `Vant 4`、登录鉴权、权限路由、`axios` 请求层、测试与工程化配置，适合作为 H5、企业微信、公众号和混合容器项目起点。

## 技术栈

- Vue 3
- TypeScript
- Vite 8
- Vant 4
- Vue Router
- Pinia
- Axios
- Vitest

## 已内置能力

- 移动端页面壳与安全区适配
- Mock 登录、权限路由、按钮级权限控制
- `401 -> refresh token -> 原请求重试`
- `vite-plugin-vue-inspector-ai` 开发时组件定位
- Lint、Test、Build、Husky、CI

## 快速开始

```sh
pnpm install
pnpm dev
```

Mock 登录账号：

- `admin` / 任意 6 位以上密码
- `editor` / 任意 6 位以上密码

## 关键目录

- `src/views`: 移动端页面示例
- `src/layouts`: 页面壳布局
- `src/services`: 请求层与鉴权逻辑
- `src/directives`: 权限指令

## 套用模板后建议优先修改

- 删除 `.git` 目录
  - 避免把模板仓库的 Git 历史一并带到新项目中。
- `package.json`
  - 修改 `name`、`version`、`description` 等项，替换成你自己的项目标识。
- `.env.development`、`.env.production`、`.env.example`
  - 修改 `VITE_APP_TITLE`
  - 修改 `VITE_API_BASE_URL`
  - 根据项目需要调整 `VITE_ENABLE_MOCK` 和 `VITE_REQUEST_TIMEOUT`
- `src/constants/app.ts`
  - 修改本地存储 key 前缀，避免和别的项目冲突。

套用完成后，建议重新执行一次 `pnpm install && pnpm lint && pnpm build`。

## 常用命令

```sh
pnpm lint
pnpm test:run
pnpm build
```
