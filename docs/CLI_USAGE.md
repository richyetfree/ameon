# Ameon CLI 使用指南

## 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 构建项目

```bash
pnpm build
```

### 3. 初始化配置文件

```bash
pnpm cli init
```

这会在当前目录创建 `.ameon.yaml` 配置文件示例。

### 4. 编辑配置文件

编辑 `.ameon.yaml`，添加你想要克隆的仓库：

```yaml
targetDir: ./repos
repos:
  - url: https://github.com/anthropics/anthropic-sdk-typescript
    branch: main
    name: anthropic-sdk
  - url: https://github.com/vercel/next.js
    branch: canary
```

### 5. 克隆仓库

```bash
pnpm cli clone
```

## 命令说明

### `ameon init`

初始化配置文件。

选项：
- `-o, --output <path>` - 配置文件输出路径（默认：`.ameon.yaml`）

示例：
```bash
pnpm cli init -o my-config.yaml
```

### `ameon clone`

从配置文件克隆仓库。

选项：
- `-c, --config <path>` - 配置文件路径（默认：`.ameon.yaml`）

示例：
```bash
pnpm cli clone -c my-config.yaml
```

## 配置文件格式

```yaml
targetDir: ./repos          # 目标目录
repos:
  - url: <git-url>          # 必填：Git 仓库 URL
    branch: <branch-name>   # 可选：分支名称
    name: <custom-name>     # 可选：自定义目录名
```

## 开发

### 运行测试

```bash
pnpm test
```

### 开发脚本

```bash
pnpm dev:clone  # 测试克隆功能
```

## 项目结构

```
ameon/
├── apps/
│   └── cli/              # CLI 应用
├── packages/
│   ├── shared/           # 共享工具（配置、日志）
│   └── github/           # GitHub 集成（Git clone）
└── scripts/
    └── dev/              # 开发脚本
```
