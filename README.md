# Chromium URL → Render 全流程可视化

> 在浏览器地址栏输入网址按下回车后到网页内容呈现出来之间发生了什么？

从用户在地址栏输入 URL 到页面最终渲染的 **143 个步骤**的交互式可视化。模拟 Chromium 浏览器的完整导航和渲染管线。

[流程图](chromium-url-to-render-flow.md) · [数据说明](CLAUDE.md)

在线预览：[uts.fengxue.wang](https://uts.fengxue.wang)

## 快速开始

```bash
# 任意静态文件服务器即可
python3 -m http.server 8080
# 或
npx serve .
```

浏览器打开 `http://localhost:8080`，在地址栏输入 URL 或搜索词，点击 → 开始。

## 文件结构

```
├── index.html                          # 主页面（Canvas 流程可视化 + 模拟浏览器）
├── mock-page.html                      # 模拟页面（iframe 展示）
├── api.js                              # 前端 API（DNS 解析 / HTTP 请求）
├── chromium-url-to-render-flow.json    # 143 个步骤的完整数据
├── chromium-url-to-render-flow.md      # Mermaid 流程图
├── CLAUDE.md                           # 项目说明
└── README.md
```

## 功能

- **全流程可视化**：Canvas 绘制全部 143 个步骤节点，主路径高亮，跳过路径灰显
- **分支弧线**：Y/N 标注的正反向分支，以弧线连接目标节点
- **步骤信息**：点击任意节点查看步骤详情（ID、类型、动作、设备、软件组件、Chromium 源码链接）
- **网络实时数据**：DNS 步骤展示真实解析的 IPv4/IPv6 地址，HTTP 步骤展示请求/响应头
- **URL 规范化**：支持全角字符转半角、中文标点修正等浏览器真实行为
- **搜索识别**：自动区分 URL 和搜索关键词，支持 Google/Baidu/Bing/DuckDuckGo
- **缩放平移**：无限画布，支持拖拽平移、Ctrl+滚轮缩放、缩略图导航
- **速度控制**：0.5x / 1x / 5x / 20x / 50x 五档模拟速度
- **条件分支**：清晰展示 positiveNext / negativeNext 的流程分支

## 交互

| 操作 | 行为 |
|---|---|
| 点击节点 | 跳转到该步骤 |
| 鼠标拖拽 | 平移画布 |
| 滚轮 | 水平滚动 |
| Shift+滚轮 | 垂直滚动 |
| Ctrl/Cmd+滚轮 | 缩放 |
| 点击缩略图 | 跳转视口 |
| Space | 播放/暂停 |
| ← → | 上一步/下一步 |
| R | 重置 |

## 数据来源

步骤数据来自 `chromium-url-to-render-flow.json`，包含 143 个步骤，每个步骤记录：

- `id`：唯一标识（S001–S143）
- `action`：步骤简述
- `actionDescription`：详细说明
- `actionType`：分类标签
- `device`：涉及的硬件组件
- `software`：涉及的软件组件
- `next` / `positiveNext` / `negativeNext`：流转路径
- `chromiumCode`：Chromium 源码链接

## 技术栈

纯前端，无构建工具，无框架依赖。

- Canvas 2D 流程绘制
- Google DNS-over-HTTPS API（DNS 解析）
- 原生 DOM + CSS 变量
