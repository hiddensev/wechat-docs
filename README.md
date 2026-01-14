# wechat-docs

本仓库包含已抓取的微信小程序官方文档（Markdown 版），主入口在 `docs/`。内容旨在为后续的 LLM/检索提供“方向感”，方便快速定位知识来源。

## 目录

- [docs 目录概览（建议按问题类型查找）](#docs-目录概览建议按问题类型查找)
- [查找建议（给未来 LLM 的简要指引）](#查找建议给未来-llm-的简要指引)
- [如何搜索（rg 快速定位）](#如何搜索rg-快速定位)

## docs 目录概览（建议按问题类型查找）

- `docs/framework/`  
  面向“开发框架/工程化/运行机制”的内容，例如应用结构、配置、分包、性能与安全、调试与发布等。  
  当问题是“整体如何做”“框架级能力/限制”时，优先看这里。

- `docs/reference/`  
  面向“规范与语法/配置项”的内容，例如 WXML/WXSS/WXS、app.json/page.json 配置、基础 API 参考等。  
  当问题涉及语法规则、配置字段、数据绑定、WXS 语法时，优先看这里。

- `docs/component/`  
  面向“UI 组件”的内容，例如按钮、输入、列表、媒体、业务组件等。  
  当问题是“某个组件怎么用/有哪些属性与事件”时，优先看这里。

- `docs/api/`  
  面向“小程序端 API（wx.*）”的内容，按能力域拆分（如网络、设备、WXML 节点等）。  
  当问题是“调用某个 wx.* API 怎么写”时，优先看这里。

- `docs/server-api/`  
  面向“服务端/后端 API”的内容（与小程序服务器交互相关）。  
  当问题涉及后端接口调用、服务端能力时，优先看这里。

## 查找建议（给未来 LLM 的简要指引）

- 每个 Markdown 文件头部都有 Frontmatter：`source`（原始官方链接）、`title`、`breadcrumb`。  
  可用这些字段做语义检索或定位来源。
- 目录结构基本与官方文档路径一致，`index.md` 通常是该目录的入口页。  
  若不确定关键词，先从 `index.md` 进入，再顺着目录展开。

## 如何搜索（rg 快速定位）

```bash
# 按关键词全文搜索
rg "支付|交易|订单" docs/

# 仅搜索某一类文档（如组件）
rg "Button|button" docs/component/

# 查找某个 API（如 wx.request）
rg "wx\\.request" docs/api/ docs/reference/

# 只看标题或面包屑（Frontmatter）
rg "^title:|^breadcrumb:" docs/
```
