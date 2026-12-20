---
version: alpha
name: "母婴 设计系统"
description: "由品牌素材推导的 UI 规范 · 官网落地页 · 色相 24°"
colors:
  "primary": "#BB5653"
  "secondary": "#EC938D"
  "tertiary": "#7B3130"
  "primary-hover": "#9B413F"
  "primary-subtle": "#FDF2F1"
  "primary-text": "#9B413F"
  "on-primary": "#FFFFFF"
  "neutral": "#F9F6F6"
  "surface": "#FFFFFF"
  "on-surface": "#322A2A"
  "outline": "#BAAFAE"
  "outline-variant": "#E2DCDB"
  "error": "#D83834"
  "on-error": "#FFFFFF"
  "error-subtle": "#FCF0EF"
  "error-text": "#922F29"
typography:
  "xs":
    fontFamily: 'PingFang SC, -apple-system, "Microsoft YaHei", sans-serif'
    fontSize: 11px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  "sm":
    fontFamily: 'PingFang SC, -apple-system, "Microsoft YaHei", sans-serif'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  "base":
    fontFamily: 'PingFang SC, -apple-system, "Microsoft YaHei", sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  "lg":
    fontFamily: 'PingFang SC, -apple-system, "Microsoft YaHei", sans-serif'
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  "xl":
    fontFamily: 'PingFang SC, -apple-system, "Microsoft YaHei", sans-serif'
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.28
    letterSpacing: "-0.012em"
  "2xl":
    fontFamily: 'PingFang SC, -apple-system, "Microsoft YaHei", sans-serif'
    fontSize: 27px
    fontWeight: 600
    lineHeight: 1.28
    letterSpacing: "-0.012em"
  "3xl":
    fontFamily: 'PingFang SC, -apple-system, "Microsoft YaHei", sans-serif'
    fontSize: 36px
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: "-0.022em"
  "4xl":
    fontFamily: 'PingFang SC, -apple-system, "Microsoft YaHei", sans-serif'
    fontSize: 46px
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: "-0.022em"
  "5xl":
    fontFamily: 'PingFang SC, -apple-system, "Microsoft YaHei", sans-serif'
    fontSize: 61px
    fontWeight: 600
    lineHeight: 1.14
    letterSpacing: "-0.022em"
rounded:
  none: 0px
  xs: 6px
  sm: 10px
  md: 14px
  lg: 21px
  xl: 29px
  full: 9999px
spacing:
  "0": 0px
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 20px
  "6": 28px
  "8": 36px
  "10": 48px
  "12": 60px
  "16": 80px
  "20": 96px
motion:
  instant:
    duration: 70ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.4,0,1,1)"
  fast:
    duration: 122ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.2,0,0.2,1)"
  base:
    duration: 192ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.2,0.8,0.3,1)"
  slow:
    duration: 297ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.16,1,0.3,1)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.2}"
    height: 40px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
    typography: "{typography.sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.2}"
    height: 40px
  button-secondary:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary-text}"
    typography: "{typography.sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.2}"
    height: 40px
  button-danger:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
    typography: "{typography.sm}"
    rounded: "{rounded.md}"
    padding: "{spacing.2}"
    height: 40px
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.base}"
    rounded: "{rounded.md}"
    padding: "{spacing.2}"
    height: 36px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.base}"
    rounded: "{rounded.lg}"
    padding: "{spacing.4}"
  badge-danger:
    backgroundColor: "{colors.error-subtle}"
    textColor: "{colors.error-text}"
    typography: "{typography.xs}"
    rounded: "{rounded.full}"
    padding: "{spacing.1}"
  page:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.base}"
---
# 母婴 · 亲子 · 设计规范

> 由品牌素材推导 · 场景 官网落地页 · 2026/12/20

## Overview

品牌调性落在三个维度上：**强亲和**、**偏活力**、**中性**。主色色相 24°（朱红），彩度 0.137，正文基准 16px，圆角基准 14px。

下面所有 token 都是这三个维度推导出来的，不是拍脑袋定的。改任何一个，整套会联动。

## Colors

主色 **#BB5653**，同一色相派生 11 级。浅色底用 surface / neutral，正文用 on-surface，主操作只用 primary。

### 品牌色阶

| 级别 | 色值 | 用途 |
|---|---|---|
| 50 | `#FDF2F1` | 浅底、标签背景 |
| 100 | `#FEE5E3` | 悬停、次级区域 |
| 200 | `#FACFCB` | 分割线、边框 |
| 300 | `#F4B4AF` | 禁用态、插图辅助 |
| 400 | `#EC938D` | 图标、焦点环 |
| 500 | `#DA6D69` | 品牌标准色（辅助） |
| 600 | `#BB5653` | 主按钮、链接、强调 |
| 700 | `#9B413F` | 按钮悬停、按下 |
| 800 | `#7B3130` | 深色标题 |
| 900 | `#602423` | 深色背景 |
| 950 | `#481717` | 极深背景、正文 |

### 中性色阶

| 级别 | 色值 | 用途 |
|---|---|---|
| 50 | `#F9F6F6` | 页面背景 |
| 100 | `#F1EDEC` | 次级表面 |
| 200 | `#E2DCDB` | 边框 |
| 300 | `#D0C7C6` | 禁用边框 |
| 400 | `#BAAFAE` | 强边框、图标 |
| 500 | `#9F9291` | 辅助文字 |
| 600 | `#877978` | 次要文字 |
| 700 | `#6E6160` | 深色次文字 |
| 800 | `#584C4B` | 深色正文 |
| 900 | `#443A3A` | 深色标题 |
| 950 | `#322A2A` | 正文、深色底 |

### 功能色

| 语义 | 实色 | 浅底 | 文字 |
|---|---|---|---|
| 成功 | `#1E934F` | `#E3FBE8` | `#006832` |
| 警告 | `#A17217` | `#FCF2E3` | `#724E00` |
| 危险 | `#D83834` | `#FCF0EF` | `#922F29` |
| 信息 | `#D8383E` | `#FCF0EF` | `#922E2F` |

### 用色比例（60-30-10）

- **60%** 中性底 `#F1EDEC` —— 页面背景、大面积容器
- **30%** 品牌主色 `#BB5653` —— 主按钮、导航、强调区
- **10%** 语义点缀 `#D8383E` —— 状态、图标、提示

### 深色模式

深色是独立配的一套色，不是把浅色反转。表面层级「越靠前越亮」，与浅色相反。

| 层级 | 色值 | 层级 | 色值 |
|---|---|---|---|
| 画布 | `#1A100F` | 主文字 | `#F4EFEE` |
| 卡片 | `#261918` | 次要文字 | `#C0B5B4` |
| 浮层 | `#322221` | 辅助文字 | `#8F8483` |
| 凹陷 | `#100908` | 禁用 | `#625958` |

深色主色 **#EC938D**（提亮一档），按钮文字 `#191721`，悬停 `#F4B4AF`。

## Typography

正文基准 **16px**，层级比值 **1.305**。YAML 里的 token 名与下表同级。

| token | 字号 | 行高 | 字距 | 字重 | 用在哪 |
|---|---|---|---|---|---|
| xs | 11px | 1.5 | 0em | 400 | 辅助说明、时间戳 |
| sm | 12px | 1.55 | 0em | 400 | 标签、按钮、表格 |
| base | 16px | 1.55 | 0em | 400 | 正文 |
| lg | 18px | 1.55 | 0em | 400 | 小标题、卡片标题 |
| xl | 21px | 1.28 | -0.012em | 600 | 区块标题 |
| 2xl | 27px | 1.28 | -0.012em | 600 | 页面标题 |
| 3xl | 36px | 1.14 | -0.022em | 600 | 大标题 |
| 4xl | 46px | 1.14 | -0.022em | 600 | 封面标题 |
| 5xl | 61px | 1.14 | -0.022em | 600 | 宣传大字 |

规则：正文不小于 11px；从 18px 起用 600 字重；36px 以上收紧字距。

## Layout

间距基准 **4px**，所有间距必须是 4 的倍数。栅格 12 栏，沟槽 24px，最宽 1200px。

| 间距 | 值 | 间距 | 值 | 间距 | 值 | 间距 | 值 |
|---|---|---|---|---|---|---|---|
| 0 | 0px | 1 | 4px | 2 | 8px | 3 | 12px |
| 4 | 16px | 5 | 20px | 6 | 28px | 8 | 36px |
| 10 | 48px | 12 | 60px | 16 | 80px | 20 | 96px |

### 响应式断点

移动优先，用 `min-width` 向上覆盖。

| 断点 | 最小宽度 | 栏数 | 沟槽 | 边距 |
|---|---|---|---|---|
| sm | 640px | 4 | 16px | 20px |
| md | 768px | 8 | 20px | 24px |
| lg | 1024px | 12 | 24px | 32px |
| xl | 1280px | 12 | 24px | 40px |
| 2xl | 1536px | 12 | 28px | 48px |

## Elevation & Depth

阴影强度系数 **1.00**（1.0 为中等）。阴影用来表达层级，不是装饰。

| 档 | 值 |
|---|---|
| xs | `0 1px 3px rgba(50,42,42,0.045)` |
| sm | `0 2px 5px rgba(50,42,42,0.06)` |
| md | `0 5px 13px rgba(50,42,42,0.085)` |
| lg | `0 9px 23px rgba(50,42,42,0.1)` |
| xl | `0 15px 38px rgba(50,42,42,0.13)` |

## Shapes

圆角基准 **14px**。

| 档 | 值 |
|---|---|
| none | 0px |
| xs | 6px |
| sm | 10px |
| md | 14px |
| lg | 21px |
| xl | 29px |
| full | 9999px |

## Motion & Micro-interaction

| 档 | 时长 | 缓动 | 用途 |
|---|---|---|---|
| instant | 70ms | `cubic-bezier(0.4,0,1,1)` | 状态切换、hover |
| fast | 122ms | `cubic-bezier(0.2,0,0.2,1)` | 按钮反馈、开关 |
| base | 192ms | `cubic-bezier(0.2,0.8,0.3,1)` | 展开收起、弹窗 |
| slow | 297ms | `cubic-bezier(0.16,1,0.3,1)` | 页面转场 |

## Voice & Content Strategy

这个行业的示例语汇（别写 Lorem ipsum，也别借用别的行业的名词）：

- 品牌名示例：小芽
- 导航：总览 / 商品 / 订单 / 会员 / 设置
- 指标：本月订单 / 复购率 / 好评率

文案直接说结论，不用感叹号和营销词。错误提示写「发生了什么 + 怎么办」，不写「出错了」。

## Components

| 组件 | 底色 | 文字 | 圆角 | 内边距 | 说明 |
|---|---|---|---|---|---|
| button-primary | primary | on-primary | md | 8px | 主操作，一屏只放一个 |
| button-primary-hover | primary-hover | on-primary | md | 8px | 主按钮悬停态 |
| button-secondary | primary-subtle | primary-text | md | 8px | 次操作，与主按钮并排时放右 |
| button-danger | error | on-error | md | 8px | 删除、不可撤销操作 |
| input | surface | on-surface | md | 8px | 高 36px；聚焦时描边换主色 + 3px 光晕 |
| card | surface | on-surface | lg | 16px | 容器；不要给所有卡片都加阴影 |
| badge-danger | error-subtle | error-text | full | 4px | 状态标签；不要用实色底 |
| page | neutral | on-surface | — | 16px | 页面级容器，用中性浅底 |

## Do's and Don'ts

- 小尺寸图标按钮不要沿用大圆角，改用 radius.sm
- 不要拿 brand.600 直接当正文字色，正文一律用 text-primary
- brand.400 对比不足，不要用于需要辨认的图形或文字
- 组件不要直接引用 brand 原始色阶，只引用 alias 别名层
- 不要混入规范以外的数值（间距出现 5px、13px 说明有人在随手写）
- 不要在品牌色背景上再叠一层功能色
- 深色模式不要用 `filter: invert()`，要用上面的独立配色
- 不要用纯白 `#FFFFFF` 作深色底，用 `#1A100F`
- 正文对比度不得低于 4.5:1；三份关键配色实测见下面的「约束检查」

## 决策记录

每条都写了结论和为什么；算式默认折叠在这里，方便复核。

| 决策 | 结论 | 为什么 | 算式 |
|---|---|---|---|
| 主色 | 朱红（色相 24°），偏暖 | 母婴这个行业，粉调偏暖传递温柔。你的素材读出来是「偏暖」的倾向，所以从行业基准 350° 朝暖的方向挪了 34°。 | 350° +34° = 24° |
| 饱和度 | 适中（彩度 0.137） | 你的文案偏活力，饱和度跟着提上去，品牌色才够有存在感。 | 0.115 × 1.19 = 0.137 |
| 明度 | 色阶整体压暗了一点 | 这套颜色天生偏亮。如果按它最鲜艳的位置取色，主按钮上的白字只有 4.30:1 —— 达不到 4.5 的可读底线，用户会看不清按钮上写的什么。所以我把整条色阶往下压了 0.02，让白字能读。代价是颜色没那么跳，但可用性优先。 | 色阶偏移 −0.02，白字对比 4.30 → 4.60 |
| 字号层级 | 层级适中 | 最大标题是正文的 3.8 倍，既不跳跃也不平淡，是通用场景最稳的选择。 | 比值 1.305，相邻两级差 30% |
| 圆角 | 偏圆润（基准 14px） | 大圆角看起更亲和、更"软"，适合面向普通消费者的产品。但小尺寸的图标按钮上别用，会显得笨重。 | 行业基准 15px，精致轴与活力轴共同调整 -1.4 |
| 深色模式 | 独立配了一套色，不是把浅色反过来 | 直接反色是最常见的错法：色相会歪、饱和度会爆，看起来很廉价。深色的表面层级也是反的 —— 越靠前的卡片越亮，而浅色下是越靠前越白。另外纯白字压在暗底上会"发光"刺眼，所以最高只用到接近白而非纯白。 | 语义色在深色下提亮至 L≈0.688，主色改用 400 级 |
| 屏幕适配 | 5 档宽度，从 640px 到 1536px | 桌面从 1024px 起就不再增加栏数了，改成放大左右留白。因为一行字太宽反而难读，超过 75 个字眼睛会累。 | sm≥640→4栏，md≥768→8栏，lg≥1024→12栏，xl≥1280→12栏，2xl≥1536→12栏 |

## 约束检查

改完任何一个 token 都要重跑。以下为当前版本的实测值：

| 检查项 | 实测 | 结果 |
|---|---|---|
| 主文字对比度 | #322A2A 于白底 14.00:1（需 ≥4.5） | 通过 |
| 次要文字对比度 | #877978 于白底 4.17:1，长段落慎用 | 警告 |
| 品牌主色对比度 | #BB5653 于白底 4.60:1，可作链接色 | 通过 |
| 按钮文字对比度 | 白字于 #BB5653，4.60:1 | 通过 |
| 色阶可分辨度 | 最接近 900/950，亮度差 0.018 | 通过 |
| 字阶比值 | 当前 1.305 | 通过 |
| 间距基准 | 12 个值均为 4 的倍数 | 通过 |
| 语义色可读性 | 四组均达标 | 通过 |
| 深色·主文字 | #F4EFEE 于 #1A100F，16.38:1 | 通过 |
| 深色·次文字 | #C0B5B4 于 #261918，8.51:1 | 通过 |
| 深色·主按钮 | 按钮文字于 #EC938D，7.69:1 | 通过 |
| 深色·描边可见度 | #413635 于 #261918，1.46:1（≥1.2 才能看出边界） | 通过 |
| 深色·语义色 | 四组在淡底上均达 4.5:1 | 通过 |

> 校验方式：`npx @google/design.md lint DESIGN.md`。结构错误会返回非零退出码；`lint` 的警告（例如某色未被组件引用）不等于错误，但建议逐条看。
> 本文件按 DESIGN.md alpha 规范生成；YAML 中只列出被组件引用的别名色，完整色阶见上面的表格。
