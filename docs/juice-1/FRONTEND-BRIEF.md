# MealForward · juice-1 整站前端开发交接

> 历史设计任务。2027-01-01 的独立分支实现与验收请看[产品范围](../../PRODUCT.md)、[设计说明](../../DESIGN.md)和[交接](../../HANDOFF.md)。

2026-12-15 · Antigravity 整站设计任务。以下为开发目标。截图与源码行号取自 V3 发布版本 d575657。新开发从 main 开始，保留 V4 退款、停业、扫码和历史版本处理。交付状态见 [项目交接](../../HANDOFF.md)。

## 01 · 已明确的用户决定

- 用户对整站审美、配色、精细度、对齐、登录步骤都不满意。目标是能经得住 Apple 级设计评审的原创、简约、有温度的产品。保留留膳的业务和可信度，重新设计整个界面。没有要求复制 Apple 官网、参加比赛、引用获奖背书或换框架。
- 用户给出的重点页面是 [厨房与餐品](https://mealforward-product-v2-laodao.onrender.com/product-v2/index.html#stores)。第一批就做真实目录和登录，同时排入三角色所有功能、异常和历史版本。只换首页、只做合成数据原型或只交设计稿都不够。
- **点击登录 → 点 MetaMask 或 Phantom → 进入对应扩展。** 连接通过后直接向同一钱包请求登录签名。删除网页上的账户复核页和第二个「签名登录」按钮。用户在扩展中亲自同意连接、签名或拒绝。插件是否复用已授权账户、显示一个还是两个窗口由钱包决定。连接本身不能建立身份。交易、授权付款、领取及交餐的业务确认继续独立存在。
- 这条变更替代先前的「站内二次确认」和「只覆盖公开体验」方案。一起更正 PRODUCT.md、帮助文案、设计稿、交互测试。保留签名协议和账户校验，改变的是页面提出请求的时机。
- 交付采用本地先验收。继续在当前副本操作，不推送、不合并、不部署、不改云端配置或业务数据，不用用户的真实钱包做自动化。用户此前授权部署的版本已上线，本次改版是新任务。

## 02 · 代码边界和交接办法

| 项目 | 应该打开的位置或做法 |
| --- | --- |
| 开发分支 | 从 GitHub main 创建工作分支。先看根目录 AGENTS.md、HANDOFF.md 和 git status。发布分支 codex/mealforward-product-mvp-20261031 仅用作现网基准。 |
| 实际入口 | `t1-intents/mvp-client/catalog-entry.jsx` → `catalog-product.jsx`，React 19、esbuild、Radix Dialog、Lucide、Recharts、qrcode.react、viem、wagmi。下文文件名默认在这个目录。不要误改根 src、旧 app.jsx、pilot、旧 product.jsx 或独立预览工程。 |
| 出包 | `build-catalog.mjs` 把 JSX 打包到 `t1-intents/public/product-v2/catalog.mjs`，生成 index.html，并按 source.css → product.css → catalog.css 顺序加载。不要直接修改产物。旧 source.css 有逐字校验。新样式在 catalog.css 按作用域组织，若拆分则显式纳入构建，验证最终产物和生产 CSP。 |
| 图片 | 构建器和目录测试统一读取 `t1-intents/mvp-client/assets/{hero-meal,bowl,vegetables}.jpg`。引入素材需记录授权、更新复制清单、标注餐品示意图。禁止热链和远程追踪。 |
| 服务边界 | 线上启动在 `t1-intents/product-v3/server-entry.mjs`，页面仍是 /product-v2/index.html，API 前缀 /v1/product。V3 主目标、V2 历史目标。公开网络 Monad Testnet 10143，测试资产没有货币价值。链、USDC、托管地址、目标、功能开关来自已验证的配置。不要把本地测试网 31337 或 V4 在研能力写成线上事实。 |
| 验收 | 参考 [Feature Map](../../.agents/skills/verify-mealforward/features/README.md) 的导航、登录、资助、领取、交餐和退款流程。现有 F06 描述站内签名按钮，新交互实现时同步更新测试和操作步骤。 |
| 设计工具 | 优先使用现有 Impeccable、design-taste-frontend，按需参考 frontend-design、Web Design Guidelines。把产品约束放入 PRODUCT.md，实际色板、字体、栅格、组件及交互决策放 DESIGN.md。已有 Radix 能做的不要再引一套组件库。无需升级全局技能、切换框架或接入第三方设计服务。 |

## 03 · 从实际页面出发

2026-12-15 对公网 #stores 英文版实测。下列是改前证据，便于同屏宽做对比，截图均未登录。

| 现场 | 具体观察 | 设计处理和验收 |
| --- | --- | --- |
| [1488 桌面](before-stores-1488.jpg) | 仅一个结果占左边约 376px，右侧约 800px 空着。搜索和筛选在相距很远的两端，Refresh catalog 悬在右上。餐品名、两种时间、说明堆在图片下，首屏看不到动作。 | 单结果改成一张横向主餐单，照片与详情共用上下边界，操作在详情下方。让信息密度配得上版面。标题、工具栏、结果与页脚共用版心。 |
| [768 平板](before-stores-768.jpg) | 页头高 166，搜索宽约 272，单卡宽 349 高约 756，在两列中落单。 | 单餐仍可做横向图文，按可用宽度决定。缩短筛选词，长英文不能挤压成两条错位基线。 |
| [390 手机](before-stores-390.jpg) | 40px 网络条、160px 页头，另有固定底栏。三枚英文筛选按 2+1 换行，餐图约 y=650 才开始，单餐卡高约 753。底部历史切换脱离主版心。 | 合并重复导航，缩短筛选到 All / To fund / To claim 或同义可理解短语，按钮仍保留完整读屏名。稳定一行或改成明确菜单。390×844 首屏见到第一餐名称、核心状态、价格和至少一个可用动作，底栏留安全边距。 |
| 单条内容 | 当时厨房名、餐名、描述都是「555」，公告是「nice」。页面同时显示 Available to fund 3 meals、已过的 2026-11-27 截止时间和禁用的支持按钮，领取可点。 | 不能伪造新菜名、店名或资助数量。展示层区分厨房与餐名，去掉非关键的重复描述，详情保留原文。用「资助已截止」替代误导性的可资助描述，仍按独立条件提供领取。记录一次旧数据与新设计共存的截图。 |
| 首次打开 | 观察到 Render 冷启动过渡页，进入站点后还要等目录核验。 | 首个过渡页属于托管平台，前端只能控制应用载入后。给等宽占位、清楚的等待和重试路径。加载时不报空目录，也不提前打开资助。 |

## 04 · 设计提案与检查尺度

这些是我给出的可执行起点，用户没有锁定具体色号、字体或像素。保留方案 3 的安静底色和方案 1 的食物摄影、标题与版式纪律。用一处有识别度的留膳细节串起全站，例如品牌碗沿与一缕蒸汽，延续到餐券分隔线或已确认反馈。不要以旧森林绿、黄奶油底、仿印刷颗粒、红蓝印章、木牌票齿、悬浮渐变和满屏圆角小卡组成视觉。

1. **场景分工**。首页讲清谁为谁留下一餐，选一张有呼吸感的食物特写和一句短标题，双入口「支持一餐 / 我需要一餐」平等且明确。#stores 直接给结果，标题可用「厨房与餐品 / Kitchens & meals」。交易页只留下任务、关键数值、后果、主动作。商家页优先扫描速度，降低装饰。保留品牌中文和英文，避免重复每个标题两次。
2. **配色试样**。瓷白 #FFFFFF、冷雾灰 #F6F7F8、正文 #191A1C、次级 #585D64、弱分隔 #E3E5E8，配一处低饱和柿红 #B53D24 或同类陶土调。建议正文和主操作以墨色为主，强调色只标识当前选择或一个关键动作，食物照片提供其余颜色。状态色另设功能语义，配图标与文字。以最终实测对比度为准。
3. **空间**。桌面主体上限建议 1160–1200，12 列、24 沟槽；平板 8 列、24–32 边距；手机 4 列、16–20 边距。页头、标题、搜索首列、图文区、页脚、历史切换共享容器变量。所有同列外边缘在同一视口相差 ≤2 CSS px。使用 4/8/12/16/24/32/48/64 间距。先去掉重复容器 padding 和表单默认 margin，查计算样式与断点覆盖。避免逐个 magic number 平移或堆 !important。
4. **字体与数据**。系统无衬线搭配 PingFang SC 等本地中文回退，标题按内容选字重和断行，目录页主标题建议 32–44，正文 16/1.5，必要说明 14 起。英文大标题局部调字距，中文以自然字面为准。用 tabular-nums 对齐单价、数量、金额、时间与倒计时。长地址规律截断且可核实，完整值只在需要的位置提供。
5. **结果布局**。按筛选后的实际条数切换。1 份用横向大图与右栏，2 份对称双栏，3+ 使用自适应网格，手机优先一列。单条建议桌面图文 6:6 或 7:5，先餐品名与价格，再厨房、领取状态、就餐时间、两个独立动作。营业时间和用餐时间若不同必须明确区分。相同信息可合并标签，公告和长描述可展开。多条的价格、图片比例和动作基线对齐，长标题不截断重要条款。菜图固定比例、标注示意，缺图时用留膳自有图形；相同占位图不应伪装成不同实拍。
6. **组件**。优先统一 SiteShell、SectionHeader、ActionButton、Tabs/Filter、Field、Status、Price、Meal、Dialog、Empty/Error/Loading、OperationSummary。统一行高，常用交互高度 44–48，图标轮廓 18–22；主次和危险操作有不同层级。Dialog 若走 portal，不会继承 .site-product 子树规则。给 portal 独立作用域、最大高度和可滚动正文，保持标题、关闭和底部动作可达。覆盖账户菜单、原操作恢复、修改份数、增删时段、关闭餐券等最易漏掉的按钮。
7. **触感与无障碍**。按下、选中、展开分别用约 100/160/220ms 以内反馈，尽量只动 opacity/transform，支持 reduced motion。无强制开场、滚动劫持、假进度或付款前庆祝。鼠标、触屏、键盘均可操作，提供跳到正文、清晰焦点、Tab/Shift+Tab、Esc 与关闭回焦。普通文字至少 4.5:1、大字和关键图形 3:1，状态不能只靠颜色。状态读屏避免逐秒轰炸，200% 放大和软键盘下仍能操作。

## 05 · P0 钱包登录实现说明

**产品验收口径**：从点名某个钱包到进入登录签名请求，正常路径零次站内追加确认。如果尚未授权，插件会先问能否连接，之后插件可能再次显示登录签名。若已授权，可能直接出现签名。应用不能保证插件窗口的具体表现。第一步点击要解释用途，例如「选择钱包后，请在钱包中确认登录。无需付款。」英文「Choose a wallet, then confirm sign-in in your wallet. No payment is required.」

**定位旧行为**。查 catalog-entry.jsx 的 login、review、id.decide、setReview 和 WalletPicker。现在点击后依次请求 setup 与 configuration，连接后等待一个由站内按钮 resolve 的 Promise。这个额外停顿就是本次要去掉的行为。另查 product-network.mjs 的 createProductWallet、providers、select、connect、observe、action，以及 product-login.mjs 的 validateProductChallenge。初次连接会触发扩展事件，不能将初始化事件都当成用户主动改账户。

**推荐时序**

1. 首屏被动发现 EIP-6963，在可信的同源页面加载时提前准备配置，打开选择器时复用或并行刷新 GET /identity/setup 与 /configuration。按 origin、target、epoch 约束有效期和请求顺序。确认 walletLoginEnabled、walletLoginChainId、walletLoginOrigin 与 validateProductConfiguration 通过。未就绪时只展示短暂加载、失败说明和重试，禁用的入口不能吞掉一次点击再延后偷偷拉起扩展。过期、切 target、换账户、取消时弃掉旧请求。
2. 默认钱包选择器保留本地品牌图标，整行点击，按 MetaMask、Phantom 排序；两者已识别时没有 Browser wallet 重复项。按实际 provider 对象和 id 去重，不按显示顺序指定 window.ethereum，不把 Phantom 的 Solana 入口作为 EVM；优先明确的扩展公告，留意 isMetaMask 兼容标志冲突。未检测到、仅一个、两个、多个、迟到公告与仅旧式匿名注入都要可解释。未安装给可行引导，不显示假可点按钮。移动端保留钱包内置浏览器路径，没有原生 provider 时如实说明。
3. 用户在已就绪列表点选后，在同一个手势处理链内用 ref 抢占单次锁，锁定配置、providerId 和尝试 ID，configure → select → connect。不要在这一段前面等待 fetch、动画、定时器或弹出另一个站内 UI。优先复用当前 wagmi injected connector，用选中的 EIP-1193 实例发起连接。用可观测 provider 桩验证真实方法次序，避免在组件和 connector 各调一次 eth_requestAccounts。不要全局替换 window.ethereum，不要静默自动选另一个钱包。
4. 显示「请在 MetaMask 中确认 / Confirm in MetaMask」，允许取消、关闭和 Esc。检查有效非零地址与网络，生产 10143，本机仅受限回环源 31337。连接成功后无需页面点击，直接继续。同源 POST /auth/pre-session 拿当前尝试的 CSRF，再 POST /identity/wallet/challenge 请求刚连接地址的挑战。保留 credentials、no-store、x-mf-product-target、x-mf-product-v2-bootstrap 和 x-mf-product-v2-csrf 逻辑。预取仅限公开配置，不能提前创建签名或私有会话。
5. 用 validateProductChallenge 原样校验消息、地址、请求 ID、nonce、domain、URI、链和期限。使用同一个钱包的 signMessage 发起一次 personal_sign，**用户在插件确认**。SIWE 签名是证明账户控制权，不授权代币、不调用付款、不发链上交易。不得用任意 message、eth_sign、手写伪造签名、存储的旧签名或先乐观登录来绕开。签名前后核对钱包与网络。POST /identity/wallet/login 后 GET /me，核对返回账户和当前钱包，再设置 session、关闭、继续原意图。原 Thirdweb 条件编译分支另行保持自身验证入口，不为这项任务开通服务。
6. 在每个 await 前后验证 attempt、epoch、target 和关联账户；使用 AbortController 中止可取消请求。Cancel、Close、Esc、拒绝、切换钱包、账户/链变化、断开、卸载都应使对应该次尝试失效，旧结果不能恢复身份、错误、私有页或清理新一轮的锁。已发到扩展的请求不能由网页强制关闭。遇到 -32002 提示去对应插件处理挂起请求，4001 允许立即重选；不要自动重试、重复弹窗、在错误里泄露 provider 原文。敏感数据或交易恢复日志切勿写进 console 或截图。
7. 连接后的账户核对仍在代码中完成。签名返回晚于取消，不得 POST 登录。登录 POST 已发出后取消，不要假设 abort 等于服务端撤销；测试 cookie 与 /me 竞态，不能用迟到的 logout 撤销较新的会话。仅对可以精确识别的旧会话执行现有撤销路径，保留 preserve-cookie 语义。有服务边界问题单列。退出登录、切换身份后清空旧订单、券、短码、商家缓存和打开的弹层。取消从「资助」触发的登录要清理 pendingSelection，避免稍后从别处登录却弹出旧审核。成功只恢复原页、筛选、餐品与待确认意图，绝不自动资助、领取、交餐。
8. 测试更新：在 tests/catalog-entry.test.mjs 替换等待第二次点击、切换 review 状态等旧断言与辅助函数。用可控 deferred provider 卡住连接、签名和 /me；在 tests/product-network.test.mjs 做多扩展路由断言。四个 tests/browser*-acceptance.mjs 中只删网页的「签名登录」点击，保留本地钱包的连接与签名确认。先用 rg 找所有旧文字。授权业务中的「确认」完全独立，不可批量删掉。

| 必测触发 | 可观察结果 |
| --- | --- |
| 访问目录、打开弹窗再退出 | 零连接、零签名、零登录 POST。焦点回原触发项。 |
| 一次选择 Phantom / MetaMask，顺序颠倒、两者同时可用 | 仅选中实例有连接/签名请求，另一实例零权限调用。有效地址后无站内按钮阻塞。再次点击不并发。 |
| 已授权钱包、首次授权钱包 | 前者允许复用已授权账户，后者需插件许可；各只有一次有效登录签名请求。完成 /me 前无私密 UI。 |
| 错链、错误 origin、配置未验证、伪造/过期 challenge | 对应阶段停止，错误配置不唤起钱包，错误挑战不发签名，绝不自动换链。 |
| 取消中、旧连接/签名晚到、账户静默变化、旧 401、新会话同时存在 | 旧结果隔离，当前身份保持正确，应用随时能退出；不会发生错误账户绑定。 |
| 钱包拒签或锁定，未安装，插件未弹，慢网断网 | 可重试、可返回选择、可关闭，不无限转圈，不自动换 provider。不自动重放签名。 |

## 06 · 全站功能地图与开发优先级

路由由 site-route.mjs 解析。测试直达、刷新、返回、前进、语言切换和移动端返回。保留 query 中的 target、hash 和历史兼容。新入口不能破坏用户保存的链接。

| 路由和责任文件 | 需要落地的交互和状态 |
| --- | --- |
| 全局 · site-layout.jsx、catalog-entry.jsx、locale.mjs、locale-react.jsx | 网络提示在验证前显示未知。品牌回首页、导航选中态、语言、我的菜单、连接后脱敏账户、退出、历史订单与餐券入口。统一登录入口。菜单外点、Esc、焦点移出和路由变化收起。历史目标切换不遮住底栏。 |
| #home、#how、#about | 讲清支持、领取、交餐与履约的先后。两个首页按钮都跳 #stores 的现状会丢失意图，建议分别带入支持/领取筛选，保留直接访问全部餐品和一键清除。How 锚点不被固定栏遮挡。关于页保留真实规则。 |
| #stores、#store/<编码后的店铺ID> · catalog-product.jsx、ux-state.mjs、catalog-state.mjs | 搜索厨房、餐名、描述，全部/可支持/可领取，餐图与店名可进详情。单条、多条、无匹配、未发布、详情失效、慢网、同步中、无权限、部分失败、休息、下架、停业都要有准确状态和可行动作。保留详情返回后滚动位置。 |
| 支持一餐 · catalog-product.jsx、atomic-funding.jsx、atomic-wallet.mjs、product-wallet.mjs | 选份数 → 审核商家、版本、时间、单价、数量、总价 → 按能力精确授权和付款 → 确认/查询原操作。输入、加减和审核总额同步。高风险动作写具体内容，用户审核前不发交易。 |
| #mine/orders、#contributions | 订单分组、原授权、原请求、已确认/待处理/已取消/失败/已退款，保留原交易查询与历史目标。不要把授权成功计成已支持；显示可核对的数量、金额和状态。 |
| #mine/coupons、#mine、#voucher=… · voucher-product.jsx | 选餐 → 登录 → 审核领取条款 → 明确确认 → 平台代付 → 待确认/成功/失败 → 查看餐券 → 用餐期内按需生成短码。空券、冷却、错误钱包、已过期、已交餐、已结算、停业失效都要能分辨。 |
| #register、#merchant/settings · kitchen-product.jsx、time-input.jsx、closure-product.jsx | 未登记引导，厨房登记、营业时段、公告、今日休息、恢复、永久停业与退款进度。把不可逆停业从日常开关中隔开，费用/影响和确认文本可见。 |
| #merchant、#merchant/overview、#merchant/meals · WorkspaceNav、catalog-product.jsx | 区分未登录、普通钱包、已登记厨房。概览任务导向，草稿列表、创建/编辑、时段、份数、价格、截止、发布审核、钱包及恢复，更新后展示原版本和新版本关系。 |
| #merchant/verify · merchant-product.jsx | 六位码输入保留前导零 → 核对有效性 → 取得独占处理权 → 实际交餐 → 明确勾选后提交 → 钱包确认与链上结果。输入可粘贴；如提供扫描，它只填码，必须保留手动输入。 |
| #merchant/payouts · merchant-product.jsx | 按目标显示自动或历史结算行为、待结算、最早可结算时间、已结算、异常恢复。到点重新核验，不能倒计时归零就显示已付款。 |
| #impact、#ledger · impact-product.jsx | 真实累计/新增、期间、趋势、表格、排名排序、数据覆盖和更新时间。无数据、陈旧和服务不可用分别处理，图表不能替代读屏表格。不要重新启用旧账本假数据。 |
| 异常与未知路径 · original-transaction-recovery.jsx、pending-operation-cancellation.jsx | 不存在的页面有返回入口。待处理条目可从持有者账户和正确 target 找回；保留原操作、取消资格、失败说明，切勿默认重发。 |

## 07 · 别在重做视觉时丢掉的业务规则

### 目录、资助与金额

- 用 /configuration、/catalog 及实际 review 返回值。目录有 stores、meals、asset、verified、chainTime 及 fundingEnabled、approvalEnabled、claimEnabled、publicationEnabled 等。字段缺失、过时或请求错误绝不伪造成库存 0 或可操作。在切页/并行刷新时用请求序号和身份世代丢弃旧响应。目录核验失败保留用户找回原记录的入口。
- 资助和领取是两种库存。remaining 是还可以新增资助的供给余量，claimable 是已资助可领，不能相互替代或相减猜销量。资助能力至少核对门禁、listed、closed、remaining、fundingDeadline、同步状态和服务端审核。领取以领取门禁、可领份额、目标和资格为准。关店、今日休息、停止新资助、资助截止、餐券到期含义不同。筛选条件、状态文案和按钮要用同一套可操作性判断。不要用浏览器时钟替代链上裁决。
- `catalog-state.mjs` 的 integer、priceInput、formatAmount、amountFor、supportPayload 处理最小单位的十进制字符串和 BigInt。使用配置精度和货币代码，不得用浮点乘法或把测试 USDC 改成美元到账。版本/价格/余量变化要求重新审核。草稿名称、说明、正整数、1–2 个不重叠时段及北京时间的截止日遵守 draftPayload，已有截止时间不随浏览器时区漂移。
- /support-reviews → 视额度及能力决定是否走 /approvals → /support-intents。普通路径精确批准本次金额，批准成功仍需付款。原子路径依据 atomic-funding.jsx、atomic-wallet.mjs 的能力和策略，禁止自行拆分未知批次或假设所有钱包支持。此任务不引入 Permit2、EIP-3009、无限授权或新资产。不把登录的少一步套到付款流程。
- 新增、编辑和发布对应 /drafts、/publication-reviews、/publications；钱包交易走统一协调器。重做表单需保留 expectedRevision、requestId、reviewId、原操作恢复。时段校验有错误就地说明，保留填写内容并聚焦首错；复核页直接呈现新旧条款，避免用模糊的 Next 掩盖交易。

### 领取、取餐、验证、结算

- /claim-reviews → 明确确认 → /claim-intents。领取由平台账户付 Gas。资格同时受会话、待处理请求、跨目标状态、冷却、库存和合约校验约束。可用时间来自 review、expiresAt、nextEligibleAt 等，不能写死「每钱包终身一份」。请求未确认时仅查 /claims/:id 或 /claims/by-request/:requestId。不能再次提交制造第二份领取。
- `mvp-contracts/contracts/ProductEscrowV3.sol` 的 claim 检查 claimAuthority、请求幂等、冷却、店铺、批次份额与 generation。voucherId 绑定域、链、托管地址、份额 key 及分代。餐券是链上记录，不是可转让 NFT。展示原店铺、原餐品版本、时段、有效期、状态，链接仅用于原钱包找回。新链接保留 ?target=…，老链接没有 target 时保留旧版解析。
- /vouchers/:id/display 仅在有效券且就餐时段内由用户请求。二维码编码的是 shown.code 六位短码；绝不把账户、SIWE、voucherId、整条链接或自制链上 payload 当二维码。数字前导零保留。显示期限看接口 expiresAt，合约 DISPLAY_LIFETIME 120 秒是上限，实际可能更短。逾期、注销、切钱包、切目标或离页立即隐藏；恢复前台重算，不一直沿用后台计时器。复制必须用户主动触发并报告成功/失败，区分保存找回链接与短码。码、二维码、券链接、账户与签名不进埋点、截图、录屏或仓库。
- /merchant/check 校验，/merchant/locks 取权，/merchant/handovers 以真实已交餐声明准备，按原路径提交。VALID 仅表示可继续；AWAITING_HANDOVER 还要区分 canConfirmHandover、已被另一个会话持有、已交餐待继续。处理权凭证以服务端返回的 handle 和失效时间为准。验证不是交餐；交餐后绝不要提示重复交付。保留失效、已用、店铺不匹配、锁释放和只查原操作。
- 合约 redeem 验证授权并记录 HandedOver，settle 才向原批次商家结算。最早结算时间从链上交餐成功开始计算 180 秒，绝非从扫码、按钮或 SIWE 开始。按 automaticSettlement 及 settlementAvailableAt、chainTime 呈现，历史分支只显示本就允许的操作；私自打开结算开关不在范围。SIWE 有效时长、短码有效时长、餐券有效期和结算等待互相独立。
- ClosureProduct 的停业审核、不可逆勾选、已交餐资金与未交餐退款分开呈现。以 /merchant/refunds、原请求和链上确认显示进度。不能把停业成功等同于所有退款到账，不能把在研 V4 的 180 天策略当当前站点普遍承诺。

### 一致性和隐私

- 默认路由、目标切换和 session 的 source of truth 在 catalog-entry.jsx。保持 epoch、modalGeneration、lock、requestId、旧会话 401 隔离。不能因为响应慢让旧弹窗重新打开。支持和领取意图从未登录态带回时先复核目标和库存；切换钱包后绝不显示前一人的餐券、公告草稿或操作按钮。
- PREPARED 只允许明确的原操作，SEND_UNKNOWN / HASH_BOUND 只查询、对账、恢复原请求，不能重发。保留 journal 关联、nonce、hash、candidateHash、目标校验和各阶段允许的取消条件。钱包签名请求被取消可以退出；支付交易可能已广播，关闭 UI 不代表撤销。操作返回过晚仍要保留可恢复的原交易依据。切勿直接清空 journal 或用新 requestId 绕过待确认状态。
- 所有新增 UI 文案进入 locale.mjs、messages-en.json 的现有翻译流程。切换语言保留当前页面、输入和操作，不能重发。英文标点和插值留空格，处理中英文换行、极长名称、数字、缺图、缺公告、无效时间。保持用户内容纯文本。不要记录私人数据来排查视觉问题。

## 08 · 验收、证据和交付

以本副本为工作目录。先复查依赖是否已安装，不安装无关技能。现有构建与测试命令如下。

```sh
npm run build:catalog --prefix t1-intents/mvp-client
MF_TEST_LOCAL_PROVIDER=1 npm test --prefix t1-intents/mvp-client
git diff --check
```

- 原应用基线 193 项。重写已被需求替代的 UX 断言并增加测试，不能仅删除原断言、硬改数量或跳过失败；给出实际 passed / failed / skipped 和构建结果。重点跑 catalog-entry、product-network、product-login、catalog-product、ux-state、locale、product-wallet、atomic-*、voucher-product、merchant-product、kitchen-product、closure-product、impact-product 与两类恢复。
- `npm run test:catalog:browser --prefix t1-intents/mvp-client` 是仓库现有的合成接口检查，直接挂载 CatalogProduct，不能证明 CatalogEntry 登录正常。仅在你的环境允许时使用仓库现有工具。独立跑浏览器实测，确认读取本次构建而非同机旧实例。禁止远程调试用户浏览器、调用真实扩展做无人签名。如工具不可用，记录具体限制与替代验证。
- 本地全栈参考 `t1-intents/product-v2/acceptance.README.md`。依赖 Node、PostgreSQL 17、Anvil 31337、本地 solc 0.8.28 和 mvp-contracts 的依赖。准备好独立产物后可用下面的脚本，切勿把 Render 地址传给交易脚本。

```sh
(cd mvp-contracts && forge build)
(cd t1-intents && node product-v2/acceptance-stack.mjs seed)
```

- 只用启动器本次打印的 127.0.0.1 随机 URL 与 RPC，检查页面与目录返回 200、资源摘要、网络和本地钱包标识。seed 给已登记厨房、三道餐和七份资助；需要新登记和从零开始的流程用 start，新实例隔离停业测试。此分支启动器部署的是 ProductEscrow，不能宣称已跑 V3 自动结算或 V4 回归。verify 是 HTTP 全链路，不能替代浏览器。四个 browser 脚本先检查各自 URL、RPC、输出目录和依赖，不复用默认端口、旧数据、恢复标记或其它人的实例。不要盲目执行有固定端口或写入位置的脚本。
- 对每个场景保留操作、观察、截图、版本、语言、视口、测试方式与结果。私密界面在截图前遮蔽敏感内容或只保留脱敏文本。产物放 `docs/juice-1/after/` 或私有验收目录，独立于临时数据库。只清理本次启动器的资源，Ctrl+C 后确认本次服务已停、证据仍可读。若为用户验收保留预览，记录 URL、有效期和如何停止。
- 用中英文分别核对 390×844、768×1024、1440×900，额外验证临界 320/375/1024 和 200% 缩放。检查 scrollWidth、容器 x 坐标、按钮底边、图片精度、横竖屏、软键盘、焦点环、首屏可理解性。固定栏不能挡住最后一个动作。以本目录三张 before 为对照，在相同数据量下拍 after，不靠填满假餐品掩盖单条布局。
- 三角色验收最低集：商家设置/发布 → 支持者授权与付款 → 领取者领取、退登、原钱包找回 → 错误钱包不可见 → 过时短码拒绝 → 有效码检查与锁定 → 明确交餐 → 结算等待和实际结果。另在独立实例看停业退款、请求未知、重载恢复、网络失败、下架仍可领、一次选择钱包。没有条件跑的路径明确标记未验，不要虚报。
- 提交给用户的本地成果应含实现、更正后的 PRODUCT.md、DESIGN.md、各路由覆盖表、截图与证据、验证命令和结果、未完成项、可复现预览方式。更新 HANDOFF.md 时标清本地开发和线上 d575657 的区别。先看真实渲染，再做第二轮精修，别只返回计划。

附 [源码与测试索引](SOURCE-MAP.md)。依次落地登录与单结果、导航和目录、三角色主流程、异常与历史、整站校验；无需等待逐屏确认。
