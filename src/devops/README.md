---
title: DevOps 技能
icon: /devops.svg
category:
  - 使用指南
---

# DevOps 技能

从 2021 年工作以来，除了一年多的产品功能开发，其余工作大多与 DevOps 密切相关：DevOps 组件的研究与选型、生产环境的 Shell 脚本编写、项目容器化部署，以及 Docker / Kubernetes 的落地与排障。

本模块按「基础 → 容器 → 自动化 → 制品与 CI/CD → 存储」整理，共收录 **12 个方向、100+ 篇实践笔记**。既可以按左侧目录系统学习，也可以在线上排障时按组件快速检索。

## 模块导航

<!-- markdownlint-disable MD033 -->

<div class="vp-card-container">

<VPCard title="Linux" desc="18 篇 · SSH 密钥、jq / ss 等命令、进程信号、磁盘与用户管理" logo="/linux-brands.svg" link="/devops/00-linux/1-linux-ssh-key.html" />

<VPCard title="Shell" desc="1 篇 · Shell 基础语法与脚本编写" logo="/terminal-solid.svg" link="/devops/01-shell/00shell-basics-foundations.html" />

<VPCard title="Docker" desc="21 篇 · 常用命令、网络、Namespace / Cgroups、UnionFS 与排障" logo="/docker-brands.svg" link="/devops/02-docker/2023110400-docker-basics-common-commands.html" />

<VPCard title="K8s" desc="23 篇 · 核心对象、控制器、配置与存储、集群高可用、运维排障" logo="/k8s.svg" link="/devops/03-k8s/2023110400_Kubernetes-cluster-management-tool-kubectl.html" />

<VPCard title="Helm" desc="2 篇 · 安装与使用" logo="/helm-svgrepo-com.svg" link="/devops/06-helm/000-helm-install.html" />

<VPCard title="Ansible" desc="7 篇 · 基础知识、常用模块、Playbook、Template、Role 与实操" logo="/ansible.svg" link="/devops/04-ansible/00-base.html" />

<VPCard title="Nexus" desc="18 篇 · 制品库部署、npm / yarn / Go / Python / Maven 依赖离线同步与迁移" logo="/Logo_of_Sonatype_Nexus_Repository.svg.png" link="/devops/05-nexus/08-frontend-dependencies-overview.html" />

<VPCard title="Jenkins" desc="8 篇 · 部署、HTTPS 域名、插件、共享库、Agent 与常见问题" logo="/jenkins-brands.svg" link="/devops/07-jenkins/000-Jenkins-deploy.html" />

<VPCard title="Gitlab" desc="1 篇 · GitLab 支持 HTTPS 与域名访问" logo="/toolbox-solid.svg" link="/devops/11-gitlab/2-gitlab-https-domain.html" />

<VPCard title="镜像仓库" desc="2 篇 · Docker Registry 部署与 HTTPS 域名访问" logo="/registry.png" link="/devops/14-registry/1-registry.html" />

<VPCard title="Minio" desc="1 篇 · Minio mc 命令" logo="/minio.svg" link="/devops/08-minio/00-minio-mc-command.html" />

<VPCard title="Mysql" desc="1 篇 · 开启 binlog" logo="/database-solid.svg" link="/devops/09-mysql/00-enable-bin-log.html" />

</div>

<!-- markdownlint-enable MD033 -->

## 实践亮点

| 方向 | 内容 | 推荐入口 |
| ---- | ---- | -------- |
| 内网离线依赖 | 基于 Nexus 批量下载并上传 npm / yarn / Go / Python / Maven 依赖，包含解析各包管理器 lock 文件的校验逻辑，经实际项目检验，支撑过客户生产环境百余个前端项目的构建 | [前端依赖管理工具](./05-nexus/08-frontend-dependencies-overview.md) |
| 容器与 K8s | Docker 常用命令、Dockerfile、网络、Namespace / Cgroups / UnionFS 原理与排障；K8s 核心对象、控制器、配置与存储、高可用集群搭建 | [Kubernetes 核心概念](./03-k8s/2023110402_Kubernetes-core-technology-Pod.md) |
| CI/CD 与代码管理 | Jenkins 部署、HTTPS 域名、插件、共享库、Agent 与常见问题；GitLab、Nexus、Registry 的内网 HTTPS 部署 | [Jenkins 部署](./07-jenkins/000-Jenkins-deploy.md) |
| 自动化与日常运维 | Ansible Playbook / Template / Role、Helm Chart 语法与使用、Minio mc 命令、MySQL 开启 binlog 等 | [Ansible Playbook](./04-ansible/03-playbook.md) |

## 推荐阅读路径

- **新手入门**：Linux → Shell → Docker → K8s
- **工程化落地**：Helm → Ansible → Jenkins → Nexus
- **线上排障**：从左侧目录直接定位组件，优先查看「常见问题」「报错」「运维」类文章

## 组件全景

| 领域 | 涉及组件 |
| ---- | -------- |
| 操作系统与脚本 | Linux、Shell |
| 容器与编排 | Docker、Kubernetes、Helm |
| 自动化配置 | Ansible |
| 制品库 | Nexus、Docker Registry、MinIO |
| CI/CD 与代码管理 | Jenkins、GitLab |
| 数据存储 | MySQL |

后续会继续补充 Harbor、Gitee、SonarQube、XXL-Job、Coder Server、GitHub Actions 等同类工具的实践，持续完善 DevOps 知识体系。希望这些来自真实项目的记录对你有帮助。
