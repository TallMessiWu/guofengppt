# guofengppt

一个面向 Codex 的通用中国风演示文稿 Skill。它把任意主题组织成可离线打开的横向单页 HTML 演示，以暖宣纸、宫墙红、鎏金、石青石绿、宋体与书法字构成稳定的东方视觉系统。

产品发布、方案提案、商业汇报、课程培训、学术研究、技术架构、品牌故事、文化分享、作品集与阶段总结，都可以根据内容选择对应的叙事结构和页面布局。

![guofengppt layout preview](docs/preview.png)

## 特性

- 通用叙事：内置观点演讲、产品发布、方案提案、课程培训、学术/技术报告、品牌/文化故事、阶段总结 7 类预设。
- 20 种布局：覆盖封面、幕封、数据、时间线、案例、观点、对比、流程、主视觉、图片墙、架构、教学模块与图表分析。
- 稳定视觉：暖宣纸与宫墙红明暗场、描金双线框、回纹、月轮、山水、梅竹、印章等元素受统一规则约束。
- 原始祥云：保留参考设计中的完整矢量祥云、错行平铺和浅/深页染色，不以通用云朵或简化波浪线替代。
- 单文件交付：默认生成一个可直接打开的 `index.html`，支持键盘、滚轮、触摸翻页、ESC 索引和低功耗模式。
- 离线可读：网络字体和图标加载失败时仍保留系统字体 fallback 与完整正文。
- 可验证：提供脚手架和静态校验脚本，检查布局登记、色板、明暗节奏、资源路径和交互钩子。

## 安装

### Codex

在 PowerShell 中将仓库克隆到全局 Skills 目录：

```powershell
git clone https://github.com/TallMessiWu/guofengppt.git "$env:USERPROFILE\.codex\skills\guofengppt"
```

新建一个 Codex 任务后即可调用：

```text
$guofengppt 把这份产品材料做成 10 页国风发布会网页 PPT。
```

也可以直接描述“国风 PPT”“宣纸、宫墙红与鎏金风格演示”等需求，由 Codex 自动匹配本 Skill。

## 快速开始

从模板创建一份演示：

```powershell
node scripts/scaffold-deck.mjs `
  --output "demo\ppt\index.html" `
  --title "演示标题" `
  --label "页脚短题"
```

按 `references/narrative-presets.md` 选择叙事，再从 `references/layouts.md` 的 G01-G20 中组合页面。完成后运行：

```powershell
node scripts/validate-deck.mjs "demo\ppt\index.html"
```

## 视觉语言

核心不是给普通商务模板贴上传统纹样，而是同时守住四层规则：

1. 暖宣纸与宫墙红构成明暗场，朱砂和鎏金负责强调。
2. 宋体、书法字、黑体和等宽字体承担不同信息角色。
3. 描金框景、回纹、月轮、山水、梅竹和印章保持克制且具有语义。
4. 页面节奏由内容任务驱动，不把所有主题塞进同一种卡片网格。

详细规范见 `references/style-guide.md`，页面骨架见 `references/layouts.md`。

## 项目结构

```text
guofengppt/
├── SKILL.md
├── agents/openai.yaml
├── assets/template.html
├── scripts/
│   ├── scaffold-deck.mjs
│   └── validate-deck.mjs
├── references/
│   ├── narrative-presets.md
│   ├── layouts.md
│   ├── style-guide.md
│   ├── checklist.md
│   └── source-analysis.md
├── evals/evals.json
└── docs/preview.png
```

## 灵感来源与致谢

本项目在“将网页 PPT 封装为可复用 AI Skill”的思路、模板化工作流以及横向单 HTML 演示体验上，受到歸藏创建与维护的 [guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill) 启发。感谢歸藏对相关设计与工作流的公开分享。

`guofengppt` 是一个聚焦中国风视觉语言的独立项目，与 `guizang-ppt-skill` 不存在官方隶属或合作关系。

## 开发与验证

验证 Skill 目录结构：

```powershell
python -X utf8 "$env:USERPROFILE\.codex\skills\.system\skill-creator\scripts\quick_validate.py" .
```

验证模板生成结果：

```powershell
node scripts/scaffold-deck.mjs --output "tmp\index.html" --title "Smoke Test" --label "TEST"
node scripts/validate-deck.mjs "tmp\index.html"
```
