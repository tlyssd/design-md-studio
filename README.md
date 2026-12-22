# Design MD Studio · 规范工作室

把品牌素材（粘贴文案 / 选行业与场景 / 输一个主色）**推导成一整套 UI 设计规范**，再导出给 AI 编程助手用。

纯前端单文件 HTML，双击打开即用；数据不上传，无构建步骤、无 CDN 依赖。
后面补了一个本地 MCP server，让 Cursor / Claude Code / WorkBuddy 这类助手直接读规范、跑官方校验。

**在线看**：`index.html`（本地打开）→ 进「规范工作室」

> 仓库：`tlyssd/design-md-studio`（原名 spec-studio，GitHub 旧链接会自动重定向）

<img src="docs/screenshots/home.png" alt="首页" width="100%">

---

## 它能做什么

- **三轴推导**：调性落在「亲和↔理性 / 活力↔沉稳 / 精致↔务实」三个维度，颜色、字阶、字重、圆角、间距、投影、动效全部由这三轴算出来，不是拍脑袋给的。
- **可解释**：每个数值都带「为什么 / 算式」，规范文档里有一张决策记录表。
- **对话修改**：直接说「圆角小一点」「颜色不要太艳」「字阶紧凑一些」，整份规范实时重算，可撤销。
- **活界面**：用当前规范实时渲染 5 个界面（数据看板 / 营销落地页 / 移动端列表 / 表单 / 空状态），改参数立刻跟着变；也可以导入自己的 UI 截图，只换品牌色看效果。
- **深色模式 + 无障碍**：深色是另配的一套色（不是反色）；对比度逐项校验，低于 4.5:1 标红。
- **8 份导出产物**：规范文档（.md）/ tokens.json（W3C DTCG）/ variables.css / tailwind.config.js / figma-variables.json / spec.md / AI-PROMPT.md / **DESIGN.md**。
- **规范体检**：页内按 DESIGN.md 官方 11 条规则逐项检查（引用的 token 能否解析、对比度、孤儿 token、章节顺序…）。
- **MCP server**：`get_design_md` / `get_tokens` / `lint` 三个只读工具，走 stdio。

## 界面截图

**工作台** —— 左边是品牌素材与三轴调性，中间是实时渲染的界面与各面板，右边是对话修改。

<img src="docs/screenshots/ui-case.png" alt="工作台 UI 案例" width="100%">

**色彩体系** —— 11 级品牌色阶、中性色阶、语义色与 60-30-10 配比。

<img src="docs/screenshots/color.png" alt="色彩体系" width="100%">

**规范体检** —— 按 DESIGN.md 官方 11 条规则逐项检查，通过/警告/错误一目了然。

<img src="docs/screenshots/lint.png" alt="规范体检" width="100%">

**导出 DESIGN.md** —— YAML token + 设计理由，面板里直接给出 MCP 接入配置。

<img src="docs/screenshots/export-designmd.png" alt="导出 DESIGN.md" width="100%">

**无障碍检查** —— 对比度逐项校验，低于 4.5:1 标红。

<img src="docs/screenshots/a11y.png" alt="无障碍检查" width="100%">

## 文件结构

```
spec-studio/
├── index.html              # 首页 / 入口（含更新日志、把功能串起来）
├── spec-studio.html        # 主力：对话式规范工作室（单文件，打开这个用）
├── brand-to-spec.html      # 轻量：输入品牌色或描述，快速出一套色彩规范
├── session.html            # 新会话：从首页带参数开一个空白任务
├── spec-generator.html     # 旧版生成器（无对话）
├── spec-demo/              # 一份样例产物（tokens.json、design-spec.md、preview.html…）
├── archive/                # 早期版本存档
├── DESIGN.md               # 样例 DESIGN.md（由规范工作室导出，供 MCP 默认读取）
├── DESIGN.sample.md        # 同一份样例的副本
├── output/                 # 文档交付物（MCP 接入说明 .docx）
├── docs/screenshots/       # README 用的界面截图
└── mcp/                    # 小 MCP server
    ├── server.mjs          # 服务本体（stdio，三个工具 + 一个资源）
    ├── smoke.mjs           # 冒烟测试
    ├── README.md           # MCP 专属说明
    └── package.json
```

`.gitignore` 排除了 `node_modules/`、`*.bak-*`、`.workbuddy/`、`rag-test/`、`.DS_Store`。

## 快速开始

页面类文件不需要安装、不需要起服务，直接用浏览器打开 `index.html` 或 `spec-studio.html` 即可。

只需要 MCP server 时：

```bash
cd mcp
npm install
node smoke.mjs     # 冒烟测试：真实 MCP 客户端连上 server 逐个调工具
```

## 接进 AI 编程助手

把导出的 `DESIGN.md` 放到项目根目录，然后在 MCP 配置里加上：

```json
{
  "mcpServers": {
    "spec-studio": {
      "command": "node",
      "args": ["/绝对路径/spec-studio/mcp/server.mjs"]
    }
  }
}
```

- **Cursor**：项目根 `.cursor/mcp.json` 或全局 `~/.cursor/mcp.json`
- **Claude Code**：`claude mcp add spec-studio -- node /绝对路径/mcp/server.mjs`
- **WorkBuddy**：设置 → MCP / 连接器，或写进 `~/.workbuddy/mcp.json`

`DESIGN.md` 查找顺序：`--file` 参数 → 环境变量 `SPEC_STUDIO_DESIGN_MD` → 当前工作目录的 `DESIGN.md` → 本仓库根目录的 `DESIGN.md`。找不到会返回中文提示。

三个工具：

| 工具 | 作用 |
|---|---|
| `get_design_md` | 返回 DESIGN.md 全文 |
| `get_tokens` | 返回解析后的 token（colors / typography / rounded / spacing / motion / components），可传 `section` 只取一组 |
| `lint` | 调官方 `@google/design.md` 的 `lint()`，返回 summary 与逐条 findings |

详细的接入文档见 `output/规范工作室-MCP接入说明.docx`。

## 技术说明

- **纯前端**：没有 fetch / XHR，没有外部库；色彩在 OKLCH 空间里算（色阶用感知均匀的亮度分布），对比度按 WCAG 相对亮度。
- **DESIGN.md 格式**：遵循 Google Labs 开源的 [design.md](https://github.com/google-labs-code/design.md)（alpha 0.1.0，Apache-2.0），顶层 YAML front matter（colors / typography / rounded / spacing / motion / components）+ 规范章节的 Markdown 正文。
- **lint 有两份实现**：网页里的「规范体检」在浏览器里复刻了官方 11 条规则；MCP 的 `lint` 直接调官方包 `@google/design.md@0.5.0` 的 `lint()`，与命令行 `npx @google/design.md lint DESIGN.md` 结果一致。导出文件丢进 CLI 同样能过。
- **两个格式坑**（拿 CLI 实测出来的）：数字或带连字符的 key 必须加引号；`orphaned-tokens` 会给没人引用的颜色报警告，所以 YAML 的 colors 只放被组件引用到的色。
- **已验证**：44 个组合（11 行业 × 4 场景）生成的 DESIGN.md 全部 0 errors / 0 warnings；MCP 冒烟 7 项全过；与官方 CLI 的 lint 结果一致。

## 许可

个人项目，见仓库设置。DESIGN.md 格式的版权归 Google Labs（Apache-2.0）。
