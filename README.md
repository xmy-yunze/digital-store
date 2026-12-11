# Digital Store · 数码科技商城

<p>
  <img src="./assets/readme/hero.webp" width="100%" alt="Digital Store 数码科技商城，右侧展示实际运行的商品列表、筛选栏和数码商品卡片">
</p>

一个前后端分离的数码商城课程设计。前端可以浏览、筛选商品，查看详情并模拟加购。购物车和个人资料使用 LocalStorage 保存。**只启动前端即可体验**，当前商品来自 Mock 数据。

[快速开始](#快速开始) · [项目结构](#项目结构) · [开发进度](#开发进度)

## 快速开始

### 启动前端

准备 Node.js 20.19.x 或 22.12 及以上版本。在仓库根目录执行：

```bash
cd frontend
npm ci
npm run dev
```

打开 Vite 输出的本地地址，默认是 `http://localhost:5173`。从首页进入商品中心，再打开商品列表。选择一个商品、加入购物车，然后刷新购物车页面，即可查看本地保存效果。

### 启动后端

准备 JDK 17，并将 `JAVA_HOME` 指向该 JDK。后端默认使用 `127.0.0.1:5432/digital_store` 上的 `digital_store_app` 账号。首次初始化时按 [openGauss 初始化脚本](database/00_init_database.sql) 的分段注释操作，在本地设置业务账号密码。现有数据库可直接执行脚本末尾的只读验证查询。

在仓库根目录打开 Bash，输入业务账号密码后启动：

```bash
cd backend
read -rsp "openGauss 密码: " DB_PASSWORD
printf '\n'
export DB_PASSWORD
./gradlew bootRun
```

应用默认监听 `8080`。在另一个终端执行 `curl -i http://localhost:8080/api/health`，预期收到 HTTP 200 和 `{"name":"digital-store","status":"UP"}`。

### 构建与测试

| 模块 | 命令 | 前提 |
| --- | --- | --- |
| 前端 | 在 `frontend/` 执行 `npm run build` | 已运行 `npm ci` |
| 后端 | 在 `backend/` 执行 `./gradlew clean build` | JDK 17、本地 openGauss、`DB_PASSWORD` 和初始化测试记录 |
| 后端独立测试 | 在 `backend/` 执行 `./gradlew test --tests '*HealthControllerTest' --tests '*OpenGaussDriverTest'` | JDK 17 |

完整后端构建包含 JDBC、DataSource 和 MyBatis 集成测试。数据库连通测试查询 `public.connection_test`，预期读到 `Digital Store Database Ready`。业务账号密码通过环境变量提供。

## 项目结构

| 目录 | 职责 | 技术 |
| --- | --- | --- |
| [frontend/](frontend/) | 九个页面、路由、商品 Mock 数据入口及本地状态 | Vue 3、Vue Router、Vite、Tailwind CSS |
| [backend/](backend/) | Spring Boot 服务、健康检查和数据库连通性测试 | Java 17、Spring Boot 3.5.16、Gradle Wrapper 8.14.8、JDBC、MyBatis |
| [database/](database/) | 建库、业务账号最小权限、测试表及验证查询 | openGauss SQL |

前端商品列表和详情统一从 [商品数据入口](frontend/src/api/products.js) 读取数据。接入真实商品接口时，可从这里切换数据源。

## 开发进度

- **前端**　九个页面基本完成，商品搜索、筛选、分页和详情使用 Mock 数据。
- **本地状态**　购物车与个人资料已实现 LocalStorage 持久化，购物车结算辅助函数已实现。
- **订单**　订单管理仍在开发，当前页面包含 Mock 展示。
- **后端**　已有健康检查、数据库初始化脚本及连通性测试。商品、订单等业务接口仍待接入。
