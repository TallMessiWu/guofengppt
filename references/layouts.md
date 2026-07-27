# Guofeng PPT layout library

所有骨架都与 `assets/template.html` 的类名一致。它们覆盖叙事、商业、教学、研究、技术、品牌与复盘等常见页面任务。复制后只改文案、数据、图标、图片和少量 inline 尺寸，不要为每种题材另起一套页面系统。

## 目录

- G01 封面
- G02 纲要
- G03 数据墙
- G04 章节幕封
- G05 演进时间线
- G06 交付账册
- G07 证据双栏
- G08 单项目案例
- G09 三项方法/协作
- G10 两项改进
- G11 双主线计划
- G12 收束封底
- G13 核心观点 / 引用
- G14 双向对比
- G15 流程 / 管线
- G16 单图主视觉
- G17 图片墙 / 作品集
- G18 架构 / 关系图
- G19 概念 / 教学模块
- G20 图表 / 数据分析
- 公共装饰与图片规则

## 基础规则

- 第一页：`class="slide cover light is-active" data-layout="G01"`。
- 其他页不要带 `is-active`。
- 最后一页：`class="slide dark closing" data-layout="G12"`。
- `data-title` 用于 ESC 目录，应写“章节 · 页面结论”，不是长标题全文。
- 每页至少 3 个 `.rv`；延迟建议 `.06s / .14s / .24s / .34s / .44s`。
- 标题下的笔触使用 `.bru`，一页最多一个。

## G01 · 封面

适合所有题材的正式开场。保持浅宣纸底，月轮置中，山水压底，梅枝偏左，原始双色祥云位于左上，印章偏右。

G01 是特殊布局：从 `assets/template.html` 的示例封面起步，只替换文字，不重建 `.deco`。其中 7KB 的 `<svg class="cloud">` 是原稿资产，必须原样保留；下面骨架为便于阅读省略其长路径，不能把省略注释直接当成成品。

```html
<section class="slide cover light is-active" data-layout="G01" data-title="封面 · [短标题]">
  <div class="deco">
    <svg class="moon" style="width:62vh;height:62vh;left:50%;top:46%;transform:translate(-50%,-50%)" viewBox="0 0 600 600" aria-hidden="true">
      <circle cx="300" cy="300" r="282"/><circle cx="300" cy="300" r="262"/>
    </svg>
    <div class="wash" style="width:30vw;height:30vw;left:-6vw;top:-8vh;background:radial-gradient(circle,rgba(31,111,139,.20),transparent 70%)"></div>
    <svg class="plum" style="width:120px;height:120px;left:7vw;bottom:30vh" viewBox="0 0 120 120" aria-hidden="true">
      <g stroke="#8C2018" stroke-width="1.6" fill="none"><path d="M10 110 C40 80 55 60 70 30"/><path d="M40 78 C50 70 62 70 70 60"/></g>
      <g fill="#B0271E"><circle cx="72" cy="28" r="5"/><circle cx="82" cy="22" r="5"/><circle cx="78" cy="38" r="5"/><circle cx="88" cy="34" r="5"/><circle cx="80" cy="30" r="3" fill="#F3ECDC"/></g>
    </svg>
    <!-- REQUIRED: preserve the complete original <svg class="cloud"> block from assets/template.html here. -->
    <svg class="mountains" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="g01-m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E8E80" stop-opacity=".30"/><stop offset="1" stop-color="#3E8E80" stop-opacity=".05"/></linearGradient><linearGradient id="g01-m2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F6F8B" stop-opacity=".38"/><stop offset="1" stop-color="#1F6F8B" stop-opacity=".06"/></linearGradient></defs>
      <path fill="url(#g01-m1)" stroke="#F6D77E" stroke-width="1.8" stroke-opacity=".7" d="M0 300 C220 200 360 250 560 210 C760 170 900 250 1100 200 C1260 165 1360 220 1440 200 L1440 400 L0 400 Z"/>
      <path fill="url(#g01-m2)" stroke="#FBE7A6" stroke-width="1.5" stroke-opacity=".55" d="M0 340 C200 270 340 320 540 290 C780 255 920 320 1120 285 C1280 258 1380 300 1440 285 L1440 400 L0 400 Z"/>
    </svg>
  </div>
  <div class="wrap">
    <div class="kicker rv">[年份/周期] · [演示类型]</div>
    <div class="brush-accent rv" style="--d:.10s">[4-10 字书法短句]</div>
    <h1 class="title rv ink" style="--d:.18s">[主标题]<br>[第二行]</h1>
    <p class="sub rv" style="--d:.32s">[一句说明主题边界的副标题]</p>
    <div class="meta rv" style="--d:.44s"><span>汇报人 <b>[姓名]</b></span><span>周期 <b>[日期]</b></span><span>方向 <b>[领域]</b></span></div>
  </div>
  <div class="seal-wrap rv" style="--d:.52s"><div class="seal"><span>[二字]</span></div></div>
</section>
```

## G02 · 纲要

四到五个章节。四项时两列；第五项可用 `.ol-wide` 横跨两列。

```html
<section class="slide light" data-layout="G02" data-title="纲要 · [叙事概括]">
  <div class="deco"><div class="wash" style="width:26vw;height:26vw;right:-5vw;bottom:-6vh;background:radial-gradient(circle,rgba(158,31,35,.10),transparent 70%)"></div></div>
  <div class="wrap">
    <div class="kicker rv">CONTENTS · 汇报纲要</div>
    <h2 class="title rv" style="--d:.08s;font-size:clamp(30px,3.6vw,52px);margin-top:1.6vh">[四维回顾，一程展望]</h2>
    <span class="bru rv" style="--d:.16s"><svg viewBox="0 0 220 14"><path d="M3 7 Q110 1 217 6 Q110 12 3 8 Z" fill="currentColor"/></svg></span>
    <div class="outline">
      <div class="ol-item rv" style="--d:.22s"><div class="zh-num">壹</div><div><h3>[章节一]</h3><p>[这一幕回答什么]</p></div></div>
      <div class="ol-item rv" style="--d:.30s"><div class="zh-num">贰</div><div><h3>[章节二]</h3><p>[这一幕回答什么]</p></div></div>
      <div class="ol-item rv" style="--d:.38s"><div class="zh-num">叁</div><div><h3>[章节三]</h3><p>[这一幕回答什么]</p></div></div>
      <div class="ol-item rv" style="--d:.46s"><div class="zh-num">肆</div><div><h3>[章节四]</h3><p>[这一幕回答什么]</p></div></div>
    </div>
  </div>
</section>
```

## G03 · 数据墙

适合 3 或 6 个真实 KPI。推荐深页，把数字变成鎏金视觉主角。

```html
<section class="slide dark" data-layout="G03" data-title="成果概览 · 关键数据">
  <div class="wrap">
    <div class="kicker rv">RESULT · 关键结果</div>
    <h2 class="title rv" style="--d:.08s;font-size:clamp(28px,3.5vw,50px);margin-top:1.5vh">[一句数据结论]</h2>
    <span class="bru rv" style="--d:.14s"><svg viewBox="0 0 220 14"><path d="M3 7 Q110 1 217 6 Q110 12 3 8 Z" fill="currentColor"/></svg></span>
    <div class="kpi-grid">
      <div class="kpi rv" style="--d:.20s"><div class="v">[00]<small>[单位]</small></div><div class="l">[指标说明]</div></div>
      <div class="kpi rv" style="--d:.28s"><div class="v">[00]<small>[单位]</small></div><div class="l">[指标说明]</div></div>
      <div class="kpi rv" style="--d:.36s"><div class="v">[00]<small>[单位]</small></div><div class="l">[指标说明]</div></div>
      <div class="kpi rv" style="--d:.44s"><div class="v">[00]<small>[单位]</small></div><div class="l">[指标说明]</div></div>
      <div class="kpi rv" style="--d:.52s"><div class="v">[00]<small>[单位]</small></div><div class="l">[指标说明]</div></div>
      <div class="kpi rv" style="--d:.60s"><div class="v">[00]<small>[单位]</small></div><div class="l">[指标说明]</div></div>
    </div>
  </div>
</section>
```

## G04 · 章节幕封

章节数字用 `壹/贰/叁/肆/伍`，右侧竖排 4-6 字章题。页面必须是 dark。

```html
<section class="slide dark divider" data-layout="G04" data-title="壹 · [章节名]">
  <div class="deco"><svg class="moon" style="width:54vh;height:54vh;right:9vw;top:50%;transform:translateY(-50%)" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="282"/><circle cx="300" cy="300" r="258"/></svg></div>
  <div class="big">壹</div>
  <div class="vtitle rv" style="--d:.30s">[竖排章题]</div>
  <div class="wrap">
    <div class="idx rv">ACT I · [英文标签]</div>
    <h1 class="title rv" style="--d:.10s">[章节主标题]</h1>
    <span class="bru rv" style="--d:.18s"><svg viewBox="0 0 220 14"><path d="M3 7 Q110 1 217 6 Q110 12 3 8 Z" fill="currentColor"/></svg></span>
    <p class="lead rv" style="--d:.26s">[一句说明这一章要回答的问题]</p>
  </div>
</section>
```

## G05 · 演进时间线

最多五个节点；更长流程拆成两页。

```html
<section class="slide light" data-layout="G05" data-title="演进 · [路线概括]">
  <div class="wrap">
    <div class="kicker rv">EVOLUTION · 路线</div>
    <h2 class="title rv" style="--d:.08s;font-size:clamp(26px,3.2vw,46px);margin-top:1.4vh">[从起点到结果]</h2>
    <span class="bru rv" style="--d:.14s"><svg viewBox="0 0 220 14"><path d="M3 7 Q110 1 217 6 Q110 12 3 8 Z" fill="currentColor"/></svg></span>
    <div class="tl">
      <div class="tl-node rv" style="--d:.20s"><div class="dot"></div><div class="when">[时间]</div><h4>[节点一]</h4><p>[关键变化]</p></div>
      <div class="tl-node rv" style="--d:.28s"><div class="dot"></div><div class="when">[时间]</div><h4>[节点二]</h4><p>[关键变化]</p></div>
      <div class="tl-node hollow rv" style="--d:.36s"><div class="dot"></div><div class="when">[时间]</div><h4>[节点三]</h4><p>[关键变化]</p></div>
      <div class="tl-node rv" style="--d:.44s"><div class="dot"></div><div class="when">[时间]</div><h4>[节点四]</h4><p>[关键变化]</p></div>
      <div class="tl-node rv" style="--d:.52s"><div class="dot"></div><div class="when">[时间]</div><h4>[节点五]</h4><p>[关键变化]</p></div>
    </div>
    <div class="tl-arc rv" style="--d:.60s"><span><b>[起点]</b> → [中间转折]</span><span><b>[终点]</b> → [最终能力]</span></div>
  </div>
</section>
```

## G06 · 交付账册

适合 PR、版本、里程碑、客户交付或项目清单。4-7 行最稳。

```html
<section class="slide light" data-layout="G06" data-title="交付 · [清单概括]">
  <div class="wrap">
    <div class="kicker rv">DELIVERY · 交付账册</div>
    <h2 class="title rv" style="--d:.08s;font-size:clamp(26px,3.2vw,46px);margin-top:1.4vh">[一行总结果]</h2>
    <div class="repohead rv" style="--d:.14s"><span class="badge"><i data-lucide="git-pull-request"></i>[项目/仓库]</span><span>[角色]</span></div>
    <div class="ledger">
      <div class="lg-row rv" style="--d:.20s"><div class="lg-pr">[#001]</div><div class="lg-t">[交付标题]<small>[作用/影响]</small></div><div class="lg-code"><span class="add">+[新增]</span> / <span class="del">-[删除]</span></div><div><span class="pill done"><span class="d"></span>[状态]</span></div></div>
      <div class="lg-row rv" style="--d:.28s"><div class="lg-pr">[#002]</div><div class="lg-t">[交付标题]<small>[作用/影响]</small></div><div class="lg-code">[版本/日期]</div><div><span class="pill done"><span class="d"></span>[状态]</span></div></div>
      <div class="lg-row rv" style="--d:.36s"><div class="lg-pr">[#003]</div><div class="lg-t">[交付标题]<small>[作用/影响]</small></div><div class="lg-code">[版本/日期]</div><div><span class="pill wip"><span class="d"></span>[进行中]</span></div></div>
    </div>
  </div>
</section>
```

## G07 · 证据双栏

左侧说明角色与总量，右侧放 2-4 个重点证据。可以 light/dark 交替使用。

```html
<section class="slide dark" data-layout="G07" data-title="证据 · [贡献概括]">
  <div class="wrap">
    <div class="kicker rv">EVIDENCE · 结果证据</div>
    <div class="repo2">
      <div class="lhs rv" style="--d:.10s"><h3>[项目/职责标题]</h3><p class="role">我负责 <b>[核心范围]</b>，重点解决 [问题]，最终形成 [可复用结果]。</p><div class="big-stat"><div class="v">[00]<small>[指标一]</small></div><div class="v">[00]<small>[指标二]</small></div></div></div>
      <div>
        <div class="prcard rv" style="--d:.20s"><div class="top"><span class="pr">[证据 01]</span><h4>[短标题]</h4></div><p>[行动 + 结果 + 影响，控制在两行]</p></div>
        <div class="prcard rv" style="--d:.30s"><div class="top"><span class="pr">[证据 02]</span><h4>[短标题]</h4></div><p>[行动 + 结果 + 影响，控制在两行]</p></div>
        <div class="prcard rv" style="--d:.40s"><div class="top"><span class="pr">[证据 03]</span><h4>[短标题]</h4></div><p>[行动 + 结果 + 影响，控制在两行]</p></div>
      </div>
    </div>
  </div>
</section>
```

## G08 · 单项目案例

适合讲一个工具、产品、内部项目或方法论。左侧定调，右侧列 3-5 个成果特性。

```html
<section class="slide light" data-layout="G08" data-title="案例 · [项目名]">
  <div class="wrap">
    <div class="kicker rv">CASE · 项目案例</div>
    <div class="proj">
      <div class="head rv" style="--d:.10s"><div class="num">PROJECT · [01]</div><h2>[项目名称]</h2><div class="en"><i data-lucide="box"></i>[一句英文/技术标签]</div><p class="intro">[背景、你承担的角色、为什么值得讲，控制在 3-4 行。]</p><div class="taglist"><span class="hot">[主标签]</span><span>[标签]</span><span>[标签]</span></div></div>
      <div class="feats">
        <div class="feat rv" style="--d:.20s"><div class="fi"><i data-lucide="target"></i></div><div><h5>[成果一]</h5><p>[做法与影响]</p></div></div>
        <div class="feat rv" style="--d:.30s"><div class="fi"><i data-lucide="workflow"></i></div><div><h5>[成果二]</h5><p>[做法与影响]</p></div></div>
        <div class="feat rv" style="--d:.40s"><div class="fi"><i data-lucide="shield-check"></i></div><div><h5>[成果三]</h5><p>[做法与影响]</p></div></div>
        <div class="feat rv" style="--d:.50s"><div class="fi"><i data-lucide="book-open"></i></div><div><h5>[沉淀]</h5><p>[文档、标准、培训或复用范围]</p></div></div>
      </div>
    </div>
  </div>
</section>
```

## G09 · 三项方法/协作

适合三类助力、三个方法、三项能力或三个原则。深页能形成章节后的重点停顿。

```html
<section class="slide dark" data-layout="G09" data-title="方法 · [三项概括]">
  <div class="wrap">
    <div class="kicker rv">METHOD · 三项支点</div>
    <h2 class="title rv" style="--d:.08s;font-size:clamp(24px,3vw,42px);margin-top:1vh">[一句总判断]</h2>
    <span class="bru rv" style="--d:.14s"><svg viewBox="0 0 220 14"><path d="M3 7 Q110 1 217 6 Q110 12 3 8 Z" fill="currentColor"/></svg></span>
    <div class="forces">
      <div class="force rv" style="--d:.22s"><div class="n">一</div><h4>[支点一]</h4><p>[说明] <b>[关键作用]</b></p><div class="em">[标签]</div></div>
      <div class="force rv" style="--d:.34s"><div class="n">二</div><h4>[支点二]</h4><p>[说明] <b>[关键作用]</b></p><div class="em">[标签]</div></div>
      <div class="force rv" style="--d:.46s"><div class="n">三</div><h4>[支点三]</h4><p>[说明] <b>[关键作用]</b></p><div class="em">[标签]</div></div>
    </div>
  </div>
</section>
```

## G10 · 两项改进

每项都必须含“问题 → 原因/影响 → 下一步”，不做纯反思。

```html
<section class="slide light" data-layout="G10" data-title="改进 · [两项计划]">
  <div class="wrap">
    <div class="kicker rv">IMPROVEMENT · 待改进</div>
    <h2 class="title rv" style="--d:.08s;font-size:clamp(24px,3vw,42px);margin-top:1vh">两项不足，两个改进计划</h2>
    <span class="bru rv" style="--d:.14s"><svg viewBox="0 0 220 14"><path d="M3 7 Q110 1 217 6 Q110 12 3 8 Z" fill="currentColor"/></svg></span>
    <div class="improve">
      <div class="imp rv" style="--d:.22s"><div class="big">壹</div><span class="cap">ISSUE · 01</span><h4>[改进项一]</h4><p>[现状与影响]</p><span class="plan">[下一步动作与时间边界]</span></div>
      <div class="imp rv" style="--d:.34s"><div class="big">贰</div><span class="cap">ISSUE · 02</span><h4>[改进项二]</h4><p>[现状与影响]</p><span class="plan">[下一步动作与时间边界]</span></div>
    </div>
  </div>
</section>
```

## G11 · 双主线计划

与 G10 共用两列骨架，但正文改为行动列表，适合项目线 + 成长线、业务线 + 能力线。

```html
<section class="slide light" data-layout="G11" data-title="规划 · [双主线]">
  <div class="wrap">
    <div class="kicker rv">ROADMAP · 下一阶段</div>
    <h2 class="title rv" style="--d:.08s;font-size:clamp(24px,3vw,42px);margin-top:1vh">两条主线，行而不辍</h2>
    <span class="bru rv" style="--d:.14s"><svg viewBox="0 0 220 14"><path d="M3 7 Q110 1 217 6 Q110 12 3 8 Z" fill="currentColor"/></svg></span>
    <div class="improve">
      <div class="imp rv" style="--d:.22s"><div class="big">项</div><span class="cap">PROJECT · 01</span><h4>[项目主线]</h4><ul class="plan-list"><li><b>[动作一]</b>：[结果边界]</li><li><b>[动作二]</b>：[结果边界]</li><li><b>[动作三]</b>：[结果边界]</li></ul></div>
      <div class="imp rv" style="--d:.34s"><div class="big">己</div><span class="cap">GROWTH · 02</span><h4>[成长主线]</h4><ul class="plan-list"><li><b>[动作一]</b>：[结果边界]</li><li><b>[动作二]</b>：[结果边界]</li><li><b>[动作三]</b>：[结果边界]</li></ul></div>
    </div>
  </div>
</section>
```

## G12 · 收束封底

用深宫墙红收束，保留一句主张、2-3 个 takeaway 与印章。

```html
<section class="slide dark closing" data-layout="G12" data-title="结语 · [短句]">
  <div class="deco">
    <svg class="moon" style="width:56vh;height:56vh;left:50%;top:48%;transform:translate(-50%,-50%);opacity:.28" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="282"/><circle cx="300" cy="300" r="258"/></svg>
  </div>
  <div class="wrap">
    <div class="brush-accent rv">[书法收束短句]</div>
    <h1 class="title rv" style="--d:.12s">[最终主张]</h1>
    <div class="next rv" style="--d:.26s"><span><b>[关键词一]</b> [短说明]</span><span>·</span><span><b>[关键词二]</b> [短说明]</span><span>·</span><span><b>[关键词三]</b> [短说明]</span></div>
    <div class="seal-wrap rv" style="--d:.40s"><div class="seal"><span>[敬请<br>指正]</span></div></div>
  </div>
</section>
```

## G13 · 核心观点 / 引用

用于观点演讲的中心命题、研究结论、品牌宣言或需要停顿的一句话。保持高留白，正文不超过 80 个汉字。

```html
<section class="slide dark" data-layout="G13" data-title="观点 · [一句话结论]">
  <div class="deco"><svg class="moon" style="width:44vh;height:44vh;right:5vw;top:8vh;opacity:.22" viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="282"/><circle cx="300" cy="300" r="258"/></svg></div>
  <div class="wrap">
    <div class="kicker rv"><span>[THE THESIS]</span><i></i><em>[壹]</em></div>
    <blockquote class="statement rv" style="--d:.14s">“[一句可以被听众复述的核心观点]”</blockquote>
    <p class="statement-note rv" style="--d:.28s">[用一到两句话解释为什么这句话重要，或标注人物、出处与语境。]</p>
  </div>
</section>
```

## G14 · 双向对比

用于现状/目标、旧方法/新方法、方案 A/B、正例/反例、实验组/基线。两侧必须使用同一比较维度。

```html
<section class="slide light" data-layout="G14" data-title="对比 · [结论]">
  <div class="wrap">
    <div class="kicker rv"><span>[COMPARISON]</span><i></i><em>[贰]</em></div>
    <h2 class="title rv" style="--d:.10s">[对比之后最重要的结论]</h2>
    <div class="compare-grid">
      <article class="compare-col rv" style="--d:.22s"><span class="cap">[BEFORE / OPTION A]</span><h3>[对象一]</h3><ul><li>[同维度事实一]</li><li>[同维度事实二]</li><li>[同维度事实三]</li></ul></article>
      <article class="compare-col is-accent rv" style="--d:.34s"><span class="cap">[AFTER / OPTION B]</span><h3>[对象二]</h3><ul><li>[同维度事实一]</li><li>[同维度事实二]</li><li>[同维度事实三]</li></ul></article>
    </div>
  </div>
</section>
```

## G15 · 流程 / 管线

用于用户旅程、研究流程、操作步骤、实施路径、漏斗或数据管线。优先 3-5 步，动词开头。

```html
<section class="slide light" data-layout="G15" data-title="流程 · [路径名称]">
  <div class="wrap">
    <div class="kicker rv"><span>[PROCESS]</span><i></i><em>[叁]</em></div>
    <h2 class="title rv" style="--d:.10s">[从起点到结果的完整路径]</h2>
    <div class="process-flow rv" style="--d:.22s">
      <article class="process-step"><b>01</b><h3>[动作一]</h3><p>[输入或判断]</p></article>
      <article class="process-step"><b>02</b><h3>[动作二]</h3><p>[处理或协作]</p></article>
      <article class="process-step"><b>03</b><h3>[动作三]</h3><p>[关键机制]</p></article>
      <article class="process-step"><b>04</b><h3>[动作四]</h3><p>[输出与反馈]</p></article>
    </div>
  </div>
</section>
```

## G16 · 单图主视觉

用于产品英雄图、人物、建筑、作品、场景或一张必须被看清的截图。图片承担主叙事，文字只给结论和说明。

```html
<section class="slide dark" data-layout="G16" data-title="主视觉 · [对象]">
  <div class="wrap image-hero">
    <div class="image-hero-copy">
      <div class="kicker rv"><span>[HERO VISUAL]</span><i></i><em>[肆]</em></div>
      <h2 class="title rv" style="--d:.10s">[围绕这张图的一句话结论]</h2>
      <p class="rv" style="--d:.22s">[背景、证据或观看提示，不超过三行。]</p>
    </div>
    <figure class="image-hero-frame rv" style="--d:.30s"><img src="images/hero.jpg" alt="[图片内容描述]"><figcaption>[图片来源、时间或说明]</figcaption></figure>
  </div>
</section>
```

## G17 · 图片墙 / 作品集

用于三到六张图片构成的作品集、案例墙、场景故事或证据集合。图片比例要统一，单图文案只保留名称与一句说明。

```html
<section class="slide light" data-layout="G17" data-title="图集 · [组图主题]">
  <div class="wrap">
    <div class="kicker rv"><span>[GALLERY]</span><i></i><em>[伍]</em></div>
    <h2 class="title rv" style="--d:.10s">[这组图片共同说明什么]</h2>
    <div class="image-grid rv" style="--d:.22s">
      <figure><img src="images/gallery-01.jpg" alt="[描述一]"><figcaption><b>[名称一]</b><span>[一句说明]</span></figcaption></figure>
      <figure><img src="images/gallery-02.jpg" alt="[描述二]"><figcaption><b>[名称二]</b><span>[一句说明]</span></figcaption></figure>
      <figure><img src="images/gallery-03.jpg" alt="[描述三]"><figcaption><b>[名称三]</b><span>[一句说明]</span></figcaption></figure>
    </div>
  </div>
</section>
```

## G18 · 架构 / 关系图

用于系统架构、组织关系、概念关系、生态图或方案全景。总览只放 3-7 个节点；复杂系统拆成总览与局部页。

```html
<section class="slide light" data-layout="G18" data-title="架构 · [系统名称]">
  <div class="wrap">
    <div class="kicker rv"><span>[SYSTEM MAP]</span><i></i><em>[陆]</em></div>
    <h2 class="title rv" style="--d:.10s">[系统如何形成闭环]</h2>
    <div class="system-map rv" style="--d:.22s">
      <div class="system-node is-source"><span>[输入层]</span><b>[来源 / 用户 / 数据]</b></div>
      <div class="system-arrow">→</div>
      <div class="system-node is-core"><span>[核心层]</span><b>[引擎 / 方法 / 平台]</b><small>[关键机制]</small></div>
      <div class="system-arrow">→</div>
      <div class="system-node is-output"><span>[输出层]</span><b>[结果 / 价值 / 行动]</b></div>
    </div>
    <p class="system-note rv" style="--d:.34s">[补充一条边界、反馈回路或依赖关系。]</p>
  </div>
</section>
```

## G19 · 概念 / 教学模块

用于概念拆解、课程知识点、产品能力、战略支柱或方法框架。每张卡的语法保持一致。

```html
<section class="slide light" data-layout="G19" data-title="概念 · [框架名称]">
  <div class="wrap">
    <div class="kicker rv"><span>[CONCEPTS]</span><i></i><em>[柒]</em></div>
    <h2 class="title rv" style="--d:.10s">[三个模块共同构成什么]</h2>
    <div class="concept-grid">
      <article class="concept-card rv" style="--d:.20s"><b>壹</b><span class="cap">[MODULE 01]</span><h3>[概念一]</h3><p>[定义、作用或例子]</p></article>
      <article class="concept-card rv" style="--d:.30s"><b>贰</b><span class="cap">[MODULE 02]</span><h3>[概念二]</h3><p>[定义、作用或例子]</p></article>
      <article class="concept-card rv" style="--d:.40s"><b>叁</b><span class="cap">[MODULE 03]</span><h3>[概念三]</h3><p>[定义、作用或例子]</p></article>
    </div>
  </div>
</section>
```

## G20 · 图表 / 数据分析

用于排名、构成、趋势、实验结果、预算或表格比较。页面标题必须直接写结论，图表只呈现支持该结论的必要数据。

```html
<section class="slide light" data-layout="G20" data-title="分析 · [数据结论]">
  <div class="wrap">
    <div class="kicker rv"><span>[DATA ANALYSIS]</span><i></i><em>[捌]</em></div>
    <h2 class="title rv" style="--d:.10s">[从数据中读出的核心结论]</h2>
    <div class="analysis-grid">
      <div class="chart-bars rv" style="--d:.22s">
        <div class="bar-row"><span>[项目 A]</span><i><b style="width:82%"></b></i><em>82</em></div>
        <div class="bar-row"><span>[项目 B]</span><i><b style="width:64%"></b></i><em>64</em></div>
        <div class="bar-row"><span>[项目 C]</span><i><b style="width:47%"></b></i><em>47</em></div>
      </div>
      <aside class="analysis-note rv" style="--d:.34s"><span class="cap">[SO WHAT]</span><strong>[最值得记住的数字]</strong><p>[解释差异、限制和行动含义。]</p></aside>
    </div>
    <p class="source rv" style="--d:.42s">来源：[数据集 / 时间范围 / 口径]</p>
  </div>
</section>
```

## 公共装饰与图片规则

### 竹影

适合 G08/G09/G11 的空白角落，整页最多一组：

```html
<svg class="bamboo" style="width:180px;height:320px;right:4vw;bottom:6vh" viewBox="0 0 180 320" aria-hidden="true">
  <path d="M44 320 C54 250 62 165 70 55"/><path d="M86 320 C90 250 92 180 96 92"/>
  <line x1="65" y1="110" x2="32" y2="78"/><line x1="68" y1="138" x2="104" y2="104"/><line x1="92" y1="172" x2="126" y2="140"/>
  <path d="M31 77 Q50 80 63 103"/><path d="M104 103 Q82 108 70 132"/><path d="M126 139 Q106 144 94 166"/>
</svg>
```

### 图片槽位

模板没有强制图片组件，可在 `.proj`、`.repo2` 或自定义两列 grid 中使用：

```html
<figure style="height:42vh;overflow:hidden;border:1px solid var(--ln);background:var(--paper-2)">
  <img src="images/05-evidence.png" alt="[描述]" style="width:100%;height:100%;object-fit:contain;display:block">
</figure>
```

- 截图/信息图用 `contain`；照片用 `cover` + `object-position:center 35%`。
- 不加厚阴影和大圆角。
- 同组图片统一高度和裁切。
- 图片标题写在 HTML 中，不要让图片自带演示页眉页脚。
