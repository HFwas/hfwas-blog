---
title: AI 智能体
icon: /ai-agent.svg
category:
  - AI 智能体
---

# AI 智能体

百炼智能体平台从一个开源的 AgentScope 智能体应用，逐步演进为服务化平台与企业级多租户平台。我完整经历了 v1 → v2 → v3 三个版本的迭代。

## 版本演进

| 版本 | 定位 | 核心形态 | 关键技术 |
| ---- | ---- | -------- | -------- |
| v1 | 智能体应用与工作流 | AgentScope-Java 内核 + 可视化工作流编辑器 | Java、React、XYFlow、Umi 4、RAG、MCP |
| v2 | 服务化平台 | 多服务拆分、控制台与运行时解耦 | FastAPI、React 18、Rspack、PAI-RAG、Docker Compose |
| v3 | 企业级多租户平台 | 统一接入鉴权、多租户、Skills、可观测性 | Kong、Keycloak、Java、Python、Helm、OTel |

## v1：智能体应用与工作流

以 AgentScope-Java 为核心的开源智能体应用，集成工作流、MCP、模块化组件复用与 RAG 能力。

- **后端**：AgentScope-Java，支持智能体与工作流动态交互、MCP 工具接入，以及文档索引、向量检索等 RAG 能力
- **前端**：Monorepo 架构，包含工作台 `main`、可视化工作流编辑器 `spark-flow` 和国际化 `spark-i18n`
  - 工作台基于 Umi 4 + TailwindCSS，涵盖 Agent、MCP、插件、知识库和模型服务管理
  - 工作流编辑器基于 XYFlow（React Flow）+ ELK.js 自动布局 + Zustand，支持节点编排、流程调试与版本管理
- **中间件**：MySQL、Redis、RocketMQ、Elasticsearch，通过 Docker Compose 部署

## v2：服务化平台

将智能体运行时、协议层、控制台、账号与 RAG 拆分为独立服务，形成平台化架构。

- **agent-runtime**：基于 FastAPI + AgentScope 的智能体运行时，使用 uvloop / httptools 优化性能
- **protocol**：对外 API 协议层，提供流式对话等 HTTP 接口与 OpenAPI 文档
- **cornerstone**：账号与基础服务
- **console**：控制台后端，包含评测相关模块
- **infrastructure**：MCP、模型等基础设施管理
- **rag**：基于 PAI-RAG 的企业级 Agentic RAG 知识库
- **frontend**：React 18 + TypeScript + Rspack 构建的控制台，支持微前端与 AgentScope Design 组件库
- **部署**：Docker Compose + Nginx + Nacos，依赖 MySQL、Redis、Elasticsearch

## v3：企业级多租户平台

在 v2 基础上补齐企业级接入鉴权、多租户、工作流编排、Skills 体系与可观测性能力。

### 接入与鉴权

- **Kong Gateway** 作为唯一入口，承载 `zelda-router`、`mobi-jwt-keycloak`、`mobi-apikey-auth`、`mobi-http`、`mobi-log` 等自定义插件
- **Keycloak** 作为 OIDC 身份提供方，通过企业版 SPI 扩展支持租户感知与细粒度授权，SSO 登录与 JWT 校验统一收口

### 业务服务

- **Java 业务层**：Cornerstone（多租户 / 工作空间 / RBAC / API Key）、Console（应用 / 插件 / RAG / 评测 / Trace 编排）、Infrastructure（MCP / 模型 / Trace 元数据）、Workflow（DAG 工作流编排引擎），通过 `@Zelda` 注解提供前端 RPC
- **Python 服务**：Protocol（对外 OpenAPI 入口与 API Key / Workspace 校验）、PaiRAG（文件入库、向量检索、多模态企业知识库）
- **AIBaaS**：Platform API + Agent Runtime，按 `minSize` / `maxSize` / `idleTimeout` 进行 Pod 池化调度，单 Pod 承载多会话
- **Frontend**：React + Rspack 控制台 SPA，所有请求经 `fetcherIo` 走 Zelda 协议

### Skills 与可观测性

- **Skills 体系**：以 `SKILL.md` + `manifest.yaml` 定义技能，采用渐进式披露按需加载，支持技能广场、技能版本固定、Eval 评估用例与 Benchmark 基准测试
- **可观测性**：Java / Python 服务通过 OTLP 上报链路追踪至 LoongCollector 并写入 Elasticsearch，配合 Prometheus / Grafana 监控大盘定位问题

### 数据与部署

- **数据层**：PostgreSQL、Redis、MinIO、Elasticsearch，均支持外接
- **部署形态**：本地 Docker Compose、Kubernetes Helm Chart
