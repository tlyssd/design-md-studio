# spec-studio-mcp

把「规范工作室」导出的 `DESIGN.md` 交给 AI 编程助手（Cursor / Claude Code / WorkBuddy 等）读取和校验。
走 MCP 标准协议（stdio），三个工具 + 一个资源：

| 名字 | 做什么 | 什么时候用 |
|---|---|---|
| `get_design_md` | 返回 DESIGN.md 全文 | 要知道「为什么这么定」、引用规范原文 |
| `get_tokens` | 返回解析后的 token（colors / typography / rounded / spacing / motion / components）；可传 `section` 只取一组 | 写界面时查色值、字阶、圆角、间距 |
| `lint` | 跑官方 `@google/design.md` 的规则，返回 `summary`（errors / warnings / infos）与逐条 `findings` | 改完规范或生成代码前做校验 |
| 资源 `spec-studio://design.md` | 同上全文，走 resources 协议 | 客户端偏好 resources 时 |

## 用法

```bash
cd mcp
npm install        # 依赖：@modelcontextprotocol/sdk、@google/design.md、zod
node server.mjs    # 单独跑会等待 stdio 输入，一般由客户端拉起
node smoke.mjs     # 冒烟测试（真实 MCP 客户端连上服务器，逐个调工具）
```

## 接进 AI 编程助手

把从「规范工作室」导出的 `DESIGN.md` 放到项目根目录，然后在 MCP 配置里加：

```json
{
  "mcpServers": {
    "spec-studio": {
      "command": "node",
      "args": ["/绝对路径/mcp/server.mjs"]
    }
  }
}
```

`args` 里的路径按你本地放的位置改。

## DESIGN.md 从哪来

查找顺序（越靠前越优先）：

1. 命令行 `--file /path/to/DESIGN.md`
2. 环境变量 `SPEC_STUDIO_DESIGN_MD`
3. 当前工作目录的 `DESIGN.md`（即客户端所在的项目）
4. 本仓库根目录的 `DESIGN.md`（示例）

找不到时工具会返回一段中文报错，告诉你去哪导出。

## 注意

- `lint` 用的是官方 `@google/design.md@0.5.0` 的 `lint()`，与 `npx @google/design.md lint DESIGN.md` 出的 `summary`/`findings` 一致；不是页面里那套浏览器复刻版。
- 工具只读，不改文件；不带 `readOnlyHint` 之外的副作用。
- stdio 模式下 stdout 只能走协议消息，调试信息一律打到 stderr。
