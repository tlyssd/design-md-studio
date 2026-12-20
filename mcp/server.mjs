#!/usr/bin/env node
/* 规范工作室 · 小 MCP server
   ------------------------------------------------------------
   做什么：把「规范工作室」导出的 DESIGN.md 变成 AI 编程助手能直接调用的三个工具。
     1. get_design_md  读整份 DESIGN.md（Markdown 原文）
     2. get_tokens     读解析后的 token（颜色/字阶/圆角/间距/动效/组件）
     3. lint           跑官方 @google/design.md 的 11 条规则，返回通过/警告/错误

   为什么要单独起一个 Node 进程：页面是纯前端 HTML，AI 助手（Cursor / Claude Code /
   WorkBuddy 等）走的是 MCP 协议（stdio JSON-RPC），需要一个能被它们拉起来的进程。
   解析与校验直接调官方的 @google/design.md/linter，不自己复刻一套，结果与
   `npx @google/design.md lint DESIGN.md` 一致。

   用法（stdio）：
     node mcp/server.mjs
     node mcp/server.mjs --file /path/to/DESIGN.md
   DESIGN.md 查找顺序：--file → 环境变量 SPEC_STUDIO_DESIGN_MD → 当前目录的 DESIGN.md
   → 仓库根目录的 DESIGN.md。 */

import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { lint } from '@google/design.md/linter';
import { z } from 'zod';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/* ---------------- 配置 ---------------- */
function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--file' || argv[i] === '-f') out.file = argv[++i];
  }
  return out;
}
const args = parseArgs(process.argv.slice(2));
/* 解析顺序（越靠前越优先）：
   1. 命令行 --file
   2. 环境变量 SPEC_STUDIO_DESIGN_MD
   3. 当前工作目录（通常是助手所在的项目）里的 DESIGN.md
   4. 仓库根目录的 DESIGN.md（规范工作室导出的示例） */
function defaultCandidates() {
  return [path.resolve(process.cwd(), 'DESIGN.md'), path.resolve(__dirname, '..', 'DESIGN.md')];
}
const DEFAULT_FILE = args.file || process.env.SPEC_STUDIO_DESIGN_MD || defaultCandidates()[0];

function resolveFile(p) {
  if (p) {
    const file = path.resolve(p);
    if (!fs.existsSync(file)) throw missing(file);
    return file;
  }
  if (args.file || process.env.SPEC_STUDIO_DESIGN_MD) {
    const file = path.resolve(DEFAULT_FILE);
    if (!fs.existsSync(file)) throw missing(file);
    return file;
  }
  for (const f of defaultCandidates()) if (fs.existsSync(f)) return f;
  throw missing(defaultCandidates()[0]);
}
function missing(file) {
  return new Error(
    `找不到 ${file}。先在「规范工作室」里导出 DESIGN.md 放到项目里，` +
    `或用环境变量 SPEC_STUDIO_DESIGN_MD、参数 --file 指定路径。`);
}

/* ---------------- 解析成好读的 token ---------------- */
/* @google/design.md 的 designSystem 里全是 Map 与带 type 的解析对象，
   直接 JSON.stringify 会变成 {}。这里拍平成 AI 好读的普通对象。 */
function plain(v) {
  if (v == null) return v;
  if (typeof v !== 'object') return v;
  if (v.type === 'color') return v.hex;
  if (v.type === 'dimension') return v.value + (v.unit || '');
  if (v.type === 'typography') {
    const o = {};
    if (v.fontFamily) o.fontFamily = v.fontFamily;
    if (v.fontSize) o.fontSize = plain(v.fontSize);
    if (v.fontWeight != null) o.fontWeight = v.fontWeight;
    if (v.lineHeight) o.lineHeight = plain(v.lineHeight);
    if (v.letterSpacing) o.letterSpacing = plain(v.letterSpacing);
    if (v.fontFeature) o.fontFeature = v.fontFeature;
    if (v.fontVariation) o.fontVariation = v.fontVariation;
    return o;
  }
  if (v.type === 'motion') {
    return { duration: v.duration, delay: v.delay, timingFunction: v.timingFunction };
  }
  return v;
}
function mapToObj(m) {
  if (!m) return {};
  const o = {};
  for (const [k, v] of m) o[k] = plain(v);
  return o;
}

function readDesign(file) {
  return fs.readFileSync(file, 'utf8');
}

/* 一份 DESIGN.md 只 lint 一次，三个工具共用（同一进程里反复调用不用重读磁盘） */
function analyze(file) {
  const content = readDesign(file);
  let report;
  try {
    report = lint(content);
  } catch (e) {
    throw new Error(`DESIGN.md 解析失败：${e && e.message ? e.message : e}`);
  }
  return { content, report };
}

function tokensOf(ds) {
  const components = {};
  for (const [name, def] of ds.components || []) {
    const props = {};
    for (const [pk, pv] of def.properties || []) props[pk] = plain(pv);
    components[name] = { ...props, _unresolvedRefs: def.unresolvedRefs || [] };
  }
  return {
    colors: mapToObj(ds.colors),
    typography: mapToObj(ds.typography),
    rounded: mapToObj(ds.rounded),
    spacing: mapToObj(ds.spacing),
    motion: mapToObj(ds.motion),
    components,
  };
}

function lintOf(report) {
  return {
    ok: report.summary.errors === 0,
    summary: {
      errors: report.summary.errors,
      warnings: report.summary.warnings,
      infos: report.summary.infos,
    },
    findings: (report.findings || []).map(f => ({
      severity: f.severity,
      rule: f.rule || null,
      path: f.path || null,
      message: f.message,
    })),
    sections: report.sections || [],
  };
}

const text = obj => ({
  content: [{ type: 'text', text: typeof obj === 'string' ? obj : JSON.stringify(obj, null, 2) }],
});

/* ---------------- MCP server ---------------- */
const server = new McpServer(
  { name: 'spec-studio-mcp', version: '0.1.0' },
  {
    instructions:
      '规范工作室导出的 DESIGN.md 是这套 UI 的唯一真源。写界面前先调 get_tokens 或 ' +
      'get_design_md：颜色只用 tokens 里定义的值，间距只用 spacing 的档位，圆角只用 ' +
      'rounded 的档位；改完再调 lint 确认没有 broken-ref / contrast 之类的问题。',
  },
);

server.registerTool(
  'get_design_md',
  {
    title: '读取 DESIGN.md 原文',
    description:
      '返回整套 UI 设计规范的 DESIGN.md 全文（YAML token + 设计理由 + 约束检查）。' +
      '想知道「为什么这么定」或要引用规范原文时用它。',
    inputSchema: {},
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  async () => {
    const file = resolveFile();
    return text(readDesign(file));
  },
);

server.registerTool(
  'get_tokens',
  {
    title: '读取设计 token',
    description:
      '返回从 DESIGN.md 解析出的 token：colors（颜色）、typography（字阶）、rounded（圆角）、' +
      'spacing（间距）、motion（动效）、components（组件样式）。只写 UI 时用这个，比读全文省 token。' +
      '可用 section 只取一组，例如 section="colors"。',
    inputSchema: {
      section: z
        .enum(['all', 'colors', 'typography', 'rounded', 'spacing', 'motion', 'components'])
        .optional()
        .describe('只返回某一组 token，默认 all 全部返回'),
    },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  async ({ section }) => {
    const file = resolveFile();
    const { report } = analyze(file);
    const ds = report.designSystem;
    let tokens = tokensOf(ds);
    if (section && section !== 'all') {
      tokens = { [section]: tokens[section] };
    }
    return text({ file, tokens });
  },
);

server.registerTool(
  'lint',
  {
    title: '校验 DESIGN.md',
    description:
      '用官方 @google/design.md 的规则检查 DESIGN.md：broken-ref、missing-primary、' +
      'contrast-ratio、orphaned-tokens、section-order 等。返回 summary（errors / warnings / infos）' +
      '与逐条 findings。errors 大于 0 说明这份规范不能直接用。',
    inputSchema: {},
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  async () => {
    const file = resolveFile();
    const { report } = analyze(file);
    return text({ file, ...lintOf(report) });
  },
);

/* 资源形式也挂一份：有些客户端更习惯用 resources 读文件 */
server.registerResource(
  'design-md',
  'spec-studio://design.md',
  {
    title: 'DESIGN.md',
    description: '规范工作室导出的 DESIGN.md 全文',
    mimeType: 'text/markdown',
  },
  async uri => {
    const file = resolveFile();
    return { contents: [{ uri: uri.href, mimeType: 'text/markdown', text: readDesign(file) }] };
  },
);

/* ---------------- 启动 ---------------- */
async function main() {
  /* stdio 下 stdout 只能走协议消息，任何调试输出都必须去 stderr */
  let shown;
  try { shown = resolveFile(); } catch { shown = `（未找到，调用工具时会报错）候选：${defaultCandidates().join(' 或 ')}`; }
  process.stderr.write(`[spec-studio-mcp] DESIGN.md: ${shown}\n`);
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(err => {
  process.stderr.write(`[spec-studio-mcp] 启动失败: ${err && err.stack ? err.stack : err}\n`);
  process.exit(1);
});
