# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).

## Digital Store 商品数据接入

运行 `npm run dev` 预览，运行 `npm run build` 验证生产构建。

商品列表与详情通过 `src/api/products.js` 异步读取现有 Mock 数据。页面通过
`useProductRequest` 管理加载、失败与重试，切换筛选或商品时丢弃过期结果。

后续对接 Spring Boot 时，可在该模块替换两个函数的实现。下面的结构是前端当前使用的约定，HTTP 路径和服务端字段仍待联调确认。

| 前端方法 | 输入 | 返回 |
| --- | --- | --- |
| `listProducts` | `q, category, brand, min, max, sort, page, pageSize` | `items, total, page, catalogTotal` |
| `getProductDetail` | 商品 ID | `product, category, related`，商品不存在时返回 `null` |

数据库通过 Spring Boot 访问。前端这一阶段继续使用 Mock 数据。
