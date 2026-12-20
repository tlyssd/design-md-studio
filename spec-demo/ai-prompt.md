# 设计约束（给 AI 编程助手）

生成界面代码时必须遵守。不要自行发明颜色、字号、间距。

> 行业 **金融 · 财税**　场景 **数据看板**　主色 #0E6F83　字阶 1.234

## 颜色

只使用 CSS 变量，禁止硬编码十六进制。

```css
var(--bg-canvas)   /* #F6F7F7 */
var(--bg-surface)   /* #FFFFFF */
var(--bg-subtle)   /* #ECEEEF */
var(--bg-inverse)   /* #2A2D2E */
var(--text-primary)   /* #2A2D2E */
var(--text-secondary)   /* #4B5052 */
var(--text-tertiary)   /* #606667 */
var(--text-inverse)   /* #FFFFFF */
var(--text-brand)   /* #095969 */
var(--border-default)   /* #DBDEDF */
var(--border-strong)   /* #AEB3B4 */
var(--border-brand)   /* #58A3B6 */
var(--action-primary)   /* #0E6F83 */
var(--action-primary-hover)   /* #095969 */
var(--action-primary-on)   /* #FFFFFF */
var(--focus-ring)   /* #58A3B6 */
```

品牌色阶：`--brand-50` … `--brand-950`（500 级为 #14879E）
中性色阶：`--neutral-50` … `--neutral-950`

## 字号

```
--font-xs-size: 11px; line-height: 1.51; letter-spacing: 0em; font-weight: 400;
--font-sm-size: 12px; line-height: 1.56; letter-spacing: 0em; font-weight: 400;
--font-base-size: 13px; line-height: 1.56; letter-spacing: 0em; font-weight: 400;
--font-lg-size: 14px; line-height: 1.56; letter-spacing: 0em; font-weight: 400;
--font-xl-size: 16px; line-height: 1.29; letter-spacing: -0.012em; font-weight: 600;
--font-2xl-size: 20px; line-height: 1.29; letter-spacing: -0.012em; font-weight: 600;
--font-3xl-size: 24px; line-height: 1.15; letter-spacing: -0.022em; font-weight: 600;
--font-4xl-size: 30px; line-height: 1.15; letter-spacing: -0.022em; font-weight: 600;
--font-5xl-size: 37px; line-height: 1.15; letter-spacing: -0.022em; font-weight: 600;
```

## 间距

只能使用以下值（px）：

0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80

**禁止其他数值。**

## 圆角

- `none`: 0px
- `xs`: 5px
- `sm`: 8px
- `md`: 12px
- `lg`: 18px
- `xl`: 25px
- `full`: 9999px

## 动效

- instant: 90ms cubic-bezier(0.4,0,1,1) — 状态切换、hover
- fast: 158ms cubic-bezier(0.2,0,0.2,1) — 按钮反馈、开关
- base: 248ms cubic-bezier(0.2,0.8,0.3,1) — 展开收起、弹窗
- slow: 383ms cubic-bezier(0.16,1,0.3,1) — 页面转场

## 禁止事项

- 不硬编码颜色
- 不使用表外间距
- 不在组件里直接引用 `brand.xxx`，只引用 alias 层
- 不在品牌色底上叠语义色
- 图标按钮不要用 `radius.md`，改用 `radius.sm`

## 深色模式

**不要用 `filter: invert()` 或简单反色实现。** 必须用下面这套独立配色：

```css
@media (prefers-color-scheme: dark) {
  :root {
    --bg-canvas: #101314;
    --bg-surface: #181D1F;
    --text-primary: #ECF1F3;
    --text-secondary: #B0BABD;
    --border-default: #303B3F;
    --action-primary: #58A3B6;
    --action-primary-on: #191721;
  }
}
```

- 深色下表面层级**越靠前越亮**，与浅色相反
- 文字最高只用 `#ECF1F3`，不要纯白（纯白在暗底会发光刺眼）
- 品牌色在深色下用 400 级 `#58A3B6`，不是 600 级
- 语义色在深色下要提亮，不要沿用浅色值

## 响应式

只在这些断点用媒体查询，不要自造：

- `sm`: ≥640px → 4 栏，沟槽 16px，边距 20px
- `md`: ≥768px → 8 栏，沟槽 20px，边距 24px
- `lg`: ≥1024px → 12 栏，沟槽 24px，边距 32px
- `xl`: ≥1280px → 12 栏，沟槽 24px，边距 40px
- `2xl`: ≥1536px → 12 栏，沟槽 28px，边距 48px

移动优先：默认样式写最小屏，用 `min-width` 向上覆盖。

## 风格参数

- 圆角基准 12px
- 投影强度 0.64（1.0 为中等）
- 栅格 12 栏，沟槽 24px

## 界面结构参考

下面是这套规范下页面的骨架。**结构照这个来，颜色用上面的变量**，不要自己发明布局。

### 后台 / 看板

- 左侧栏宽 132px，深色底（`#2A2D2E`），选中项用品牌主色填充
- 内容区顶部：页面标题（`font-lg`）+ 副标题（`font-xs` 且用 `text-tertiary`）
- 指标卡 3 列等宽，间距 `8px`，卡片用 `bg-surface` + `border-default` + `radius-md`
- 表格：表头用 `#F6F7F7` 底，行高 40px，行间 1px 分隔线
- 状态标签：用语义色的 `subtle` 底 + `text` 字色，**不要用实色底**（满屏会花）

### 营销落地页

- 导航高约 56px，右侧放主 CTA（品牌主色填充，`radius-md`）
- Hero 文字居中，主标题用 `font-4xl`，最大宽 520px，**行高要比正文紧**
- 主 CTA + 次 CTA 并排，主用填充、次用描边（`border-strong`）
- 特性区 3 列，每项 = 图标 + 标题 + 一句说明，**说明只用一行**

### 表单 / 设置

- 左侧二级导航 126px，当前项用 `brand-50` 底 + `brand-700` 字
- 输入框高 32px，`radius-md`，聚焦时边框换品牌主色 + 3px 光晕（`brand-100`）
- 字段标签在输入框**上方**，字号 `font-xs`，字重 600
- 主次按钮间距 8px，主按钮在左

### 移动端

- 单行列表项最小高度 44px（手指可点下限）
- 卡片 `radius-md`，内部小标签 `radius-sm`，**两级圆角形成层次**
- 底部导航固定，当前项用品牌主色，其余用 `text-tertiary`

### 这个行业的用词

品牌名示例：`财税台`　导航：`总览` / `账目` / `客户` / `报表` / `设置`

指标示例：在管账目 1,284 / 待审金额 ¥ 86.9k / 逾期率 2.4%

表格列：`客户` / `金额` / `状态`

一行样例数据：陈记食品 · ¥ 128,400 · 已结算

标题语：让财务工作回到它该有的样子　副题：记账、对账、报税，一个地方全部搞定。不用在五个系统之间来回切换。

标语：专注于为中小企业提供财税服务

特性三项：自动对账 —— 银行流水自动匹配，差异一目了然；一键报税 —— 按地区规则生成申报表，减少返工；多人协作 —— 权限分级，审批留痕

用这套语汇写示例内容，**不要用 Lorem ipsum**，也不要写别的行业的名词。

### 什么不要做

- 不要给所有卡片都加阴影 —— 阴影用来表达层级，不是装饰
- 不要在品牌色底上再叠语义色
- 不要用纯黑 `#000` 做深色底，用 `#2A2D2E`
- 不要把所有圆角都设成同一个值，要分 sm / md / lg 三级
- 不要把间距写成 5px、13px 这种数 —— 说明在随手写
