# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

本仓库维护一个结构化的 Chromium 浏览器知识库：`chromium-url-to-render-flow.json`，记录了从用户在地址栏输入 URL 到页面最终渲染的 143 个完整步骤。

派生文件（由源 JSON 自动生成）：
- `chromium-url-to-render-flow.md` — Mermaid flowchart，可在 GitHub/GitLab 等支持 Mermaid 的 Markdown 渲染器中直接查看

## JSON 数据结构

每个步骤（step）包含以下字段：

| 字段 | 说明 |
|---|---|
| `id` | 唯一标识符，格式 `S001`–`S143` |
| `action` | 步骤简述 |
| `actionDescription` | 步骤详细说明 |
| `actionType` | 分类标签，如 `browser-ui`、`network-dns`、`frontend-parsing`、`hardware-display` 等 |
| `device` | 涉及的硬件组件（CPU、GPU、内存、网卡等） |
| `software` | 涉及的 Chromium 软件组件 |
| `next` | 线性流转的下一步 `id`（可为 null） |
| `positiveNext` | 条件分支为真时的下一步 `id`（可为 null） |
| `negativeNext` | 条件分支为假时的下一步 `id`（可为 null） |
| `chromiumCode` | 指向 Chromium 源码的 Markdown 链接（可为 null） |

### 流转逻辑

- 如果一个步骤同时有 `next` 和 `positiveNext`/`negativeNext`，则 `positiveNext`/`negativeNext` 优先，`next` 仅作为回退。
- `positiveNext`/`negativeNext` 非 null 时表示条件分支（如"是否命中缓存"、"是否为同文档导航"）。
- 最终步骤 `S142` 的 `next` 为 null，表示进入稳定帧循环。
- `S143` 是一个游离/复用步骤，被多个网络协议步骤引用。

### actionType 分类

共约 55 种类型，按层次分为几大类：
- **browser-***：浏览器 UI/进程/安全/导航相关
- **network-***：DNS、TCP、TLS、HTTP、缓存等网络栈
- **frontend-***：Blink 渲染引擎（解析、样式、布局、绘制、合成）
- **hardware-***：GPU、显示器、物理网络层面
- **security-***：安全策略相关

## 常用操作

通过 Python 查询和分析 JSON：

```bash
# 统计概览
python3 -c "
import json
with open('chromium-url-to-render-flow.json') as f:
    data = json.load(f)
print(f'总步骤: {len(data)}')
"

# 按 actionType 筛选
python3 -c "
import json
with open('chromium-url-to-render-flow.json') as f:
    data = json.load(f)
dns_steps = [s for s in data if 'dns' in s['actionType']]
for s in dns_steps:
    print(f'{s[\"id\"]}: {s[\"action\"]}')
"

# 反向查找：哪些步骤引用了某个步骤
python3 -c "
import json
with open('chromium-url-to-render-flow.json') as f:
    data = json.load(f)
target = 'S085'
refs = [s for s in data if s.get('next')==target or s.get('positiveNext')==target or s.get('negativeNext')==target]
for s in refs:
    print(f'{s[\"id\"]} -> {target}')
"
```

## JSON 修改注意事项

- 步骤之间通过 `next`/`positiveNext`/`negativeNext` 互相引用，修改 `id` 或删除步骤时务必同步更新所有引用方。
- `chromiumCode` 字段使用 Markdown 链接格式 `[filename](github-url)`，添加新引用时保持一致。
- 文件末尾无多余空行，保持 JSON 格式紧凑。
