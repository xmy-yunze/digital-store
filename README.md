# 数码科技商城

数码科技商城课程设计，采用前后端分离架构。前端使用 Vue 3、Vite 和 Vue Router，后端使用 Java 17、Spring Boot、JDBC 和 MyBatis，数据库采用 openGauss。当前商品页面通过前端 Mock 数据运行。

## 技术栈

| 项目 | 版本或配置 |
| --- | --- |
| Java | 17，使用 Gradle Java Toolchain |
| Spring Boot | 3.5.16 |
| 构建 | Gradle 8.14.8 Wrapper，Groovy DSL |
| 后端依赖 | Spring Web、Validation、JDBC、MyBatis、Lombok、Spring Boot Test |
| 工程坐标 | `com.digitalstore:backend:0.1.3` |
| 打包 | 可执行 JAR |
| 数据库 | openGauss，已初始化 `digital_store` |

Spring Boot 3.5.16 是 3.5.x 的最终开源正式版，要求 Java 17，并支持 Gradle 8.4 及以上的 8.x 版本。Gradle 8.14.8 支持在 Java 17 上运行，Wrapper 固定版本并校验分发包的 SHA-256。

## 前端构建与启动

准备支持项目 Vite 版本的 Node.js。以下命令从仓库根目录开始执行。

```bash
cd frontend
npm ci
npm run build
npm run dev
```

开发地址由 Vite 启动日志给出，默认使用 `http://localhost:5173`。

## 后端构建与启动

准备 JDK 17，确保当前终端的 `JAVA_HOME` 指向该 JDK。首次构建需要下载 Gradle 和项目依赖。以下命令从仓库根目录开始执行。JDBC、DataSource 和 MyBatis 集成测试需要本机 openGauss 在 `127.0.0.1:5432` 可访问，已初始化 `digital_store`、`digital_store_app` 和测试记录。运行前在当前终端设置 `DB_PASSWORD` 为业务账号的密码。

如果在 macOS 上使用 Homebrew 安装的 `openjdk@17`，可以仅为当前终端设置 JDK 路径。

```bash
export JAVA_HOME="$(brew --prefix openjdk@17)/libexec/openjdk.jdk/Contents/Home"
```

```bash
cd backend
# Bash 示例，输入内容不回显。
read -rsp "openGauss 密码: " DB_PASSWORD
printf '\n'
export DB_PASSWORD
./gradlew --version
./gradlew clean build
./gradlew bootRun
```

构建完成后也可以使用 `"$JAVA_HOME/bin/java" -jar build/libs/backend-0.1.3.jar` 启动。应用默认监听 8080。在另一个终端执行以下命令。

```bash
curl -i http://localhost:8080/api/health
```

预期返回 HTTP 200，响应内容如下，字段顺序可能不同。

```json
{"name":"digital-store","status":"UP"}
```

## 数据库初始化

初始化操作及验证查询已记录在 [database/00_init_database.sql](database/00_init_database.sql)。现有环境已完成初始化，可直接使用脚本末尾的只读查询核对。

- 新环境初始化时，先以管理员身份连接 `postgres`，创建 `digital_store` 和业务账号 `digital_store_app`，并授予数据库 `connect` 权限。执行前在本地替换密码占位符，真实密码请勿写入仓库。
- 再以管理员身份连接 `digital_store`，创建 `public.connection_test`、添加注释和测试数据，并授予业务账号 `public` schema 的 `usage` 权限及测试表的 `select` 权限。
- 验证时，先在 `digital_store` 中检查表结构、注释和权限，再以业务账号登录并查询测试表。预期读到 `id = 1`、消息为 `Digital Store Database Ready` 的记录。

## 开发进度

- Vue 九页基本完成。商品列表和详情通过统一入口读取 Mock 数据。
- 购物车和个人资料已实现 LocalStorage 持久化并完成前端验证。
- 购物车结算辅助函数已实现。订单管理模块仍在开发，尚未完成。
- 后端处于基础开发阶段，已有健康检查和 openGauss 连通性测试。商品及订单等业务接口仍待接入。
