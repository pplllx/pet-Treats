<!-- ppt-master-schema: design-spec/v1 -->
# 星翰宠食渠道合作提案 - Design Spec

## I. Project Information

| Item | Value |
| --- | --- |
| Project Name | 星翰宠食渠道合作提案 |
| Canvas Format | PPT 16:9, 1280 × 720 |
| Page Count | 12 |
| Primary Language | zh-CN |
| Target Audience | 宠物门店、宠物服务机构、精选零售渠道与区域经销合作方 |
| Communication Intent | 先建立品牌与商品理解，再说明渠道场景、合作框架和试点路径，推动下一轮商务沟通 |
| Desired Audience Outcome | 合作方能判断品牌是否适配自己的客群与场景，并决定是否启动试点、选择首批 SKU 和讨论供货政策 |
| Core Message / Ask / Action | 星翰宠食用清楚的天然标准、可组合的商品货盘和顺畅的数字体验，构成一个值得渠道共同试点的宠物零食品牌基础 |
| Delivery Context | 有主讲的 12 分钟招商介绍，也作为会后内部转发的合作预沟通材料 |
| Artifact Afterlife | 招商初次沟通、渠道内部转发和后续商务会议的共同底稿 |
| Reading Mode | balanced |
| Content Strategy | 参考官网品牌语气与商品事实，改写为“品牌价值—货盘—渠道—合作—试点—行动”的招商叙事；不补写来源没有的经营数据或商务承诺 |
| Design Style | 参考模板式招商：米白底、深墨绿标题、浅绿信息块、橙色重点色、圆角表格与高密度合作信息 |
| AI Image Acquisition Path | not applicable; provided local images only |
| Generation Mode | continuous |
| Spec Refinement | disabled |
| Speaker Notes | disabled — final Stage-2 policy |
| Custom Animations | disabled — final Stage-2 policy |
| Narration Audio | disabled — final Stage-2 policy |
| Created Date | 2026-08-29 |

## II. Canvas Specification

| Property | Value |
| --- | --- |
| Format | PPT 16:9 |
| Dimensions | 1280 × 720 |
| viewBox | `0 0 1280 720` |
| Margins | 72 px safe margin |
| Content Area | x=72–1208, y=72–648 |

## III. Visual Theme

### Theme Style

- **Mode**: custom
- **Mode Behavior**: 以品牌理解、商品选择、渠道合作与试点行动为单线叙事；每页先给渠道判断，再用表格、场景或流程补足证据。
- **Visual style**: custom
- **Visual Style Behavior**: 采用参考模板的整齐卡片栅格；米白承载页面，深墨绿承载标题和核心结论，浅绿承载标签与表格左列，橙色标记推荐套餐、重点数字和行动按钮，圆角容器保持统一。
- **Theme**: 森屿自然招商版
- **Tone**: 克制、可信、具体、可行动。

### Color Scheme

| Role | HEX | Purpose |
| --- | --- | --- |
| Background | #F7F5EF | 主背景 |
| Secondary background | #E7EEE7 | 内容面板、轻量卡片 |
| Primary | #425A4C | 标题、主按钮、核心结论 |
| Accent | #A5535B | 关键数字、重点标记 |
| Secondary accent | #C6A97B | 流程线、规格与辅助强调 |
| Body text | #1E2924 | 正文与商品名称 |
| Secondary text | #6E7B71 | 说明、来源边界、注释 |
| Divider | #D8DDD5 | 表格线、卡片边框 |

## IV. Typography System

### Font Plan

| Role | Character (Reference) | Primary | English if non-English | Fallback tail |
| --- | --- | --- | --- | --- |
| Title | 黑体粗体 / 模板标题 | Microsoft YaHei | Arial | Helvetica, sans-serif |
| Body | 黑体 / 模板正文 | Microsoft YaHei | Arial | Helvetica, sans-serif |

- **Title stack**: Microsoft YaHei, Arial, Helvetica, sans-serif
- **Body stack**: Microsoft YaHei, Arial, Helvetica, sans-serif

### Font Size Hierarchy

| Purpose | Anchor Size (px) |
| --- | ---: |
| Body | 24 |
| Title | 42 |
| Subtitle | 32 |
| Annotation | 18 |

## V. Layout Principles

### Deck-wide Direction

- **Hierarchy direction**: 先读页面结论，再扫描结构化证据，最后看到下一步动作或待洽谈项。
- **Composition tendency**: 上方结论句 + 中部表格/卡片/流程 + 下方注释或行动栏；少量图片用于品牌与商品识别。
- **Cross-page continuity**: 统一页眉编号、细规则线、主色标题、莓色编号和暖白/鼠尾草色角色；P07/P08 以表格密度强化招商感。
- **Spacing posture**: variable by page rhythm，品牌页呼吸、合作页紧凑。
- **Spacing anchors**: page margin 72 px; block gap 24 px; column gutter 32 px; corner radius 18 px; body leading 34 px。

## VI. Icon Usage Specification

- **Primary bundled library**: none

| Icon Path | Suitable Scenarios |
| --- | --- |

## VIII. Image Resource List

| Filename | Dimensions | Ratio | Purpose | Type | Layout pattern | Crop Policy | Acquire Via | Status | Reference | text_policy | page_role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| hero-moss-paw.jpg | 1536 × 1024 | 3:2 | 建立品牌氛围 | JPG | 封面右侧大图与左侧招商标题形成双区平衡 | adaptive | user | Existing | Imported website asset | 不叠加文字 | cover |
| chicken-breast.jpg | 1254 × 1254 | 1:1 | 日常补给代表 SKU | JPG | SKU 卡片的方形产品窗口 | no-crop | user | Existing | Imported website asset | 不叠加文字 | product |
| freeze-dried-chicken.jpg | 1254 × 1254 | 1:1 | 冻干代表 SKU | JPG | SKU 卡片的方形产品窗口 | no-crop | user | Existing | Imported website asset | 不叠加文字 | product |
| training-chicken-bites.jpg | 1254 × 1254 | 1:1 | 训练奖励代表 SKU | JPG | SKU 卡片的方形产品窗口 | no-crop | user | Existing | Imported website asset | 不叠加文字 | product |
| dental-seaweed-stick.jpg | 1254 × 1254 | 1:1 | 洁齿扩展 SKU | JPG | 第二阶段扩展卡片的方形产品窗口 | no-crop | user | Existing | Imported website asset | 不叠加文字 | product |
| training-cheese-pumpkin.jpg | 1254 × 1254 | 1:1 | 结尾品牌生活方式图 | JPG | 结尾右侧大图与行动清单形成收束 | adaptive | user | Existing | Imported website asset | 不叠加文字 | closing |

## IX. Content Outline

### Part 1: Brand and Product Fit

#### Slide 01 - 一个更清晰的渠道合作起点

- **Audience move**: 从第一次看到品牌 → 建立高端天然且值得继续了解的第一印象。
- **Layout**: 左侧品牌与招商标题，右侧真实产品摄影，底部保留三项品牌标准。
- **Title**: 星翰宠食 / 渠道合作提案
- **Core message**: 以清楚的天然标准寻找第一批渠道共创伙伴。
- **Content**: 品牌名 / MOSS & PAW / 把自然的好，带到更多宠物身边 / 招商合作提案 / 三项品牌标准。
- **Images**: hero-moss-paw.jpg。

#### Slide 02 - 我们把合作拆成三件事

- **Audience move**: 从品牌印象 → 知道接下来要判断什么。
- **Layout**: 三列判断卡：品牌标准、商品货盘、试点启动；底部给出合作判断公式。
- **Title**: 我们把合作拆成三件事
- **Core message**: 先理解为什么值得选，再明确卖什么和如何开始。
- **Content**: 品牌标准清楚 / 货盘入口明确 / 小范围先验证 / 合作判断：品牌标准 × 商品组合 × 试点路径。

#### Slide 03 - 天然不是装饰

- **Audience move**: 从天然关键词 → 理解它如何成为可复述的商品标准。
- **Layout**: 左侧品牌主张与工艺短句，右侧两条标准证据，下方补充日常场景。
- **Title**: 天然不是装饰，是门店可讲清的商品标准
- **Core message**: 原料、工艺和日常场景共同形成渠道可转述的话术。
- **Content**: 看得见的原料 / 慢一点的工艺 / 刚刚好的日常 / 单一原料 / 低温慢烘 / 不添加香精。

#### Slide 04 - 四类商品，组成一套可试点货盘

- **Audience move**: 从品牌标准 → 判断商品组合是否足以支撑首轮陈列。
- **Layout**: 结构化商品表格，展示分类、示例商品、价格带和代码演示月销；注释数据边界。
- **Title**: 4 类食品分类，组成 8 个示例 SKU
- **Core message**: 商品入口清楚、价格带集中，便于按渠道客群组合首批货盘。
- **Content**: 鸡肉风味 / 纯肉冻干 / 洁齿时光 / 训练奖励 / ¥29–59 / 示例月销合计 9,769。
- **Data class**: scenario；月销为前端演示数据，不代表真实经营业绩。

### Part 2: SKU and Channel Fit

#### Slide 05 - 首批试点：先从四个入口开始

- **Audience move**: 从 8 个 SKU 总览 → 选择更容易启动的首批组合。
- **Layout**: 四张商品档案卡，三张主推场景 + 一张第二阶段扩展，图片与规格、价格、场景并置。
- **Title**: 首批试点，建议从 4 个 SKU 讲起
- **Core message**: 以日常、冻干、训练切入，洁齿作为第二阶段扩展。
- **Content**: 山野鸡胸肉干 80g/¥42 / 冻干鸡胸粒 60g/¥49 / 迷你鸡肉奖励粒 100g/¥29 / 海藻洁齿棒 6支/¥39。
- **Images**: chicken-breast.jpg, freeze-dried-chicken.jpg, training-chicken-bites.jpg, dental-seaweed-stick.jpg。

#### Slide 06 - 渠道场景

- **Audience move**: 从商品组合 → 判断哪些渠道场景适合首轮验证。
- **Layout**: 四类渠道场景卡片，强调推荐发生的时刻和可观察反馈。
- **Title**: 先进入有真实推荐发生的地方
- **Core message**: 优先选择能观察宠物需求、也能解释产品差异的渠道。
- **Content**: 宠物门店 / 洗护与医疗 / 训练服务 / 精选零售 / 日常补给 / 服务触点 / 训练时刻 / 品牌发现。

#### Slide 07 - 合作可以从三种方式开始

- **Audience move**: 从适合合作 → 比较三种合作起点和适用对象。
- **Layout**: 横向套餐表：试销包、标准合作包、区域样板包；每格用短句表达。
- **Title**: 把合作拆成可讨论的三种起点
- **Core message**: 不同渠道可以从不同合作深度开始，具体政策留待洽谈。
- **Content**: 合作维度 / 适合对象 / 品牌提供 / 渠道责任 / 衡量方式 / 三种建议套餐。

#### Slide 08 - 把支持政策和渠道责任讲清楚

- **Audience move**: 从合作套餐 → 知道合作开始后双方分别负责什么。
- **Layout**: 左右双栏责任矩阵，底部用共同复盘条收束。
- **Title**: 合作开始后，双方各自把一件事做好
- **Core message**: 品牌负责把产品讲清楚，渠道负责把真实反馈带回来。
- **Content**: 样品与图文素材 / 基础培训与推荐话术 / 主推组合与活动方案 / 陈列记录 / 客群反馈 / 动销与补货节奏 / 下一轮扩展建议。

### Part 3: Digital Experience and Trial

#### Slide 09 - 线上体验，承接线下推荐

- **Audience move**: 从渠道场景 → 相信品牌已有承接转化的体验基础。
- **Layout**: 左侧手机界面示意，右侧四步路径与体验能力说明。
- **Title**: 从浏览到下单，体验链路已经具备
- **Core message**: 两级筛选、详情、购物车和地址确认串成清晰购买路径。
- **Content**: 宠物筛选 / 食品筛选 / 商品详情 / 购物车 / 登录与地址管理 / 模拟下单 / 不等同于真实交易数据。

#### Slide 10 - 用三步把试点做小、做实

- **Audience move**: 从可以合作 → 明确如何低成本启动并复盘。
- **Layout**: 三阶段横向路线：选定客群与 SKU→小范围陈列/试销→复盘补货与扩展；底部列衡量维度。
- **Title**: 用小范围试点，把判断变成动作
- **Core message**: 用真实场景反馈降低首次合作的不确定性。
- **Content**: 选定客群与 SKU / 小范围陈列与试销 / 复盘补货与扩展 / 客群偏好 / 推荐反馈 / 动销表现 / 补货节奏。

#### Slide 11 - 合作前，先把五项说清楚

- **Audience move**: 从试点路线 → 带走明确的下一步商务动作。
- **Layout**: 左侧三项确认清单，右侧待洽谈项面板。
- **Title**: 今天先确认三件事
- **Core message**: 把有兴趣变成下一次商务沟通前的明确动作。
- **Content**: 确认试点渠道与客群 / 选择首批 SKU 组合 / 安排供货政策与商务沟通 / 区域、供货价、MOQ、陈列支持、复盘机制。

### Part 4: Closing

#### Slide 12 - 如果合适，就从试点开始

- **Audience move**: 从理解方案 → 决定进入首轮试点和商务沟通。
- **Layout**: 左侧大标题与行动清单，右侧真实产品图，品牌锁定在底部。
- **Title**: 用小范围试点，把判断做实。
- **Core message**: 如果客群与品牌标准匹配，邀请合作方从第一批 SKU 开始。
- **Content**: 确认渠道 / 选择 SKU / 安排商务沟通 / 星翰宠食 / MOSS & PAW。
- **Images**: training-cheese-pumpkin.jpg。

## X. Speaker Notes Requirements

- **Generation**: disabled
