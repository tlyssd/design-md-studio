#!/usr/bin/env node
/* 冒烟测试：起一个真实的 MCP 客户端，连上本目录的 server.mjs，逐个调三个工具。
   跑法：cd mcp && node smoke.mjs
   用途：改完 server.mjs 后确认协议、schema、返回结构都没坏。 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const server = path.join(__dirname, 'server.mjs');
const file = process.argv[2] || path.join(__dirname, '..', 'DESIGN.md');

const transport = new StdioClientTransport({
  command: 'node',
  args: [server, '--file', file],
  stderr: 'pipe',
});
const client = new Client({ name: 'spec-studio-smoke', version: '0.0.1' });
await client.connect(transport);

let failed = 0;
const check = (name, cond, extra = '') => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra ? '  ' + extra : ''}`);
  if (!cond) failed++;
};

const tools = await client.listTools();
const names = tools.tools.map(t => t.name).sort();
check('列出 3 个工具', names.join(',') === 'get_design_md,get_tokens,lint', names.join(','));

let r = await client.callTool({ name: 'get_tokens', arguments: {} });
const tok = JSON.parse(r.content[0].text).tokens;
check('get_tokens 返回 6 组', Object.keys(tok).length === 6, Object.keys(tok).join(','));
check('颜色是 hex 字符串', /^#[0-9A-Fa-f]{6}$/.test(tok.colors.primary), tok.colors.primary);
check('圆角是 px 字符串', /^\d+px$/.test(tok.rounded.md), tok.rounded.md);

r = await client.callTool({ name: 'get_tokens', arguments: { section: 'colors' } });
const only = JSON.parse(r.content[0].text).tokens;
check('section 只返回一组', Object.keys(only).join() === 'colors');

r = await client.callTool({ name: 'lint', arguments: {} });
const lr = JSON.parse(r.content[0].text);
check('lint 返回 summary/findings', !!lr.summary && Array.isArray(lr.findings), JSON.stringify(lr.summary));

r = await client.callTool({ name: 'get_design_md', arguments: {} });
check('get_design_md 是 YAML front matter 开头', r.content[0].text.startsWith('---\nversion:'));

await client.close();
console.log(failed ? `\n${failed} 项失败` : '\n全部通过');
process.exit(failed ? 1 : 0);
