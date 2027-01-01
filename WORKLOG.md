# JSY Crystal 官网交接工作日记（WORKLOG）

> 每批改动在最上面追加一节。写清楚：日期、改了什么、为什么、涉及文件、怎么验证、还剩什么。**不要写任何账号、密码、令牌。**
> 站点：https://jsycrystal.com/（GitHub Pages，仓库 gaogaoapple/jsycrystal-site，分支 main，推送即发布）。
> 更早的历史说明见 `docs/PUBLISHING.md`、`AGENTS.md`、`README.md`。

---

## 2027-01-02 · 混款试单与询价入口

- 正式首页实测已核对询盘编号与收件。将数量、定制与来源选项值固定为英文，避免浏览器翻译改变分类。入口切至 20270102c，沿用 20270102b 的追踪和渲染模块。

- 成品整单 100 件起，可混款，欢迎试单。报价和样品安排私下沟通。更新公开页面、FAQ、结构化内容及运行时入口，保留详情页与材料指南，移除首页及选款页产品目录陈列。
- 三个定制入口增加工艺可行性与选项说明。询价增加可选的整单数量、定制和自报来源，补充 AI 来源分类及表单行为统计。收件和确认逻辑不变。
- 验收范围包括发布树、脚本语法、表单字段、手机和桌面显示以及正式资源。回滚时以新提交恢复本轮页面及脚本引用，保留早前的询盘投递修复。

## 2027-01-02 · 官网询盘送达与失败保护

- 正式站四个入口均产生提交记录，批发页连续测试中有两次被表单服务标为垃圾，恢复记录后未观察到邮件补发。对账须同时查表单后台的 Inbox 和 Spam。感谢页增加本次询盘编号，未收到回复时可带编号直接发邮件。确认页只说明服务已受理。

- 原转发域名无法解析。首页、询价、产品与专题页表单转用 Web3Forms，浏览器确认受理后进入感谢页。失败时保留填写内容，支持复制或改用邮件。保留来源、询盘编号及同一标签页转化核对。
- 更新页面入口和隐私说明，新增 assets/*20270102.js，旧资源保留。tools/jsy_site.py 检查表单目的地、回跳和必填字段。
- 已验证脚本、站点检查、离线/拒收/异常响应及连点模拟。本地浏览器测试在表单后台和收件箱均可核对。发布后复核 Pages 及线上多入口实投。故障期间未到达服务端的内容无法从邮箱还原。

## 2026-12-31 · 按珠径选款与移动导航

- 缩短批发、定制、贴牌页的页面标题，保留 H1。三页和公司介绍链接到 /shop/#compare-stones。
- 目录新增八款天然石的珠径筛选、搭配建议与询价锚点。四季幽灵和金发晶按详情页列 8、10、12 mm。五页更新 sitemap 日期和样式版本参数。
- 静态页共用菜单在窄屏允许标志区收缩，展开列表可换行和纵向滚动。原表单、统计脚本、网址与询价渠道保留。未发送测试询盘。
- 发布前基线 e6dc0fa。回退时只撤销本次页面、样式与站点地图变化。部署与 Google 收录需另行核对。

---

## 2026-12-26 · 首批选款和复购

- 首页、品牌启动、项目、工厂、代工、定制、批发、贴牌、目录与询价入口补充选款、实样确认、补货、换厂和组件数量说明。项目为综合采购情景，配图使用设计示意或工序示意图注。工厂页保留原图。接受个人定制，保留批发入口。更新公司介绍及样费和工期表述，数量沿用按报价确认。
- 首页和 404 使用 site-home-20261226.js。七个动态加载买家选项的产品页改用 site-product-20261226.js；其他表单在原有非必填买家类型中加入个人定制。六个内容模块使用 buyer-examples-20261226.css。替换两张概念图时同步更新图注、alt 和文件名，核验图片权利，不将设计概念改写成客户成交记录。
- 已核对站内链接、资源、表单和移动版。发布与收录分别核验，不发送测试询盘。回退时只撤回本批变化，基线 6b97f88，保留后续更新。

---

## 2026-12-23 · 首页英文品牌海报

- 首页增加 JSY 紫色礼盒设计示意，链接到原快速询价区。窄屏使用右侧产品特写与 HTML 文案。保留标题、原有链接和表单。
- 新增 media/jsy-idea-en.webp 和 assets/site-home-20261223.js，首页与 404 同步入口。已检查语法、锚点、图片和模拟重新挂载，线上显示待部署核对。未提交询盘。

---

## 2026-12-21 · 全站去掉具体起订数量，恢复小批量试单口径

- 按 2026-12-09 的规则，页面不再写具体起订件数。2026-12-17 起写入的「每款 100 件」及同类数字已从可见文案、meta、og/twitter、JSON-LD、FAQ、表单说明、数量下拉和询价示例中去掉。统一改为 Small-batch trial orders welcome，数量在报价时确认。数量下拉恢复为 Small trial order / Small batch / Reorder / Not sure yet。
- 首页预渲染和加载后改写文案的脚本一并改掉，避免 React 渲染后再写回 100 件。新脚本 `assets/site-home-20261221.js`，`index.html` 与 `404.html` 同步引用；旧脚本保留。标题、H1、网址、图片、表单提交地址和感谢页未改。
- 涉及首页、批发、定制、私牌、包挂、手机链、D2C、工厂、流程、询价、联系、项目、博客、四季幽灵、金曜石，以及若干表单示例里的具体件数。叠戴页「一套两到三条款计 2 或 3 件」是套装构成说明，不是起订量，未改。历史回滚 JS 包未改。
- 发布前做了站点检查和脚本语法检查。上线后需再核对正式页渲染结果。未发送询盘。

---

## 2026-12-20 · 选品指南和两款天然石产品页

- 为此前未编入索引的 blog/、blog/start-gemstone-bracelet-collection/、四季幽灵及金曜石手串页补充选料对照、同光源观察、按款计算的 100 件起订示例和询价信息。沿用站内产品图并同步产品 FAQ、摘要、文章更新日期。站点地图仍为 44 页。
- 从 gemstone-bracelet-bead-size-guide/、private-label-jewelry/、白水晶和银曜石产品页加入对应入口。保留标题、规范网址、表单和统计脚本。已做站点检查、结构化数据和链接检查，390 与 1440 宽度测试入口与表单跳转，未发送询盘。Google 收录及抓取申请单独复查，不能以部署代替。
- 回退基线 8e7a01b3b0d14bbe22e5d233c08277da9d50f8dc。只撤回本次 8 页相关段落和站点地图日期，保留其他更新。

## 2026-12-20 · 手串采购案例与询价示例

- 首页和项目页分别链接工作室礼赠、景区纪念手串两个匿名设计示例。定制页补充成品组装、包装、两种徽章做法及费用范围。批发页增加原创松树山脊图示、刻字可读性与同规格选材比较。询价页采用可展开的示例，相关设计用新标签页打开。保留原表单、跟踪、标题与商品。更新首页及批发页站点地图日期。
- 发布前用 54 份 HTML、Git 文件清单和新图检查脚本、内链、锚点、表单和站点地图。新图为设计示意，不代表已成交或已交货。未发测试询盘。回退可从 658a098682c47d5adeb2e4353b0e92e81cef68bc 仅恢复本批五页相关段落及两个日期。

## 2026-12-20 · 工作室纪念手串设计案例

- 在 custom-gemstone-bracelet/#studio-bracelet 说明共用正面、双版背刻、尺寸、包装和费用核对，配图为原创日出图案示例。projects/ 新增入口，inquiry/ 在表单后增加询价示例及新窗口链接，更新三条 sitemap 日期。
- 核对移动端与桌面端案例、锚点、图片和表单路径。保留表单、统计与原有商品。未提交真实询盘，搜索收录另核。回退时仅恢复本节涉及的页面段落与日期，原版本 60b6b1af93581e79a776fc770d5baf2ed0108c3a。

## 2026-12-19 · 星月配饰正面展示

- 将包挂和手机腕链改为正面居中构图，连接环与挂饰在同一中线上。保留手机壳底部引出的挂片、金属连接圈和 JSY 标牌。首页、项目页、包挂与手机链页及各自分享图更新到新资源路径，保留原图。检查资源、两种屏宽下的吊饰完整性及询价路径。回退版本 759d5b72853df5b0d121997dc717942fbbad771d。

## 2026-12-19 · 手机腕链底部挂片

- 更新手机链主图、分享图、首页、项目页和包挂页的配图与文字。粉晶腕链由手机壳底部充电口开孔引出挂片，用龙虾扣连接。打样时需按具体手机壳检查充电线间隙。使用独立图片路径，保留旧文件以便回退。核对两种屏宽、四个页面和图片链接。可从 924af39f15e8f6af66b48261e8980b4335d7659c 恢复原页面。

## 2026-12-19 · JSY 佩饰系列与手机链入口

- 在首页和项目页用三类设计示例展示 JSY 字母吊牌，分别连接包挂、手机链和手串页面。包挂展示皮包挂点、开口圈与独立星形挂饰，手机链展示短绳与手机壳连接方式。两页互链，保留各自的本页询价入口。手机链将品类选择前移，补充来源选项和联系链接标识。手串批发、创牌、旅行礼品和流程页面更新相应的吊牌示例。
- 预填邮件标题使用 quote request，避免旧版浮动导航将标题含 inquiry 的邮箱链接误识别为表单并重复添加按钮。保留各入口来源编码，连同项目、联系我们、询价、品牌定制、私牌及礼赠入口一并验证。
- 六张图是 JSY 的设计概念，不能用作实物验证。保留原图及历史版本。上线核验包括脚本与资源、两种屏宽、表单原字段和页面导航，不发送真实询盘。回退可从 8f54ef4d3b0d80c54e24b35e55fcc963e9e88905 恢复本批页面与地图，保留其他修改。

## 2026-12-19 · 品牌系列开发与询盘分流

- 首页和包挂页新增品牌开发入口。项目页展示自拟的三色配饰概念、用料选择和可打印的采购需求清单。私牌、礼赠、创牌页面增加内链。示例图为设计说明，未来可以拍摄自有样品替换。
- 询盘、联系和包挂表单区分设计起点与用途，保留原字段和接收服务，可选填首次获知方式。十个页面的联系邮件主题标记联系入口；不会据此确定首次发现渠道。保留既有跟踪配置、商店及首页发布脚本。新资源为 assets/brand-series-20261219.* 和 media/jsy-*-20261219.webp，首页和 404 同步加载辅助资源。
- 核验范围包括全站静态检查、桌面与手机布局、隔离表单来源与提交字段。未在正式站提交询盘，实际收信状态及搜索引擎重抓另核。回滚可基于 679c415e9b100639d1219c9cc6640785ea3709db 以新提交恢复本轮页面与站点地图，保留其他维护内容。

## 2026-12-18 · 五个入口页的同页询价与规格图

- 首页和工厂页加快找到报价表单的路径，包挂、按图定制、手链批发页收起非必填项。成品每款 100 件起，保留页面标题、H1、规范路径、联系方式、询价收件通道和感谢页。订单规格以具体确认为准。图像用于说明设计、选材、五金和包装选择，不作客户订单或生产记录。
- 变更 index.html、404.html、factory/、custom-beaded-bag-charms-keychains/、custom-gemstone-bracelet/、wholesale-crystal-bracelets/ 的入口、日期为 20261218 的静态资源、站点地图与本记录。保留历史脚本、原商品数据和其他页面。询盘增加版本字段。互动事件仅在既有 GA4 配置生效时启用，未接入新账号。未发送测试邮件。
- 发布检查包括入口资源、HTML 和问答、同页路径及隔离来源模拟。正式站预览、邮件送达及新版 Google 抓取各自核验。
- 如需回滚，以发布前 36be15ac2cdd2c55ddd4727373b95ad73bc7853c 为基准，仅恢复上述页面与 sitemap 的相关改动，保留其他人的修改和历史文件。重新检查部署与线上入口。

## 2026-12-18 · 批发询价内容与订单规格说明

- 调整 10 个静态页面的正文、示例、FAQ 与可选询价提示。目录为 beaded-phone-charms-straps、contact、custom-beaded-bag-charms-keychains、custom-gemstone-bracelet、d2c-brand-launch、how-it-works、inquiry、ketang、private-label-jewelry、wholesale-crystal-bracelets。保留原始 title、H1、canonical、联系方式及表单提交地址。站点地图仅更新对应页面的 lastmod。
- 现有静态入口直接渲染，不替换旧 React 源项目、入口脚本、商品数据和追踪配置。表单收集同一标签页的来源、首访页和提交页。Google 目标的 ID 保持未配置。
- 发布前核对补丁与原页面，静态站检查通过，51 组问答与结构化数据一致，9 个表单的来源传递和提交标记通过隔离模拟。未发送测试询盘。最终上线以 Pages 发布和正式站复核为准，站点地图提交、抓取及收录为不同状态。
- 回退时用新的提交从 db042b8b58606b6386577a4ab0c89dc85fb4c1f9 恢复这 10 个目录的 index.html 和 sitemap.xml，保留其余维护内容与历史。

## 2026-12-17 · 三个批发着陆页按每款 100 件起订

- 范围仅限 `private-label-jewelry/index.html`、`custom-gemstone-bracelet/index.html` 和 `custom-beaded-bag-charms-keychains/index.html`。首屏、表单、询价示例、相关摘要及 FAQ 统一每款 100 件。打样与大货分开。定制页删除个人订单和旧试单口径，包挂页修正产品、附件与数量说明。保养说明同步清理，正文和 FAQ 结构化数据保持一致。
- 移动端把本页询价按钮放在简介后，定制页图片排在文案后。保留原 title、H1、canonical、链接地址、图片、联系方式、表单提交路径和追踪文件。后续刷新模板需保留包挂页底部的品类文案和三页按款计量的表单。
- 发布前校验所有 54 个 HTML 的站内资源引用和结构，逐页比对标题、链接与表单，26 组 FAQ 和结构化数据成对一致。模拟运行表单增强和来源追踪回归通过，未发送测试邮件。发布后的验证以对应的 Pages 工作流和线上页面为准。
- 如需回退，从 `a72a9247c22eb3347a2b08e8c7c038c3dddd8cac` 恢复上述三个 HTML，再提交新版本，保留来源追踪与维护记录。

## 2026-12-17 · 询盘来源与可选 Google 转化追踪

- 在两个现有入口按需载入 `assets/jsy-tracking.js`。首页快捷询价和静态页均覆盖。只在 `assets/jsy-tracking-config.js` 填入公开的衡量 ID、Ads ID 与转化标签。四个值默认留空，未启用 Google 上报。表单来源记录独立运行。启用真实 ID 前核对隐私告知、同意设置、各目标及去重。表单和联系动作应使用不同标签，Google Ads 里的主要与次要设置需另行核实。
- 同一标签页首次来源保留页面路径、外部来源站点、UTM 与可用点击标识。表单用普通字段传给 FormSubmit，保留原有主题、收件设置及成功路径。仅在存在有效提交标记、30 分钟内到达感谢页时报告一次，刷新与直接访问不算。回跳不能证明邮件送达。邮箱与消息入口点击单独统计。
- 部署前检查了 54 个 HTML 文件及 sitemap 未变。隔离 DOM 测试覆盖 30 个静态表单、动态追加、跨页、模拟成功回跳、直接访问和刷新、两种联系动作、无 ID 与部分配置。没有向买家或业务邮箱发信，未测试真实后台收数。
- 回退可用新提交恢复 `9454da260dfc7e29c76c70baff0355613735fddb` 的两个入口脚本，保留独立模块。仅需暂停 Google 上报时，清空四个配置值并重新部署即可。

## 2026-12-14 · 从已有页面给博客加正文内链

Search Console 当天：`/blog/` 是 URL is unknown to Google。`/blog/start-gemstone-bracelet-collection/` 是 Discovered - currently not indexed。文章已经从博客目录、OEM 页 Related 行和 `/d2c-brand-launch/` 链出，但博客目录本身没有从已收录页面链入。首页、批发页、商店和 how-it-works 原先都不链到博客。Sitemap 里这两个地址已经在，这次不改 sitemap。

在买家会顺着读下去的两处正文各加一句，每句两个普通链接，没有 nofollow：

- `/how-it-works/`「New brands」原段落后：`For a first stone mix, read` **7 gemstones to start a crystal bracelet collection** → `/blog/start-gemstone-bracelet-collection/`，`in our` **notes for bracelet brands** → `/blog/`。
- `/importing-crystal-bracelets-from-china/`（主导航 Guides）收尾相关句后面：`If the stone types for that first message are not settled yet, read` 同一组链接和同一组锚文字。

没有改这两页的 title、meta description、H1，也没有改已有句子里的关键词。页脚、首页、OEM 正文未动。这两页是静态 HTML，`site-20261122.js` 对 static 路由不改写正文，链接在首屏 HTML 里。

涉及文件：`how-it-works/index.html`、`importing-crystal-bracelets-from-china/index.html`、`WORKLOG.md`。验证：对照 title 与 H1 与改前一致，新锚点是站内相对路径。正式站要等该提交的 Pages 任务完成后再核对。这次只开 PR，不合并。

## 2026-12-14 · 可塘页地名由陆丰改为海丰县

可塘镇属于广东省汕尾市海丰县，不是陆丰。`/ketang/` 把 Ketang 写成了 Lufeng，共 7 处，都改成 Haifeng County。

- meta description、og:description、twitter:description、Article JSON-LD description：`Ketang, Lufeng, Shanwei` → `Ketang, Haifeng County, Shanwei`
- 首屏介绍段：`Ketang Town, Lufeng, Shanwei, Guangdong` → `Ketang Town, Haifeng County, Shanwei, Guangdong`
- FAQ 结构化数据和页面上的 FAQ 答案：`Ketang is a town in Lufeng, under Shanwei` → `Ketang is a town in Haifeng County, under Shanwei`

title 和 H1 未改。全库再搜 Lufeng、lufeng、陆丰，没有别处把可塘写成陆丰。未改其他页面、首页标题、产品文案、图片、表单或起订说法。这是静态页，脚本未动。

涉及文件：`ketang/index.html`、`WORKLOG.md`。验证：7 处对照原文替换，title 与 H1 与改前一致，仓库内不再出现 Lufeng。正式站要等该提交的 Pages 任务完成后再核对页面。

## 2026-12-11 · 首页首屏介绍句恢复成改写前的原文

Owner 批准只恢复首页首屏 H1 下面那段介绍句，把 PR 58（合并 51ea0c2，父提交 1a33414）里删掉的搜索词写回去。

恢复后的句子：JSY is a natural stone jewelry manufacturer for independent brands and boutiques. We develop custom designs, from the first idea through supply and packaging. Small-batch trial orders welcome.

这句话同时写在预渲染 `index.html`、`assets/site-home-20261118.js` 的 `HERO_LEAD`（页面加载后由 `patchHomeHeroCopy` 写到首屏第二段），以及 `assets/home-image-20261118.js` 里 React 渲染的同一段。只改这一句。title、meta description、meta keywords、H1、主图、三个按钮、遮罩，以及 “Crystal shops, boutiques and gift stores can order from the same pages.” 未改。脚本地址改为 `?v=20261211-lead`。`404.html` 只改了同一条脚本地址，避免深链接入口继续拉旧缓存。

---

## 2026-12-11 · 首页首屏遮罩改浅，珠子和大理石要能看清

上一版暖深棕遮罩整张图都在 72% 到 86%，手链几乎变成黑色剪影。Apple 要求买家一眼看见天然石手链。现在改成左侧略深、向右边产品渐隐的暖棕色，手机上是更浅的一层，照片不换。介绍句补回 natural stone jewelry manufacturer，三层意思还在：一起开发和供货、参考图可做实物样品、品牌五金和包装可以加也可以不加。主按钮、title、H1 未改。脚本地址改为 `?v=20261211-hero2`。

---

## 2026-12-11 · 首页首屏加深遮罩，改介绍句和主按钮

Apple 批准只改首页首屏。白字压在浅色大理石和浅色珠子上，H1 下面那段介绍在电脑和手机上都难读。页面里虽然写了 `from-black/85 via-black/70 to-black/55`，编译后的样式没有这三档透明度，遮罩实际是透明的。现在在原图上加一层暖深棕渐变，照片不换，奶油色、深棕和暖金还在。

H1 下的介绍句改成三句：一起开发和供货天然石饰品；可以按参考图做实物样品；品牌五金和包装可以加上，也可以不加。主按钮改为 Send a reference photo or project brief，仍链到 `/inquiry/#inquiry-form`。

title 和 H1 未改。买家问题专区未改。首页脚本改为 `?v=20261211-hero`，React 包里的同一句和按钮也改了，避免加载后再写回旧文案。404 入口只改了同一条脚本地址。

---

## 2026-12-10 · 首页增加买家最关心问题专区，并埋入 natural stone jewelry manufacturer

Apple 要求按「在找天然石饰品制造和定制工厂」的客户来想，用这类询盘邮件和市场调研，把最关心的问题做成网站上的专门区域，逐条说明；这个过程也要埋最热门的搜索词。图片这轮不加，留给其他智能体补。

专区放在首页「Our Manufacturing Services」后面，id `jsy-buyer-questions`。标题用 “What buyers ask a natural stone jewelry manufacturer”。引言沿用 Yakov 的说法：reliable manufacturer specializing in natural stone jewelry and custom designs。8 个问题：是否是制造商、能否按参考图做定制、能否先看样品、设计是否保密、能否做配套项链和手链、石料吊牌包装是否要分开找供应商、为什么没有公开价目、定制订单怎么开始。

没有写具体起订数量，没有写价格或 EXW，没有写不锈钢、925、珍珠。首页 title 和 H1 未改。

## 2026-12-10 · 正文补上 natural stone jewelry manufacturer 和 custom designs

以色列询盘 Yakov 的 WhatsApp 原句是在网上找 reliable manufacturer specializing in natural stone jewelry and custom designs。Search Console 里以色列没有查询记录，邮件原文也没写搜索词，所以不能确认他输入的关键词。按他的描述，在不改已有标题和 H1 的前提下，把这两个词组写进正文：

- 首页首屏 H1 下的介绍句改为 “JSY is a natural stone jewelry manufacturer … We develop custom designs…”
- 首页「Our Manufacturing Services」下的一句改为 “A custom natural stone jewelry manufacturer, from concept to finished bracelets and matching pieces.”
- 首页 Organization 结构化数据 description 开头加上 natural stone jewelry manufacturer
- OEM 页首段加上 “custom natural stone jewelry manufacturer”，并写明手链是通常的起点、需要时再加配套款
- 定制页引言加上同一句

首页 title 和 H1 未改，仍是 Natural Stone Jewelry for Independent Brands and Boutiques。

## 2026-12-10 · 商店页首屏去掉虎眼石按钮和男女虎眼石那句

Apple 圈出 `/shop/` 首屏的「New: tiger eye range」按钮，并说不要这个按钮，也不要这个部分。按钮已删。首屏介绍里的 “plus a tiger eye range for men and women” 一并删掉，改成 “Wholesale bracelets in natural stone.”。H1 未改。独立的虎眼批发页和页脚链接未删。

## 2026-12-10 · 包挂页删掉圈出的马蹄扣图

Apple 在 `/custom-beaded-bag-charms-keychains/` 的「What you can choose」里圈出「Clasp and ring」卡片上的三只马蹄钥匙扣图。这张图已删，卡片文字保留，并去掉这句前面的 “Concept image.”。

她随后又发了定制页五步图、礼盒概念图、私牌页「What you can brand」五张图、D2C 虎眼卡片的圈选。这四处在上一批已经从线上删掉。重新打开线上页面，这四处都没有那些图。

## 2026-12-10 · 按 Apple 圈选删掉风格不一致的图、重复句和错位的兴趣勾选

Apple 连续圈了几处，要求删除：

1. 首页「Complete your existing collection」最右边「Metal accent detail」金属挂链图。剩三张天然石圆珠图，电脑端网格从 4 列改为 3 列。
2. 首页 Jewelry Brands 卡片里「Small-batch first orders for new brands.」被脚本重复追加。判断是否已有这句话时区分了大小写，页面上是大写 S，脚本每次润色再追加。现在不区分大小写；若已重复，收成一句。
3. `/shop/` 的男女虎眼石目录整块（Men's strands and stacking sets 和 Women's styles）。页内「New: tiger eye range」按钮改链到 `/tiger-eye-bracelets-wholesale/`，避免跳到已删除的锚点。独立的虎眼批发页未删。
4. `/wholesale-crystal-bracelets/` 的「Stone pages and bag charms」：标题去掉 “and bag charms”，删掉白底虎眼石图和包挂概念图。
5. `/custom-gemstone-bracelet/` 的「Build your spec in five choices」五张图删掉，步骤文字保留。同页「Logo tags, cards and gift boxes」右侧礼盒概念图删掉，左侧文字保留。
6. `/private-label-jewelry/` 的「What you can brand」五张图删掉，卡片文字保留。引言里指向图片的 “Concept image on the pieces below.” 一并去掉。
7. 询盘表「Interested in (optional)」整组勾选框删除（7 个页面）。勾选框曾被表单的 width:100% 拉宽，文字挤到右边。
8. `/d2c-brand-launch/`「Stones that are easy to start with」里圈出的虎眼石卡片整张删除。这一行电脑端是 4 列，删后剩黄水晶、粉晶、紫水晶、黑玛瑙四张。

首页脚本地址改为 `?v=20261209-cleanup`。共用样式 `static-shell-20261109.css` 加了 `?v=20261209-checks`。title 和 H1 未改。

---

## 2026-12-10 · 首页脚本不再来回搬动区块

首页打不开、一直转圈。`assets/site-home-20261118.js` 里 `ensureBrandStart` 和 `ensureCollectionFit` 都要求自己紧挨在首屏后面。页面里这两个区块已经排好。MutationObserver 把每次搬家当成新变化，两个函数就永远对调，浏览器主线程卡住。

现在区块已经在文档里就不再移动，只在刚创建时放一次。快捷询盘表如果已经在页面上直接返回；新创建时放在完整系列后面。首页脚本地址加了 `?v=20261209-noloop`，避免继续用缓存里的旧脚本。title 和 H1 未改。

---

## 2026-12-10 · 联系页先看到表单，D2C 虎眼卡片补上底色

从已合并的 main 另开分支，没有合并。

1. `/contact/` 把询盘表放到联系卡片前面。表单上的小标题从 Prefer to send an inquiry here? 改成 Send your inquiry，和询盘页一致。H1 未改。手机和桌面都先看到表单。联系方式和原来的五个联系入口还在。表单前仍只有一句：Just your email and a few words. Send reference photos to marketing@jsycrystal.com。
2. 询盘和联系页展开可选区后，每一项独占一行。复选框不再被 width:100% 拉满，勾选和「I am launching a new e-commerce / D2C brand」靠在左边，紧挨在 Where do you sell? 下面。收起时仍是邮箱、短留言、折叠区和发送。
3. D2C 虎眼卡片用同一条边框，图片底改成浅暖灰，白底抠图不再像缺图。没有换别的石头的照片。
4. 黑玛瑙只留 Concept image，去掉 Ask if you want a current photo。
5. Also available 里的青金、东陵玉、彩虹黑曜和七色混搭都链到本页 `#inquiry-form`。没有新开产品页。

`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-10 · 询盘页换成正式页头，空卡片收成一行

从已合并的 main 另开分支，没有合并。

1. `/inquiry/`、`/contact/`、`/projects/` 的纯文字页头改成和商店一样的 logo 导航。Products 和 Wholesale 不再粘在一起。页脚改成商店同款，邮箱、WhatsApp、Instagram、Facebook、LinkedIn 都在。这三页补上 static-shell 样式，原来的 publication 样式还在。`raw_nav()` 每个链接之间都有分隔，而且 `rawshell` 不会再把纯文字导航写回这三页。title 和 H1 未改。
2. 商店里雪幽灵、草莓晶、超七移出图片网格，改成网格下面一行：Also available: Snow Phantom Quartz, Strawberry Quartz, Super Seven。没有借用别的石头的图，也没有写缺图。
3. D2C 石头区只留有图的卡片，黑玛瑙概念图还在并标明 concept。青金、东陵玉、彩虹黑曜和七色混搭收成图片下面的一行，去掉重复的 Ask if you want a current photo。H1 未改。
4. 询盘和联系页的可选下拉（买家类型、数量、日期、包装、销售渠道、D2C 勾选、网站）放进原来的折叠区。第一眼只剩邮箱、短留言和发送。脚本如果补字段，也放进折叠区，不拿出来、不重复。
5. 联系页表单前三句说明收成一句：Just your email and a few words. Send reference photos to marketing@jsycrystal.com。H1 未改。

`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-10 · 商店卡片和页脚不再显得没做完

同一分支补了四处，没有合并。

1. 商店网格上雪幽灵、草莓晶、超七去掉「还没有照片」那句。只留石名、珠径和 View details。没有拿别的石头的图。
2. 超七改到石英筛选里，和雪幽灵、草莓晶一样。All 和 Quartz 都能看到这三款。多出来的 More stones 按钮去掉了。
3. 首页页脚不再重复顶部的三条路径，只留原来的询盘条。顶部三条路径和首屏 Start a brand 还在。
4. 询盘页开头已经写了邮箱加一句、24 个工作小时回复。表单标题下同样的一句删掉了。H1 未改。

`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-10 · 买家从进站到询盘少绕路

Apple 要求买家一眼喜欢、一眼信任、点得顺、读完愿意询盘。这次只改已经挡路的地方，没有新页面，没有改已有排名页的 title / H1。

1. D2C 首屏和中部按钮改成滚到本页 `#inquiry-form`，不再把刚读完 0 到 1 的人送去 `/inquiry/`。页内仍留一条「完整询盘表」链接。
2. D2C 询盘说明只留一句「把参考图发到 marketing@」，邮箱只出现一次。不再在同一段里写 “this form does not upload files”，避免浏览器译成中文后又把邮箱译出来一遍。`data-jsy-upload-note` 还在同一段上。
3. how-it-works、定制、OEM、包挂件，以及 FAQ / JSON-LD 里离表单很远的「此表单不能上传文件」都拿掉。每页只在真正的表单上方留一句。how-it-works 上那几个按钮也改成滚到本页表单。
4. 询盘页 H1 未改（和联系页相同，因为这句本身没有起订数字或 EXW）。表单前的长清单收进表单后面的「What helps a first quote」，默认折叠。
5. 首页顶条从只推旅行团，改成并列：Start a brand、Shop stones、Travel groups and retreats。旅行团还在。首屏加了 Start a brand 按钮。H1 未改。
6. D2C 黑玛瑙卡片用了 how-it-works 里已经标明的概念图（哑光黑玛瑙配空白黄铜吊牌），图注写 Concept image。没有拿别的石头的照片冒充。青金仍无图。
7. 雪幽灵、草莓晶、超七三页补了页内询盘表，不再只有跳走的按钮。社交分享图原来误用紫水晶，改成标志。商店页加上这三款，无图，不写「八种」。
8. 右下角 Email us / Send inquiry 改小，不再横跨手机底部。盖住石头卡片或提交按钮时先让开，按钮可以点到。本页已有表单时，Send inquiry 滚到本页表单。

`python3 tools/jsy_site.py check` problems 0。没有发送询盘。

---

## 2026-12-10 · D2C 页补上新品牌常问的四件事

只改 `/d2c-brand-launch/` 正文。title 和 H1 未动。

1. 「Stones that are easy to start with」里虎眼旁边加了无图的 Black onyx 卡片，和青金、东陵玉同一写法。没有拿别的石头的图冒充黑玛瑙。
2. 0 到 1 步骤后加一句：设计和参考图只用于该订单、不公开，可以签 confidentiality agreement (NDA)。没有承诺独家生产协议。
3. Sampling 改成：新品牌可以先看实物样，核对石头、logo 件和包装，再决定小批量试单。没有写样品免费，也没有新加样品费。
4. 底部询盘左栏原段落里补了 starter quote 通常包含手链、logo 件、包装和样品，并仍请把参考图发到 marketing@。`data-jsy-upload-note` 还在同一段上，没有给网格多加兄弟节点。

`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-10 · 翻译后询盘说明不再重复

Chrome 把英文翻成中文时会用 `<font>` 包住文字。`upgradeInquiryForms` 以前靠英文 “does not upload files” 判断要不要再插一句，翻译后认不出来，MutationObserver 就不断加 `<p class="jsy-photo-note">`。D2C 页 `#inquiry-form` 是网格，这些新段落和 JS 插入的 need-near / quote-note 都变成额外的格子。

现在用 `data-jsy-upload-note` 和 class 判断，D2C 左栏已有说明就不再插入。网格里的说明改放进表单内部，不再当网格兄弟节点。Observer 忽略 `<font>`，并用重入锁避免自己触发自己。询盘、联系、定制、商店和 D2C 都做了模拟翻译，说明段数量不再增加。title / H1 未改。`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-09 · 全站不再展示起订数字和 EXW

Apple 新规则：页面上不写具体起订件数，也不写 EXW（浏览器会译成工厂交货价）。

可见文案、meta、FAQ、JSON-LD、表单说明和 Order terms 里的 20 件、100 件、10 套、样品 1 件都改成 small-batch trial order。数量下拉只留 Small trial order / Small batch / Reorder / Not sure yet，没有最低量。报价改成按设计和数量确认后再报。运输只写方式和承运按订单谈，不写到门价，也不写时效。

三个标题/H1 本身带数量或 MOQ，只改了那几个词：叠戴页 100-Piece Mixed MOQ → Small-Batch；诞生石 H1 的 100 pieces mixed → small-batch orders；进口指南标题里的 MOQ → Small Batches。首页 hero 的两句起订/EXW 收成一句 Small-batch trial orders welcome。

旧的回滚 JS 包仍留在 assets 里，页面不引用。`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-09 · D2C 故事不再写 20 件起订

Apple 说新品牌 / D2C 故事里不要出现 20 pieces。`/d2c-brand-launch/` 的 title、说明、H1、首屏、0 到 1、对照表、schema 和表单提示都改成 small-batch first order / start small, scale when it sells。首页 0 到 1 段、珠宝品牌卡片、`/about/` 和 `/how-it-works/` 里同一段也去掉 20 件。首页锁定的三档起订句、以及其他页的批发 100 / 定制 20 FAQ 未改。样品 1 件和礼盒 10 套仍留在正文里。`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-09 · 新品牌从 0 到 1 的口径

Apple 调整定位：陪海外新品牌从 0 做到第一批货，而不是先发通用目录。

1. `/d2c-brand-launch/` 加了四步（规划、样品、包装、放量）和「不是通用目录」一段。title 和 H1 未改。
2. 首页 hero 下面加了同一段说明。锁定的首屏 H1 和 “100 pieces mixed per order. Quotes are EXW.” 未改。React 会在首屏后重新插入这段，避免被覆盖。
3. `/how-it-works/`、`/about/`、`/inquiry/` 只改正文和询盘引导。这几页在 Search Console 里已有展示，title 和 H1 未动。
4. 全站可见文案去掉 stainless steel。金属配件仍不写防水、不褪色。天然石仍不防水。

起订未改：定制 20 件可混、批发 100 件可混、礼盒 10 套、样品 1 件。没有公开价格，没有 DDP。`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-08 · 页脚法律名、隐私页和询盘前订单条款

1. 页脚法律名统一成英文在前：Shanwei Jingshenyuan Jewelry Co., Ltd.，中文「汕尾市晶燊缘珠宝有限公司」只跟在旁边一次。页脚里的地点写成 Ketang, Shanwei。首页页脚和 React 页脚同一句。
2. 新增 `/privacy/`。表单上的 Privacy 链到这一页，不再只链 FormSubmit 的 privacy.pdf。表单仍由 FormSubmit 把询盘发到 marketing@jsycrystal.com。
3. 批发页、定制页和主要产品页加了询盘前的订单条款表：定制 20 件可混、批发 100 件可混、礼盒 10 套起、样品 1 件起。样品费可在报价里约定抵扣大货。生产时间写 confirmed on the quote。付款在报价里确认。运输只写 EXW Ketang, Shanwei，承运按订单谈。没有公开价格，没有 DDP。
4. 正式 HTML 和正在使用的脚本里没有剩下的 “as soon as possible” 回复口径。旧的回滚脚本未改。

`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-08 · P1 询盘表单、起订口径和珠数对照

1. 询盘只留一条数量：去掉手填数量，数量下拉改成样品 1 件、礼盒 10 套、定制 20–99 件可混、批发 100 起。20–99 标成定制，不再像批发从 20 起。首页快捷表单不再把数量和网址写在同一个框里；询盘和联系页品牌与网址分成两栏，只留一个网址框。
2. 回复时效从 “as soon as possible” 改成 “We reply within 24 business hours”。表单仍走 FormSubmit。传图仍是发到 marketing@jsycrystal.com，询盘页只在表单上方说一次。产品页点 Ask about，或产品页内嵌表单，会把产品名写入隐藏字段和留言开头。
3. 产品 FAQ 的起订和四档口径对齐：批发 100 件可混、定制 20 件可混、礼盒 10 套、样品 1 件。紫水晶等页珠径和珠数一一对应：6 mm 约 28 颗、8 mm 约 22 颗、10 mm 约 18 颗、12 mm 约 16 颗，并写明这是标准成人腕围，具体长度按买家腕围在样品上确认。12 mm 的 16 颗跟虎眼和叠戴页，不跟珠径指南里的约 18 颗。

没有公开价格，没有 DDP。`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-08 · P0 买家体验：养护口径、四张旧产品页、重复页脚、首屏和商店筛选

1. 金属配件不再写绝对 waterproof / tarnish-free / rust-proof。天然石仍写不防水。涉及叠戴、包挂饰、手机挂饰、链条、车挂、混金属、字母珠。
2. 四季幽灵、金发晶、金曜石、银曜石四页改成和紫水晶页同一套静态模板：规格、FAQ、内嵌询盘。删掉 Shopify 的 “Example configuration: 10mm / Default Title”。金/银曜石珠径统一写成 6–12 mm。title 和 H1 保留。
3. inquiry、contact、projects 标成 static，避免 React 再画一套页脚和浮动条。询盘页不再叠圆形 logo。博客文 H1 补了深色衬线样式，标题文字没改。
4. 首页导语缩短，仍以 “100 pieces mixed per order. Quotes are EXW.” 结束。主图遮罩加深，hero 留出顶栏高度。浮动 Email / Send inquiry 给正文留出底部空隙。
5. 顶栏增加 Products → /shop/。首页页脚按石种的 `/shop/?filter=` 改成真实产品页。商店页加了可切换的分类按钮，并认 `?filter=`。

没有公开价格，没有 DDP，没有新工厂照片。`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-08 · 定制页改为接受个人定制手链

Apple 说「我们接受个人定制」。`/custom-gemstone-bracelet/` 的 FAQ「Do you make custom gemstone bracelets for individual orders?」可见正文和 FAQPage JSON-LD 都从 No 改为 Yes：接受个人定制水晶手链，同时也服务商店、精品店和品牌。导语和 EXW 说明里的 “We don't take single retail orders.” 一并去掉。起订数字未改：定制 20 件可混、批发 100 件可混、礼盒 10 套、样品 1 件。title 和 H1 未改。全库没有第二处同样的拒绝句。`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-08 · how-it-works 配图换成定制流程概念图

Apple 指出 `/how-it-works/` 讲定制流程，配图却像批发商品橱窗。hero 和五步图全部换成同一套新生成的黑玛瑙＋空白圆形黄铜吊牌概念图：hero 工作台＋铅笔草图；1 询盘 手机参考图＋打印参考图＋草图；2 报价 卡尺量吊牌＋带尺寸箭头的草图；3 样品 单条产前样＋空白吊牌；4 生产 工作台多条同款＋放大镜质检；5 EXW 自封袋＋纸箱＋气泡膜防护包装（去掉礼盒图）。`#aligned-spec` 加「左：参考图 / 右：实物样＋不同珠径与吊牌」对比图，`#before-we-quote` 清单后加五金选项图。alt 均以 “Concept image:” 开头，图注不写 “Concept image.”。og/twitter image 同步换成新 hero。title / H1 / MOQ / EXW 文案未改。`python3 tools/jsy_site.py check` problems 0。

## 2026-12-08 · 定制信任加深：报价前对齐清单 + FAQ（匿名路径）

在 PR #41 六步之上加深，不改 title / H1 / 首屏。

`/how-it-works/` 新增 `#before-we-quote`：Before we quote, we align（珠径↔吊牌、正面浮雕、背面素面/刻字、现成件 vs 新模、概念图 vs 开模图、防护包装默认、产前样）；短匿名开发路径；FAQ 增补 logo 细节 / 何时开模 / 要不要礼盒。`/inquiry/` 与 `/custom-gemstone-bracelet/` 次级链到该锚点。无客户可识别信息、无实验室证书、模具句仍为 quote 确认留模、无黄铜 1000 起订。

---

## 2026-12-08 · 匿名定制对齐流程写进 how-it-works、询盘和 About 次级段

没有新页面，没有改 title / H1。批发页没动。OEM 和定制页只加了一句指向 how-it-works 的文字链，黄铜和 onyx FAQ 没重排。

`/how-it-works/` 五步之后新增 H2 “From a reference photo to an aligned spec”，六步：You send a reference；We confirm the boundary；We mark the gap between the concept and the piece；We lock the hardware rules；You reply, and we adjust；Then an itemized EXW quote。删掉步骤 3、5 正文开头的 “Concept image.”，步骤 4 的 “We” 改为 “we”。表单上方 H2 “What to include in your first email”。`/inquiry/` 用同一清单。`/about/` 删掉 “This is a short buying path, not a case study.”，换成定制开发对齐的短段，并链到 how-it-works。现有询盘按钮和 marketing@ 保留。

没有客户真名、公开价、DDP、实验室检测，也没有写模具免费保留。sitemap 里 how-it-works、inquiry、about 的 lastmod 改为 2026-12-08。`python3 tools/jsy_site.py check` problems 0。本批是新 PR，不合并。

---

## 2026-12-08 · OEM / 定制页写明黄铜吊饰和玛瑙可询

没有新页面，没有改 title。定制 20 / 批发 100 / 礼盒 10 套 / 样品 1 件、EXW、锁定的首页定位段都没改。没有写实验室检测、价格、925 银或珍珠。

OEM 页和定制手链页说明：天然石珠手链可配实心黄铜吊饰和隔珠；新吊饰按设计报价，现有配件能用就只用新吊饰开模；同款复购是否留模在报价里确认。未在网站上的天然石，例如哑光黑玛瑙，可询、在报价里谈。包挂饰页写明那一页是包挂饰和钥匙扣，手链五金在 OEM 和定制页。首页定制路径补了 custom metal charms，并链到 OEM。

改过的 sitemap lastmod：首页、OEM、定制手链、包挂饰，改为 2026-12-08。`python3 tools/jsy_site.py check` problems 0。本批是新 PR，不合并。

---

## 2026-12-07 · 基准优化：交期口径、数量档、包挂饰规格、批发 FAQ、站内路径

同一批，新 PR，不合并。定制 20 / 批发 100 / 礼盒 10 套 / 样品 1 件没改。锁定的首页定位段仍以 “100 pieces mixed per order. Quotes are EXW.” 结束。

1. `sitemap.xml` 全部 lastmod 改为 2026-12-07（太平洋日期）。
2. 首页 Production Timeline 的 Design Confirmation 和 Bulk Production 不再写 1–3 / 15–30 天，改为 Confirmed on the quote。Wholesale Buyers 卡去掉 dependable lead times，改为 timing confirmed on the quote。`index.html` 和 `home-image-20261118.js` 一起改。
3. 全站 `quantity_band` 在 100–199 前增加 20–99。更高档保留。批发页的 100 件文案没删。
4. `/custom-beaded-bag-charms-keychains/` 增加 Before you order / What to tell us：石序、长度、扣件、logo/tag、包装、款式混比。照片仍发 marketing@，没有文件上传。
5. 批发 FAQ 标题改成买家搜索问法（gemstone bracelets wholesale、bulk mix styles、EXW shipping）。答案、页面 title 和 H1 没改。JSON-LD 与可见 FAQ 一致。
6. 定制、批发、贴牌、OEM、D2C、how-it-works 各加一句 brief → sample → approve → produce，并互相链接。没有公开价格、固定交期或 factory direct。

`python3 tools/jsy_site.py check` problems 0。

---

## 2026-12-07 · D2C 标题和首页品牌卡改成 20 件首单

同一 PR，未合并。`/d2c-brand-launch/` 的 title、og:title、twitter:title 从 “100-pc Mixed” 改为 “20-pc Mixed”。正文 “inside the 100-piece order” 改为 “inside the 20-piece order”。首页 Jewelry Brands 卡和 `site-home`、`home-image` 里的同一句改为 “20-piece mixed first orders for new brands”，避免脚本把 HTML 写回 100。锁定的首页定位段和批发 100 没改。

---

## 2026-12-06 · 定制单起订改为 20 件可混

Apple 要求定制单起订改为 20 pieces mixed。批发仍是 100 pieces mixed。旅行团、活动和精品店小批量定制礼盒仍是 10 sets。样品仍是 1 piece。报价仍是 EXW。没有改联系方式、导航、样式或锁定的首页定位段（该段仍以 “100 pieces mixed per order. Quotes are EXW.” 结束）。

首页三档起订行、定制页（含 meta、Service/FAQ schema、导语、FAQ、可塘段）、包挂饰、OEM、贴牌、D2C 首单、旅行团定制手链、企业礼品、how-it-works、博客总述和进口指南里的定制起订，都改成定制 20 件可混。批发页、货盘页、字母珠、混金属、叠戴、虎眼、生辰石和各石种商品页的 100 件可混留下，因为那些句子说的是批发。`/travel-group-gifts/` 的 10 套和“批发手链仍是 100 件可混”没动。叠戴页“一套 2 或 3 件计入 100”没动。

`python3 tools/jsy_site.py check` problems 0。本地首页三档行和定制页导语已核对。本批是新 PR，不合并。

---

## 2026-12-04 · 旅行团页补上静态页头的样式表

`/travel-group-gifts/` 已改成 `header.jsx-hd`，但页面只引用了 `publication-20261109.css`，没有 `static-shell-20261109.css`。桌面顶栏因此挤在一起，报价按钮没样式，还露出手机 Menu。只在字体样式后面补上和其他静态页一样的 `<link rel="stylesheet" href="/assets/static-shell-20261109.css" />`。`tools/jsy_site.py` 的 `clean` 和 `shell` 现在会给带 jsx 页头、却缺这张样式表的静态页补上，避免下次重建丢掉。文案、起订、联系方式和别的页面没改。

本地 1280×800：站名和副标题分行，导航有间距，Get a Quote 是深色按钮，Menu 不显示。`python3 tools/jsy_site.py check` problems 0。本批是新 PR，不合并。

---

## 2026-12-04 · 页脚公开联系方式；批发 100 件、礼盒 10 套、样品 1 件

Apple 于 2026-12-04 明确授权公开个人社交账号和这一个 WhatsApp 号码。同一分支 `cursor/hero-quote-order-8167`，不推 main。上一批的首屏顺序、询盘不传图、去掉 wellness studio 都保留。

### 联系方式
全站页脚，以及 `/contact/`、`/inquiry/` 的联系卡，列出：
- Email marketing@jsycrystal.com
- WhatsApp +86 136 8898 0405，链接 https://wa.me/8613688980405
- Instagram https://www.instagram.com/caoapple451/
- Facebook https://www.facebook.com/1407567829101501
- LinkedIn https://www.linkedin.com/in/cao-apple-76379a403

`injectHideStyle`、`static-shell` 的隐藏规则、`stripWhatsApp` 和点击拦截都改为放过这个官方号码。旧的无号码 WhatsApp 按钮仍隐藏。没有再写别的号码或账号。

### 起订
锁定的首页定位段没改。主视觉下另加一行：批发 100 pieces mixed per order；旅行团、活动和精品店小批量定制礼盒从 10 sets 起；样品从 1 piece 起。定制页同样写清这三档，没有把批发 100 改成 10，也没有写成 10 pieces。`/travel-group-gifts/` 改为静态页，避免旧 React 包把数量文案盖回去；页上写明礼盒 10 套、样品 1 件，批发手链仍是 100 件可混。

### 验证
`python3 tools/jsy_site.py check` problems 0。本地桌面：首页首屏仍是主视觉，Quick quote 在主视觉之后，三档起订在首屏可见。联系卡和页脚的 WhatsApp 为 inline-flex，点击没有被脚本拦住。没有提交测试询盘。

---

## 2026-12-04 · 首页首屏报价表改到主视觉后面；询盘不再承诺表单传图

### 改了什么、为什么
1. 首页桌面首屏被 Quick quote 占满，主视觉只剩一条。原因：`ensureQuickQuote()` 用 `section` 选择器，`#root` 里第一个 section 是空的通知区域，表单被插到主视觉前面。现在只认真正的 hero（`section.relative` / `min-h`），并放在「Complete your existing collection」之后、买家路径之前。锁定的首页定位段没有改。导航文案和浅色顶栏没有改。
2. `/contact/` 和 `/inquiry/` 不再写可以在表单里附上参考图。文案改为表单不上传文件，参考图发到 marketing@jsycrystal.com。静态 HTML 和 `patchContactCopy`（`site-20261122.js`、`site-home-20261118.js`）一起改，避免脚本把旧句写回去。询盘页只保留一段 “To quote quickly…”。没有加文件上传控件。
3. 首页 who-we-serve 和 `/wholesale-crystal-bracelets/` 去掉 “yoga and wellness studios” / “Wellness and yoga studios”（含批发页买家类型里的同一选项）。水晶店、精品店、礼品店和品牌保留。首页 Clear Quartz、Four Seasons Phantom Quartz 卡片补了 600×600 的 width/height。

### 涉及文件
`assets/site-home-20261118.js`、`assets/site-20261122.js`、`index.html`、`contact/index.html`、`inquiry/index.html`、`wholesale-crystal-bracelets/index.html`。

### 验证
- `node --check` 两个脚本通过；`python3 tools/jsy_site.py check` problems 0。
- 本地桌面 1440×900：首屏是主视觉（标题、锁定导语、按钮、大图），Quick quote 在首屏之下。移动 390 宽同样是主视觉在前。
- 联系页和询盘页各只有一段报价提示，正文指向 marketing@jsycrystal.com，没有 file 输入。批发页已无 yoga/wellness 受众句。
- 没有提交测试询盘，没有推 main。本批是 PR，合并后才会上线。

### 还剩什么
合并并等 GitHub Pages 后再看正式首页首屏。

---

## 2026-11-30 · 每周 SEO 复盘：OEM 页对齐可塘工厂口径，去掉指定承运和运输天数

执行：Grok Bot 每周 SEO 复盘。GSC 定稿到 2026-11-27（太平洋日期）；11-28、11-29 尚未定稿。数据快照在 box 的 `/workspace/jsy-seo/weekly-2026-11-30.md`。

### 数据（和上周比）
- 近7天 11-21～11-27：233 曝光、4 点击、CTR 1.72%、平均排名 18.79。上周 11-14～11-20 是 89 / 1 / 1.12% / 18.35。曝光约 2.6 倍，点击 +3。
- 近28天 10-31～11-27：451 曝光、7 点击、CTR 1.55%、平均 17.47。再往前 28 天 10-03～10-30 是 56 / 1 / 1.79% / 25.0。
- 本周美国 130 曝光 0 点击（排名约 20）；4 次点击来自印度 3、巴哈马 1，都在移动端。可见搜索词仍全部 0 点击。`custom gemstone bracelet` 69 曝光、排名 17.13（上周 31 / 20.81）。
- 落地页本周：首页 22 曝光 / 2 点击 / 排名 5.5；`/custom-gemstone-bracelet/` 129 / 1 / 17.53；`/wholesale-crystal-bracelets/` 25 / 0 / 23.4；`/personalized-initial-letter-bracelets/` 19 / 0 / 31.95（词 `usa letter bead bracelets wholesale`）；`/factory/` 7 / 1 / 4.43。OEM 页 6 曝光、排名 5（上周 9 曝光、排名 25.8）。
- Sitemap：43 个 URL，最近提交/下载 2026-11-28 23:09（北京时间），0 错误 0 警告。`/d2c-brand-launch/` 已抓取未编入（11-29 00:06 抓取）。`/blog/` 和 `/blog/start-gemstone-bracelet-collection/` 已发现未编入、尚未抓取。定制页最近抓取仍是 11-21 23:01，11-26 起的标题和 100 件起订还没进 Google 缓存。OEM 页最近抓取 11-20 08:24，搜索摘要里还在出现旧的 10 件起订。
- 核心词抽查（Web 搜索工具，不等于 Google 首页）：OEM / private label 能看到 jsycrystal.com；custom gemstone bracelets、wholesale natural stone bracelets 前几条看不到。

### 本批改了什么、为什么
1. `/oem-crystal-bracelet-manufacturer/` 正文、FAQ 和 JSON-LD 仍写“可塘合作工厂的独家海外代理 / Shanwei partner workshops”，以及 DHL/FedEx、7–10 天、25–35 天。这和 Apple 已定的对外口径（写 our factory in Ketang，不对外写没有自有厂）以及“报价 EXW、不预先指定承运商和运输天数”冲突。按工厂页已用句子改完，title / H1 / 100 件可混 / EXW 说明没改。
2. `/factory/` 不再把交期数字指回 OEM 页；顺手修正 “Shanwei, Our quotes” 句号。
3. OEM 页相关链接加了 `/blog/start-gemstone-bracelet-collection/`，方便已收录页把尚未抓取的博客页带给 Google。sitemap 里这两页 lastmod 改为 2026-11-30。

没有再改定制、批发、字母珠页的 title：那三页 11-26～11-28 刚改过，Google 还没重新抓取定制页和字母珠页。没有提交测试询盘，没有对外发邮件。

### 验证
- `python3 tools/jsy_site.py check`：problems 0。
- OEM / factory 页已无 partner workshops、exclusive overseas agent、DHL、FedEx、15–30 天交期、7–10 / 25–35 天运输。

### 下周
等 Google 重抓定制页、OEM 页、字母珠页后再看 CTR；观察 D2C 和博客是否编入；美国 130 曝光 0 点击，若重抓后 CTR 仍接近 0，再改摘要。

## 2026-11-29 · 首页首屏锁定最终口径

Title 和 H1 仍是独立品牌与精品店的天然石饰品。首屏说明改成锁定句子：和客户一起开发，现有系列更好卖，并多出加购、送礼和利润空间。第一条手链可以打开合作，但不是上限。手链是最强项，不是天花板。“Complete your existing collection” 里同一句也改成开口而不是上限。叠戴、送礼、货架上认得出这三件事还在。

---

## 2026-11-29 · 首页定位改为天然石饰品开发与供货

正式口径：JSY 是独立品牌和精品店的天然石饰品开发与供货伙伴。一起从选石和设计做到供货和包装。手链是最强项，不是合作的上限。Title、H1、首屏说明都改了。“Complete your existing collection” 仍保留叠戴、送礼、货架上认得出这三件事，并写明从买家已有的系列一起开发。水晶店、精品店、礼品店入口还在。没有 luxury。

---

## 2026-11-29 · 首页 “Complete your existing collection” 说明为什么找 JSY

只改这一段的正文，标题和首屏没动。写成：从买家已经在卖的东西出发，做一条能叠戴、能送礼、货架上认得出是自己的天然石手链，并把设计、选石、供货和包装接在一起。图片和到 D2C、询盘的链接还在。没有 luxury，没有说自己不是工厂。

---

## 2026-11-28 · 现有页补搜索用语

没有新页面。定制、批发、OEM、贴牌、字母珠、叠戴套装的 title / H1 / 说明按已给句子写入。叠戴页把剩下的 “10 bracelets” 起订改成 100 件可混，一套两件或三件仍按 2 或 3 件计入 100。金曜石、银曜石 title 改成批发给店铺，并写明银曜石是石头。草莓晶首段补了可塘工厂。店铺页补了 EXW。首页首屏和 OEM 的交期、DHL、验货段落没动。无斜杠定制网址本来就会 301。

---

## 2026-11-28 · 首页改为独立珠宝品牌入口

首页 title、说明和首屏改成：给独立珠宝品牌做设计向的日常天然石手链，开发并供货。没有用 luxury。首屏下面加了 “Complete your existing collection”，用现有产品图，链到 `/d2c-brand-launch/` 和 `/inquiry/`。水晶店、精品店、礼品店入口还在。询盘字段 `target_market_reference_sites` 的标签改为品牌网站或现有系列链接，字段名没变。首页快捷询盘也加了同一字段。没有删网址。

---

## 2026-11-28 · D2C 页补一句出货状态

`/d2c-brand-launch/` 品牌包装那一段加上：Tags attached and bracelets packed in your pouches before shipping, ready to sell. 没有写材料、费用、证书或运输天数。

---

## 2026-11-28 · 全站起订改为 100 件可混

Apple 确认起订改为全站每一单 100 件、可混，不再区分成品手链 10 件。页面、FAQ、说明、标题、JSON-LD、首页脚本、产品页、博客和 llms.txt 里的 10 件起订都改成 100 pieces mixed per order。定制页和 D2C 页不再写“现货款仍 10 件起”。珠径 10 mm、运输 7–10 天、款号 M-10 没有改。没有提交测试询盘。

---

## 2026-11-28 · D2C / 电商品牌入口

新页 `/d2c-brand-launch/`：给新电商品牌的天然石手链首单。品牌定制或客制首单 100 件可混款；现货款成品手链仍是 10 件起、可混。报价 EXW。导航和页脚加了入口。首页 Who We Serve 的 Jewelry Brands 卡片写了 “100-piece mixed first orders for new brands”，并链到新页。

`/inquiry/` 增加可选项：勾选 `d2c_brand`（我在做新的电商 / D2C 品牌），以及 `target_market_reference_sites`（目标市场和参考网站）。FormSubmit 地址和感谢页没变。带 `?intent=d2c` 时勾选会预先选上。没有提交测试询盘。

新文章 `/blog/start-gemstone-bracelet-collection/`，并加了 `/blog/` 索引。七种石头按颜色和搭配来写。没有用脉轮、疗愈或产地国。没有产品价格、交期、证书。sitemap 已包含两个新网址。

---

## 2026-11-27 · 让 Google 归到带斜杠的定制页，并爬到未编入的页

Search Console 里无斜杠的 `/custom-gemstone-bracelet` 已是 301，Google 选定的规范网址就是带斜杠的正式页。站内链接、sitemap、canonical 都指向带斜杠。首页原先指向 `www.jsycrystal.com` 的链接改到 `https://jsycrystal.com/`。

定制页、批发页、字母珠页、OEM 的 title 没有改。OEM 正文没动。店铺页加了一句指向 “custom gemstone bracelet” 和可塘的链接。页脚补了 About 和 Ketang，方便 Google 从已抓取的页找到 `/about/`、`/ketang/`、`/how-it-works/`。这三页和列出的石头产品页本来就在 sitemap 里。

幻影水晶、金发晶、金曜石、银曜石四个产品页以前会再加载旧的整站脚本，把已经写好的页面换掉。现在按静态页保留原文。`/how-it-works/` 去掉了只写寄到美国地址的说法，因为报价是 EXW，客户不限美国。

---

## 2026-11-27 · 去掉只写美国买家的说法

Apple 确认网站面向全球客户，不是只做美国。三页把 “US shops / USA / US retailers” 改成普通店铺：定制手链首屏、字母珠 title/说明/H1、批发页说明和 “FAQ for retailers”。首页多地区服务句和 OEM 正文没动。

---

## 2026-11-26 · 定制手链页提高点击

`/custom-gemstone-bracelet/` 的 title 改为 Custom Gemstone Bracelet Manufacturer。首屏写明给美国店铺的天然石珠手链、可塘工厂制造、成品 10 件可混、EXW，并保留询盘按钮和产品图。无斜杠网址本来就会 301 到有斜杠的正式网址，canonical 仍指向带斜杠的地址。字母珠页和批发页只收紧了 title、说明和 H1。OEM 只改了 title 和说明，正文没动。

---

## 2026-11-24 · 报价改为 EXW

全站报价写明 EXW（可塘/汕尾）。买家或货代负责运费、进口关税和清关。可以帮忙订舱，费用另报，不作承诺。去掉 DDP、指定承运商和运输天数。OEM 页正文没有 DDP，所以没改；那里仍有 DHL/FedEx 和 7–10 / 25–35 天。

---

## 2026-11-24 · 可塘工厂口径写直接

买家核实工厂可以配合，所以页面可以直接写 our factory in Ketang, Shanwei、our production team、we manufacture your bracelets in Ketang。一个团队仍负责珠子、配件、吊牌、卡片、礼盒和包装。不写 factory direct、厂房规模、人数、设备、年限、参观、质检步骤或认证。OEM 页正文没动。

---

## 2026-11-24 · 可塘生产口径

客户可见页面不再解释工厂归谁，也不再写跨工坊协调。`/factory/` 改成 “Our production in Ketang”。一站式句子改为一个团队做珠子、配件、吊牌、卡片和礼盒。OEM 页正文没动。

---

## 2026-11-24 · 混批不再写珠径免费混

进口指南里 “10 件可以免费混尺寸” 改成：成品手链 10 件起，可混款式和石种；其他产品告诉数量后再确认。全站同样的 “mix sizes” 和 “mixing is free” 一并改掉。OEM 页正文没动，那里仍写着可混 stones, sizes and designs。

---

## 2026-11-24 · 美国零售商 FAQ 和流程页

批发页 FAQ 收成美国买家会搜的问题，写进原来的 FAQPage，没有重复题。10 件可混只写成品手链。运到美国地址，运费和关税条款在报价里说明，不写天数、不承诺 DDP。首页补了一句合作对象：水晶店、精品店、礼品店、瑜伽和康养工作室、网店、小品牌。批发页本来就有这份名单。流程页改成静态五步：询盘、邮件报价、样品、生产、运到美国地址，并加了询盘表单。进口指南加了 DDP 与 DDU/DAP 的中性说明。工厂页、可塘页和选供应商页写明 JSY 不自有工厂，只协调可塘合作工坊。OEM 页正文没改。

---

## 2026-11-24 · 非手链产品去掉 10 件起订

10 件可混只保留在成品手链。包链、手机链、车挂的 H1、说明、规格行和 FAQ 不再写 10 件，改成 “Tell us the quantity you need and we will confirm”。包挂页仍说明 10 件只适用于成品手链。企业礼品和流程页把这句话收成成品手链，包装和吊牌另确认。马术页本来就没有起订数字。OEM 页正文没动。

---

## 2026-11-24 · 包挂和钥匙扣页按规格重排

`/custom-beaded-bag-charms-keychains/` 网址和 title 没改。首屏用原有包挂图，三条已确认事实：设计可独家、可签 NDA、样品费可抵大货。不写 10 件起订，改成告诉数量后再确认。六格可选规格只用站上已有选项：石种、圆珠尺寸另确认、包挂/钥匙扣/手机链/包链、不锈钢扣环和镀金黄铜、吊牌或小坠、包装。表单沿用批发页字段，另加产品类型和参考链接。五条 FAQ 含原来的天然石不防水回答。马术页、包链页、手机链页只加同样的三条事实和两个表单字段，正文没有大改。OEM 页正文没动。

---

## 2026-11-24 · 四颗石产品页改成批发询盘页

紫晶、粉晶、黄水晶、白水晶四个产品页改成静态批发页，网址不变。Title 形如 Amethyst Bracelet Wholesale for Shops | JSY Crystal。只用各页原来的珠径和绳线。成品手链 10 件可混，独家设计和样品费抵大货写在首屏。没有价格和 Product schema。sitemap 里这四条 lastmod 已是 2026-11-24。OEM 页正文没动。

---

## 2026-11-24 · 私标页改成静态深页

`/private-label-jewelry/` 不再由旧脚本整页替换。Title 仍是 Private Label Crystal Bracelets for Brands and Shops。首屏写清私标手链，三个已确认事实，概念图标 Concept image。五格可贴牌内容、四类买家、四步流程、与批发页相同的询盘表单、五条 FAQ。成品手链 10 件可混；吊牌和盒子写“告诉数量后再确认”。交期只指向 OEM 页已有数字，不在本页新写天数。OEM 页正文没动。

---

## 2026-11-24 · 导航 Wholesale 改为 Wholesale / B2B

主导航、手机菜单和页脚里指向 `/wholesale-crystal-bracelets/` 的 Wholesale 改成 Wholesale / B2B。没有加登录或价格。

---

## 2026-11-24 · 清掉未确认的质检和批次照片说法

产品页去掉 “pricing and batch photos”，改成 “We reply with a quote”。工厂页去掉 Quality control 卡片、出货前检验 FAQ，以及海外对接句子里的 inspection。可塘页去掉 “how it was treated”。叠戴、诞生石、字母、包挂等页去掉质检、分级和染色披露承诺。买家指南里 “问供应商石头是否染色” 保留，因为没有替 JSY 作承诺。OEM 页正文没动。

首页在首屏下加三字段快速报价：邮箱、想做什么、数量或店铺链接。表单地址和 `_next` 不变。购物车标题不在页面里。

---

## 2026-11-24 · 批发页收成一个总页

`/wholesale-crystal-bracelets/` 按三种采购方式重排，网址和 title 没改。保留 10 件混批、独家设计、NDA、样品费抵大货，以及已有石种图。概念图标 Concept image。交期只在运到美国的 FAQ 里引用 OEM 页已有的 15–30 / 7–10 / 25–35 天。表单 action 和 `_next` 没改，并加了店铺链接、8 类买家和感兴趣品类。OEM 页正文没动。

---

## 2026-11-24 · 补上 Apple 已确认的四句

Apple 确认这四句可以写。只加在 `/custom-gemstone-bracelet/`、`/private-label-jewelry/`、`/wholesale-crystal-bracelets/` 的正文、FAQ 和 JSON-LD，并放在询盘表单或询盘入口旁边。没有加金额、期限或其他新说法。

四句原文：
- The sample fee can be credited against the bulk order.
- A customer design can be kept exclusive to that customer.
- We can sign an NDA.
- We provide resellers with a product image pack.

私标页原来写“样品费抵扣要在报价里再约定”，已改成上面第一句，避免和已确认说法冲突。

---

## 2026-11-24 · 主导航、首页快速报价、表单提示，并清掉未确认说法

执行：对标报告的第 1、3、4 条，加上首页清理。Apple 已批准继续优化并发布。

### 导航和页脚
静态页主导航改为 Wholesale、Custom & OEM、Private Label、Bag Charms & Keychains、Guides、Get a Quote。Guides 指向现有的 `/importing-crystal-bracelets-from-china/`，没有新建指南目录。手机菜单同一组链接。首页和仍由脚本渲染的页面，在页面加载后换成同一组链接。页脚按这几组重排。

### 首页
去掉 Your Cart 购物车抽屉。首屏路径下面加 3 个字段的快速报价：姓名、邮箱、想做什么。提交到原来的 FormSubmit，`_next` 仍是 `/thank-you/`，并带隐藏字段 `source=home-quick-quote`。

### 全站表单
每个询盘表单上方加一句：To quote quickly, tell us: your shop type and website, the style or stones, quantity, and the ship-to country and date you need it. 另加可选字段 Where do you sell?（Store / Online / Both）。表单 action 和 `_next` 没改。

### 删掉的说法
首页和全站可见文案里去掉 100% natural gemstones、Natural selection & quality control、check quality、NDA、Quality Inspection 2–3 Days，以及 run QC、质检照片承诺。生产时间只保留 OEM 页已有的 15–30 天生产和 7–10 天发运；7–14 天改成 7–10 天。OEM 页正文没有改。

---

## 2026-11-24 · 删掉三页上未确认的批次照片、处理和质检说法

Apple 没有确认这些承诺，要求删掉。只改 `/custom-gemstone-bracelet/`、`/wholesale-crystal-bracelets/`、`/tiger-eye-bracelets-wholesale/` 的正文和 JSON-LD。

删掉的原句：
- “Ask for photos of the current batch / we can send photos of the current batch”
- “Exact sizes are measured and sent with the sample photos”
- “cracked or cloudy beads are taken out”，以及 “quality checks” 和 “checked against the specification”
- “If a stone is treated or dyed, we say so on the quote”
- “we state any treatment we know of on your quotation”

换成：colour and pattern vary by batch; we confirm details with you before production。

7A 在 PR #9 之前就在虎眼页上，等级名称、款号和 7A 说明保留。表单地址和 `_next` 没改。

---

## 2026-11-24 · 批发页和虎眼批发页加强

执行：按询盘关键词研究加强现有页，不新建 URL。Apple 已批准定制页上线之后做这一步。

### 批发页 `/wholesale-crystal-bracelets/`
Title 改为 Wholesale Crystal & Gemstone Bracelets for Shops。H1 改为 Wholesale crystal and gemstone bracelets for shops。正文覆盖 crystal bracelet wholesale、gemstone / natural stone / stone bracelets、bulk、wholesale beaded bracelets、crystal bracelet wholesale china。成品手链仍是 10 件可混。补了石种图和串珠小节。交期改成随订单确认。去掉本页的 exclusive overseas agent 和 run QC。概念图标 Concept image。

### 虎眼页 `/tiger-eye-bracelets-wholesale/`
Title 改为 Tiger Eye Bracelet Wholesale for Shops。H1 改为 Tiger eye bracelet wholesale for shops。马术 K13/K14 入口卡保留。没有写功效。交期改成随订单确认。

相关页加了正文内链。没有恢复上次删掉的 NDA、样品视频、20+ 石种、分级、样品抵扣、QC 列表、100% Natural、Global Clients、8-step QC。表单地址和 `_next` 没改。

---

## 2026-11-24 · 定制手链页按已批方案改版

执行：Apple 2026-11-24 批准 `/custom-gemstone-bracelet/` 方案，并要求删掉她没有确认的说法。OEM 正文里的 15–30 / 7–10 / 25–35 天和 exclusive overseas agent 没有改。

### 本页
Title 改为 Custom Gemstone Bracelets Wholesale for Shops & Brands。H1 改为 Custom gemstone & crystal bracelets for your store。首屏写明成品手链 10 件可混，不接单条零售。折叠内容展开成可见 H2。Build your spec 五步：石头、珠径、配件、logo 吊牌、包装。表单在页尾。10 条 FAQ 写入 FAQPage。Service 只列定制项名称，没有价格。本页页头改用上半部日用 logo。概念图标 Concept image。没有客户 logo 的图才用；带 “YOUR BRAND” 的品牌合集图没有放上。

### 抢词
首页 title 改为 Natural Stone Bracelets Wholesale 方向。How it works 的 title 改为 How a Custom Bracelet Order Works，并去掉 meta 里的 8-step QC 和固定交期。约 15 个相关页加了正文内链。

### 删掉的未确认说法
全站可见文案里去掉：NDA available on request；样品附照片和视频；20+ natural stones；按颜色和尺寸分级；把批准样品当作返单标准；样品费抵大货；Quality checks (QC) 列表；100% Natural Gemstones；Global Clients Worldwide；8-step QC。首页信任条和 home 脚本里的对应句子一起改了。周围句子改成仍能读通。

---

## 2026-11-24 · 马术页正式上线核对

执行：Apple 于北京时间 2026-11-24 08:20 确认预览按该版本上线。PR https://github.com/gaogaoapple/jsycrystal-site/pull/6 已合并。审定头是 `55ffdadc6ec1fc788f4380342182d07e3a8dd8ed`。合并提交 `6f6edd18c97995b948ebb8eb52cee42b111ee336`。相对当时 main `e5b691d` 只含马术页、两张入口卡、sitemap、本日记和静态脚本里的新路径。没有改 OEM 正文交期，没有混入其他改动。

合并前该头的 check-runs 为 0，combined status 没有具体检查项。这不是 CI 通过。

GitHub Pages run https://github.com/gaogaoapple/jsycrystal-site/actions/runs/45296396849 ，`conclusion: success`，headSha 就是这个合并提交。

正式站 https://jsycrystal.com/equestrian-keychains-bag-charms/ 。桌面 1280×900、手机 390×844：八张马术图 naturalWidth 都大于 0；手机无横向溢出；导航贴顶。按钮点击和直接打开 `#inquiry-form` 时表单顶到导航底 16px，邮箱完整可见（桌面导航底 76、邮箱顶 121、底 171；手机导航底 69、邮箱顶 114、底 164）。包挂页和虎眼页的入口卡能打开本页。sitemap 含本页。页头是上半部日用 logo，可见文字没有 10 pcs、100、WhatsApp、Factory Direct、价格。图注仍是 Concept image。祝福刻字和 LA DE LA SUERTE 仍在。

没有登录邮箱，没有发信，没有提交表单。收件未验证，不能写成询盘全链路已通。

---

## 2026-11-23 · 马术钥匙扣与包挂落地页（预览分支，未合并、未发布）

执行：基于 main `e5b691d` 开分支 `cursor/equestrian-keychains-8167`。只做预览，不合并，不发布，不提交测试询盘。

### 素材
Apple 确认的 JSY Equestrian Collection 目录 PDF 只作裁图参考，没有放进仓库，页面也不提供下载。从 PDF 高分辨率渲染后重裁，去掉价格条、US$、MOQ、WhatsApp、电话、EXW、目录页眉，以及带 Factory Direct 字样的圆形 logo。压成宽 1600 以内的 webp，并写上宽高。封面场景图保留图上已有的 “Styling illustration. Bag not included.”。K04 圆牌图在 PDF 第 3 页，有可用产品图，已放上。

### 页面
新页 `/equestrian-keychains-bag-charms/`。首屏是封面场景、短标题、一句给 tack shop 的好处、一个询价按钮。下面四个短卖点，再按 Stable Stories K01–K03、Inspirational Rider Keepsake Tag K04、Rider’s Blessing K05–K09、Carry Good Fortune K10–K12、套装 K13/K14 分组。图下都标 Concept image。除 K13/K14 写 tiger’s eye 外，珠子和十字架只写 natural stone。金属只写 stainless steel hardware，不写防水、不褪色或防锈。刻字和款名原样出现，并写明不是石头或产品的功效。不写起订件数，只写询价时确认。JSY 在可塘协调合作工厂，不是自有厂。

`/custom-beaded-bag-charms-keychains/` 和 `/tiger-eye-bracelets-wholesale/` 各加一张小图入口。sitemap 加入新页。`assets/site-20261122.js` 把新路径列入静态页，并让本页表单主题保持 “Website inquiry – Equestrian Collection”，否则现有脚本会把主题改成泛用的 Website inquiry。表单端点、`_next`、邮箱和留言必填没有改。本页没有放 10–49 的数量档，避免写成站内 10 件起订。

### 2026-11-23 本页去掉起订量
只改马术页。页脚原模板 “Wholesale from 10 pcs, mixed” 改为 “Ask for a quote”，链到本页询价。页头整徽底部有 Factory Direct 一类小标，本页改用已有的上半部日用 logo `media/jsy-crystal-jewelry-logo-top-160.webp`，没有重画。其他页的 10 件成品手链口径不动。

### 2026-11-23 预览修订
买家可见文案改成每组一句商品说明，去掉“石种未命名所以只写 natural stone”“刻字不是功效”这类内部说明。图注统一为 Concept image。Carry Good Fortune 的产品图和马蹄铁场景图改成同一 3:2 裁切，避免一边很高、旁边留白。全页灰块是懒加载图在整页拼接截图里还没画出来；视口滚到该组后 naturalWidth 大于 0。固定导航出现在全页图中部、顶部白边，是整页拼接把 sticky 头截进去的假象，普通视口里导航在顶部。

### 口径缺口
目录里的价格、100 件起订、EXW 和 WhatsApp 都没有上站。没有登录邮箱，没有发测试信。收件未验证。

---

## 2026-11-23 · 每周 SEO 复盘：私标页去掉 Apple 联系人描述，OEM 页改搜索标题（分支，未合并、未部署）

执行：Grok Bot 每周 SEO 复盘。分支 `cursor/weekly-seo-20261123`，基于 main `2c920b4`。只改两页 `<head>` 的 title / description / og / twitter，正文、表单、JS 版本、sitemap 都没动。

### GSC 基线（final 到 2026-11-20 PT；读取 2026-11-23 约 10:00 SGT）
- 近7天 11-14～11-20：89 曝光、1 点击、平均 18.35；前7天 90 / 0 / 15.11。
- 近28天 10-24～11-20：237 曝光、3 点击、平均 16.56；前28天 52 / 1 / 25.83。美国 147 / 3。
- `/oem-crystal-bracelet-manufacturer/`：28天 20 曝光、0 点击、平均 20.25（近7天 9 / 25.8）；查询 bracelet manufacturer、custom stone-set bracelet manufacturer 落在本页。
- `/private-label-jewelry/`：28天 12 曝光、1 点击、平均 13.17。
- 完整快照：box 上 `/workspace/jsy-seo/weekly-2026-11-23.md`（不在仓库）。
- 这些只是改前基线，不能当成改完就有点击或询盘。下次对比这两页的曝光、点击、平均排名。

### 改了什么
1. `/private-label-jewelry/`：description（含 og、twitter）原来是 “...a project quotation with Apple.”，会出现在 Google 摘要，违反“不出现 Apple 联系人”。改为：“Private label natural stone bracelets for jewelry brands and crystal shops. Your logo tags, cards and gift boxes, coordinated with the bracelets by one team in Ketang, China.” title 由 “Private Label Gemstone Bracelets for Jewelry Brands” 改为 “Private Label Crystal Bracelets for Brands and Shops | JSY Crystal”，贴近 private label crystal bracelets。
2. `/oem-crystal-bracelet-manufacturer/`：title 原 79 字符会被截断，改为 “OEM Crystal Bracelet Manufacturer: Your Stones, Tags & Boxes | JSY Crystal”。description 去掉固定 “15–30 day production”，改为买家步骤：“Natural stone bracelets under your brand: choose stones and bead size, add logo tags and gift boxes, approve a sample, then order from 10 pieces mixed.” 正文里的 15–30 天和快递/海运时长没动，待定。
3. `/custom-gemstone-bracelet/` 11-22 刚改过 title，本周不动，等数据。

### 验证（本地）
- `python3 tools/jsy_site.py check`：problems 0。
- Headless Chrome 渲染两页：title 正确，H1 不变；渲染正文里没有 Apple、WhatsApp、925、pearl、24 hours、price list、catalog。
- 没有提交表单，没有登录邮箱。

### 待办
- 合并后核对 Pages run 与线上 title/description；对两页在 GSC 请求编入索引。
- OEM 页正文的固定交期（15–30 天、7–10 天、25–35 天）是否像混金属页一样改成“随订单确认”，请 Apple 定。

---

## 2026-11-22 · 混金属手链页 Dot 概念图上线

执行：用户要求从 Notion 或邮箱发件箱里找 Dot 生成的概念图，放到网站上。本轮只改 `/mixed-metal-beaded-bracelets/` 的必要图文和本日记。首字母页、包链页没有准确的对应图，没有改。发件箱未登录，没有再请求登录。

### 素材来源
- Notion 页：https://app.notion.com/p/4157b006575a81baa502efbf9687095b （Dot 混金属概念图）。
- 用了三张已经目视检查过的概念图，压成 webp，宽高写在 `img` 上：
  - `media/mixed-metal-beaded-bracelets-smoky-quartz-concept.webp`：烟晶 + 金银色珠，1000×1000，约 25KB。首屏产品图，`fetchpriority=high`，不 lazy。
  - `media/mixed-metal-beaded-bracelets-clear-quartz-concept.webp`：白水晶 + 金银色珠，1000×1000，约 23KB。产品卡，lazy。
  - `media/mixed-metal-beaded-bracelets-gift-concept.webp`：人物礼赠横图，1400×788，约 110KB。放在产品卡旁边作辅助，lazy。人物不进首屏，也不是小圆图。
- 图上原有 “Concept illustration” 字样保留。页内说明再写一遍：不是实拍、不是客户订单、不能证明金属。礼赠图上的 Sage Companions 是设计名，不是客户；盒子上的 JSY 是本品牌日用标记，不是买家 logo。没有重画，没有拿掉概念属性，没有用无关品牌或客户 logo。
- 没有用包装特写，没有客户案例，没有用手链图去填首字母页或包链页。

### 改了什么
1. 原来的纯文字首屏改成大产品图、短标题、一句买家利益、一个 “Request a quote”。利益句只说可塘一个团队协调石材、金属风格和品牌包装，成品手链 10 件起可混。吊牌和礼盒最低量仍在规格和 FAQ 里，按设计确认。
2. 本页去掉 15–30 天、快递 7–10 天、海运 25–35 天，以及 “exclusive overseas agent”、质检步骤和 “run QC”。时间和样品费改成随订单确认。不写免费 mockup 或免费样品。不新编工艺。
3. 天然石仍写不防水、不防汗。不锈钢和黄铜镀金的防水表述保留，并写明只适用于金属配件，不延伸到整条成品。
4. 长规格、护理、流程、FAQ 收进折叠，HTML 还在。本页藏起和页头重复的黑色次导航，避免手机首屏被挤掉标题和按钮。共享圆图样式只在本页盖过。
5. 询价表单地址、字段、`_next` 没动。全站锚点间距（导航高度 + 16px）没改。

### 验证（合并前，本地）
- `python3 tools/jsy_site.py check`：problems 0。
- `node --check assets/site-20261122.js`：通过（脚本本轮未改）。
- Headless Chrome 1280×900 与 390×844：首屏产品图加载（1000 宽、不 lazy），按钮和直接打开 `#inquiry-form` 时表单顶到导航底 16px，邮箱完整可见。桌面邮箱顶 121、底 171，导航底 76；窄屏邮箱顶 114、底 164，导航底 69。折叠可打开。本页站内链接本地都是 200。控制台 error 0，横向溢出 0。没有提交表单。

### 口径
JSY 在可塘协调合作工厂，不是自有厂。没有写固定交期、公开价格、exclusive overseas agent、疗效、ethical、环保或溯源。收件仍未验证：没有登录邮箱，没有发测试信。

### 线上核对
合并提交 `dedb201817acedd70cf1e224244c198116d2c916`（PR https://github.com/gaogaoapple/jsycrystal-site/pull/3 ）。GitHub Pages run https://github.com/gaogaoapple/jsycrystal-site/actions/runs/44984442161 ，`conclusion: success`，headSha 就是这个合并提交。合并前该提交的 check-runs 为 0，combined status 没有具体检查项；这不是 CI 通过。
正式站桌面 1280×900、窄屏 390×844：首屏烟晶概念图 1000×1000、不 lazy，按钮可见；按钮点击和直接打开 `#inquiry-form` 时表单顶到导航底 16px，邮箱完整可见（桌面邮箱顶 121、底 171，导航底 76；窄屏邮箱顶 114、底 164，导航底 69）。折叠可打开。控制台 error 0，无横向溢出，本页图片请求无 4xx。表单 action 仍是 `https://formsubmit.co/84de44e7c16b22f5baa08c38d60c1461`，`_next` 仍是 `https://jsycrystal.com/thank-you/`。没有提交测试信，没有登录邮箱。收件仍未验证。

---

## 2026-11-22 · 定制手链页首屏与询价负担（分支，未合并、未部署）

执行：Apple 2026-11-22 要求继续优化询盘，优先 `/custom-gemstone-bracelet/`，不要再堆新主题页。本分支 `cursor/custom-bracelet-hero-8167`，基于当时最新 `main`（`6d7fa8e`，已含 11-19 混金属、11-20 包链、11-21 字母珠页）。已于 2026-11-22 合并进 main 并完成 Pages 部署。见下面的线上核对。

### GSC 基线（11-21 读取 final，PT 日期 10-22～11-18）
- 全站：204 曝光，3 点击，平均排名 17.14。
- 美国：141 曝光，3 点击，平均排名 19.27。
- `/custom-gemstone-bracelet/`（带斜杠，canonical）：73 曝光，0 点击，平均 11.04。
- 无斜杠 URL：41 曝光，0 点击，平均 22.02。canonical 仍是带斜杠，这次不改 URL。
- 查询：custom gemstone bracelet 16 曝光、平均 11.88；custom stone-set bracelet manufacturer 31 曝光、平均 12.65。
- 这些数字只是改前基线。**不能当成改完就会有点击或询盘。** 下次比较同一页带斜杠的曝光、点击、平均排名，以及上面两个查询。没有新数据之前不要写“已经变好”。

### 改了什么
1. **搜索标题和描述**（URL / canonical 不动）：title 改为 “Custom Gemstone Bracelets for Crystal Shops | JSY Crystal”。描述改成给水晶店、精品店、礼品店的一句采购说明，10 件可混只指成品手链，吊牌和包装按设计确认。没有写价格、manufacturer、固定交期。
2. **首屏**：去掉长段落和右侧小圆图。左边是裁掉 “JSY / M-D3” 和 “Sage Companions” 字样后的 M-D3 白底双条概念图（`media/custom-gemstone-bracelet-green-stone-concept.webp`，约 21KB，1200×566，`fetchpriority=high`，不 lazy）。旁边短标题 “Custom gemstone bracelets”、一句给店主的利益、一个 “Get a custom quote”。图下写明 Concept illustration，不是客户订单或已出货，也不能凭图确认金属等级或产能。Lifestyle 双人礼赠图人物压过产品，没有放上页面。SOURCES 里未过检的包装图没有用。没有重画 logo。
3. **长内容折叠**：规格表、护理、流程、石种、询价清单、FAQ 仍在 HTML 里，默认收起。FAQ 里 “run QC” 和 “Quality checks (QC)” 从本页拿掉，不新写质检细则。“target price” 从本页拿掉。
4. **询价**：必填仍只有 email 和 message。占位改成店型、风格、大概数量即可。选填里去掉和正文重复的 Quantity band，保留一个可选的 Estimated quantity，字段含义不变。说明参考照片请发到 marketing@jsycrystal.com，表单不能上传文件。FormSubmit 地址、`_next`、`_captcha`、`_honey` 没改。没有发信。概念图说明缩短，仍写明不是实拍、不能证明金属。本页藏起重复的黑色次导航。
5. **锚点遮挡**：`header.jsx-hd` 是 `position:sticky; top:0`。点到 `#inquiry-form` 时浏览器把表单顶到视口 0，邮箱标签和输入框被导航盖住。实测改前桌面导航底 76px、邮箱顶 29px，盖住约 47px；窄屏导航底 69px、盖住约 40px。字母珠页和包链页的按钮点击、直接打开 `#inquiry-form` 都一样。车挂页同一模板也中。修复在 `assets/site-20261122.js`：按当前粘性导航的实际高度给表单 `scroll-margin-top`（高度 + 16px），字体、图片和窗口变化后再量一次；若邮箱仍被挡住或锚点落地后表单被挤离导航，就重新滚到表单。静态页在 `ensureSubnav` 之后调用，所以导航高度变化也能跟上。全站引用这个脚本的页面一起生效，没有改各页正文。

### 表单调查（只读，这次没有提交）
- 定制页、`/inquiry/`、`/contact/`、车挂页都是 `POST https://formsubmit.co/84de44e7c16b22f5baa08c38d60c1461`。隐藏字段有绝对地址 `_next=https://jsycrystal.com/thank-you/` 和 `_captcha=false`。定制页必填只有 email、message。
- **前端配置**有证据：源码和这次浏览器里读到的 form action、`_next`、必填字段一致。
- **成功跳转**不能写成已经稳定到本站感谢页。仓库日记里有几次 curl/表单测试记录 302 到 `/thank-you/`。Apple 指出的车挂测试 `TEST – JSY site check` / `JSY-CAR-20261116-0620PST` 提交后到的是 FormSubmit 通用成功页，不是本站感谢页。车挂页源码同样写了 `_next`。所以“代码要求去感谢页”和“那次浏览器实际落到 FormSubmit 页”是两件事。
- **实际收件没有证据。** marketing@ 邮箱这次没有打开，不能把 HTTP 200、表单看得见、或感谢页文案当成邮件已收到。

### 验证（本地预览，不是线上）
- `python3 tools/jsy_site.py check`：problems 0。
- `node --check assets/site-20261122.js`：通过。
- Headless Chrome，桌面 1280×900、窄屏 390×844。字母珠页和包链页各测了按钮点击和直接打开 `#inquiry-form`：表单顶到导航底的间隔都是 16px，邮箱输入框完整在导航下方（例如桌面邮箱顶 121、底 171，导航底 76）。控制台 error 为 0，横向溢出 0。车挂页抽查同样通过。定制页首屏图 naturalWidth 1200、不 lazy，折叠可打开，询价按钮滚到表单。没有提交。`/thank-you/` 仍配置为表单 `_next`，标题是 Thank You — Inquiry Received。这只说明页面存在，不说明邮件已收到。

### 共享模板里仍会重复、这次没改的口径
- `assets/static-shell-20261109.css` 把静态页首屏图收成最大 320px、手机 180px 的圆图。本页用更高优先级样式盖过；其他静态页还是旧样子。
- 多数页页头仍是带 Factory Direct 字样的整徽。
- 企业礼品、车挂、包挂、包链、旅游团等页仍写 15–30 天、快递 7–10 天、海运 25–35 天，以及 “exclusive overseas agent” / “check quality” / mockups。首页时间轴也还在。
- 没有包链、手机挂、眼镜链的对应产品图，这次没有用手链图去冒充。

### 线上核对（正式站，不是本地）
合并提交 `58a69902f5c75d3029098073aa41164693531fe3`。GitHub Pages run https://github.com/gaogaoapple/jsycrystal-site/actions/runs/44982689639 ，`conclusion: success`，对应这个 SHA。
桌面 1280×900 和窄屏 390×844，字母珠页与包链页的按钮点击、直接打开 `#inquiry-form` 都是：导航底到表单顶 16px，邮箱输入框完整在导航下方，控制台 error 0，无横向溢出。定制页线上标题、概念图（1200 宽、不 lazy）、折叠和表单地址与分支一致。没有提交测试邮件，没有登录阿里邮箱。收件仍未验证。

### 下次看什么
- GSC 同一口径：带斜杠定制页的曝光、点击、平均排名；查询 custom gemstone bracelet 与 custom stone-set bracelet manufacturer。和上面的 10-22～11-18 基线比，不要在没有新数据时写改善。
- 另验：FormSubmit 实际跳到哪里，以及 marketing@ 是否收到。这次没发信。

---

## 2026-11-21 · 每日发文：/personalized-initial-letter-bracelets/ 个性化首字母与字母珠手链落地页

执行：Grok Bot（每日发文例程，日历 11-21 项）。提交 311fe0e，约 09:20 Asia/Shanghai 线上确认 200。

### 改了什么
1. **新页** /personalized-initial-letter-bracelets/（静态）。目标词 personalized initial bracelet / letter bead bracelet wholesale，市场 US（CA/AU/GB 通用）。Title「Personalized Initial and Letter Bracelets, Wholesale」；H1 对准天然石搭配首字母吊坠、字母珠或刻字吊牌。三种做法写清楚：单字母吊坠、字母珠拼名字或短词、吊牌刻字母；字母/名字随询价提供，在效果图和样品上确认拼写后再生产；字母吊坠和刻字吊牌可做不锈钢或黄铜镀金，其他字母珠材质可询，不编造具体珠材。护理口径：天然石远离汗液、泳池和长时间浸水，**不写天然石防水或防汗**；不锈钢配件可写防水、不褪色；黄铜镀金写防锈和防水，不写不褪色。规格表、one-stop、4 类买家（店铺、精品店、贴牌品牌、成人礼品/批发；不写儿童款）、6 步流程（含拼写核对）、询价清单、可塘位置、10 条 FAQ、页内表单（`_subject` = Website inquiry – Initial & letter bracelets）、CTA「Tell Us What You Need」。
2. **红线**：无价格/价格区间/目录；JSON-LD 仅 Organization / Service / FAQPage / BreadcrumbList（无 offers/priceRange）。MOQ、交期、运输时长沿用站内口径。不写 925 银/珍珠、ethical 类、WhatsApp/电话、Apple 人名、儿童、欧盟法规、圣诞截单、24 小时回复。
3. **图片**：仓库里没有合适的首字母或字母珠手链实拍或概念图，本页未放产品图；og/twitter 图用官方 logo。
4. **内链**：静态页页脚与 React 页 raw footer 补 Initial & letter bracelets（紧接 Mixed metal beaded bracelets 之后）；同时把此前已上线、但生成脚本里漏掉的 Mixed metal 与 Beaded chains & straps 一并列回 footer() / raw_footer()，避免再跑 shell 时被冲掉。/wholesale-crystal-bracelets/、/mixed-metal-beaded-bracelets/、/wholesale-stackable-bracelet-sets/、/tiger-eye-bracelets-wholesale/、/custom-gemstone-bracelet/、/birthstone-bracelet-sets/ 的 Related 已回链本页。sitemap 39 个 URL（优先级 0.9）；llms.txt 已加入。
5. **JS 版本**：在 `site-20261120.js` 基础上新建 `assets/site-20261121.js`（STATIC_ROUTES 加新路径），全站引用已换；20261120 加入回滚替换表并保留。site-home 未改。

### 验证
- `python3 tools/jsy_site.py check`：problems 0；新页 JSON-LD 可解析，1 个 H1；script 闭合为字面量 `</script>`。
- 线上：/personalized-initial-letter-bracelets/、site-20261121.js、sitemap、llms.txt 均 200；title 正确；线上 sitemap 与 llms.txt 已含新页。
- 本例程要求不发邮件，未提交测试询盘（表单结构与已验证的手链落地页相同）。

### 待办
- GSC：对 /personalized-initial-letter-bracelets/ 请求编入索引。
- 明天 11-22：/pilates-yoga-studio-gifts/（普拉提/瑜伽工作室定制礼；写之前先调研工作室老板的真实用语；出汗场景用不锈钢，天然石远离汗液；页内表单，自有 `_subject`；无价格、无目录；内链配件页）。

---

## 2026-11-20 · 每日发文：/custom-beaded-chains-straps/ 定制串珠包链、手机链、眼镜链与挂绳落地页

执行：Grok Bot（每日发文例程，日历 11-20 项）。提交 7bb1fee，约 09:13 Asia/Shanghai 线上确认 200。

### 改了什么
1. **新页** /custom-beaded-chains-straps/（静态）。目标词 beaded bag strap / phone chain / glasses chain / beaded lanyard，市场 US（CA/AU/GB 通用）。Title「Custom Beaded Chains and Straps, Wholesale」；H1 对准包链、手机链、眼镜链和挂绳。与已上线的短款包挂、钥匙扣和手机挂/短挂绳分开写：本页是更长的链和带；短款手机挂与腕式/短挂绳仍指向 /beaded-phone-charms-straps/。正文写明长度和扣具在效果图和样品上确认；请买家附上包具、手机壳、眼镜或卡扣照片；**包链若需承重，询价时说明，不把每条串珠带都当成承重肩带**。护理口径：天然石远离汗液、泳池和长时间浸水，**不写天然石防水或防汗**；眼镜链和挂绳贴皮肤、手机链常握在手里，建议尽量保持珠子干燥，运动或游泳前取下；不锈钢配件可写防水、不褪色；黄铜镀金写防锈和防水，不写不褪色。规格表、one-stop、4 类买家、6 步流程、询价清单、可塘位置、10 条 FAQ、页内表单（`_subject` = Website inquiry – Beaded chains & straps）、CTA「Tell Us What You Need」。
2. **红线**：无价格/价格区间/目录；JSON-LD 仅 Organization / Service / FAQPage / BreadcrumbList（无 offers/priceRange）。MOQ、交期、运输时长沿用站内口径。不写 925 银/珍珠、ethical 类、WhatsApp/电话、Apple 人名、儿童、欧盟法规、圣诞截单、24 小时回复。
3. **图片**：仓库里没有合适的包链、眼镜链或挂绳实拍或概念图，本页未放产品图；og/twitter 图用官方 logo。
4. **内链**：静态页页脚补 Beaded chains & straps（紧接 Phone charms & straps 之后）；部分 React 页底部产品链同步补上。/custom-beaded-bag-charms-keychains/ 与 /beaded-phone-charms-straps/ 正文、规格表、Related（包挂页 FAQ 与 JSON-LD 一并）回链本页；/crystal-car-charms/ 与 /wholesale-crystal-bracelets/ 的 Related 也已加上。sitemap 38 个 URL（优先级 0.9）；llms.txt 已加入。
5. **JS 版本**：在 `site-20261119.js` 基础上新建 `assets/site-20261120.js`（STATIC_ROUTES 加新路径），全站引用已换；20261119 加入回滚替换表并保留。site-home 未改。

### 验证
- `python3 tools/jsy_site.py check`：problems 0；新页 JSON-LD 可解析，1 个 H1；script 闭合为字面量 `</script>`。
- 线上：/custom-beaded-chains-straps/、site-20261120.js、sitemap、llms.txt 均 200；title 正确；线上 sitemap 与 llms.txt 已含新页。
- 本例程要求不发邮件，未提交测试询盘（表单结构与已验证的配件页相同）。

### 待办
- GSC：对 /custom-beaded-chains-straps/ 请求编入索引。
- 明天 11-21：/personalized-initial-letter-bracelets/（个性化首字母/字母珠手链；B2B，页内表单，自有 `_subject`；无价格、无目录）。

---


## 2026-11-19 · 每日发文：/mixed-metal-beaded-bracelets/ 混金属天然石串珠手链落地页

执行：Grok Bot（每日发文例程，日历 11-19 项）。提交 `c19772b`，约 09:15 Asia/Shanghai 线上确认 200。

### 改了什么
1. **新页** /mixed-metal-beaded-bracelets/（静态）。目标词 mixed metal beaded bracelets / gold beaded bracelet wholesale，市场 US（CA/AU/GB 通用）。Title「Mixed Metal Beaded Bracelets, Wholesale」；H1 对准天然石搭配不锈钢或黄铜镀金。内容保持通用（Apple 尚未确认新线细节，不写具体款名或系列）：可做的组合（天然石 + 不锈钢；天然石 + 黄铜镀金的金感批发款；同一订单可混两种金属和全石手链）；**护理与金属口径**如实写：天然石远离汗液、泳池和长时间浸水，**不写天然石防水或防汗**；不锈钢配件可写防水、不褪色；黄铜镀金写防锈和防水，不写不褪色；报价和样品上标明所用金属。规格表、one-stop、4 类买家、6 步流程、询价清单、可塘位置、10 条 FAQ、页内表单（`_subject` = Website inquiry – Mixed metal beaded bracelets）、CTA「Tell Us What You Need」。金感批发款写明是天然石加黄铜镀金配件，不是实金。
2. **红线**：无价格/价格区间/目录；JSON-LD 仅 Organization / Service / FAQPage / BreadcrumbList（无 offers/priceRange）。MOQ、交期、运输时长沿用站内口径。不写 925 银/珍珠、ethical 类、WhatsApp/电话、Apple 人名、儿童、欧盟法规、圣诞截单、24 小时回复。
3. **图片**：仓库里没有合适的混金属实拍或概念图，本页未放产品图；og/twitter 图用官方 logo。
4. **内链**：静态页页脚与部分 React 页中部链接补 Mixed metal beaded bracelets；/wholesale-crystal-bracelets/ 正文与 Related、/wholesale-stackable-bracelet-sets/ 和 /tiger-eye-bracelets-wholesale/ 的 Related 回链本页。sitemap 37 个 URL（优先级 0.9）；llms.txt 已加入。
5. **JS 版本**：在刚合并的 `site-20261118b.js` 基础上新建 `assets/site-20261119.js`（STATIC_ROUTES 加新路径），全站引用已换；20261118b 加入回滚替换表并保留。site-home 未改（首页仍走已批准的 20261118 包）。

### 验证
- `python3 tools/jsy_site.py check`：problems 0；新页 JSON-LD 可解析，1 个 H1；script 闭合为字面量 `</script>`。
- 线上：/mixed-metal-beaded-bracelets/、site-20261119.js、sitemap、llms.txt 均 200；title 正确；线上 sitemap 与 llms.txt 已含新页。
- 本例程要求不发邮件，未提交测试询盘（表单结构与已验证的配件页相同）。

### 待办
- GSC：对 /mixed-metal-beaded-bracelets/ 请求编入索引。
- 明天 11-20：/custom-beaded-chains-straps/（包链、手机链、眼镜链、挂绳；内链包挂/钥匙扣和手机挂页）。
- 混金属新品若 Apple 确认了具体款式或系列，再回来补细节和实拍，不必另开新 URL。

---

## 2026-11-18 · 叠戴页白屏修复 + 已批准可塘文案（分支，未上线）

执行：本分支 `cursor/fix-stackable-ketang-copy-8167`。**没有合并，没有推 main，正式站尚未更新。** 本地预览不能当成已上线。

### 叠戴页白屏：核对后的原因
线上 `https://jsycrystal.com/wholesale-stackable-bracelet-sets/` 本次仍是 HTTP 200、HTML 约 36KB，但 5 处 script 结束标签写成了 JS 转义 `<\/script>`，字面量 `</script>` 为 0。浏览器只把字面量 `</script>` 当作 script 结束，所以第一个 `<script src="/assets/site-20261118.js">` 一直不结束，后面的正文、H1 和 JSON-LD 都被吃进脚本，页面空白、无障碍树没有正文。首页和 `/custom-gemstone-bracelet/` 的闭合是正常的，所以它们能打开。

仓库里没有落地页生成器。这一页是 2026-11-17 直接提交的静态 HTML（`53447de`）。次日的 `/beaded-phone-charms-straps/` 用的是正确的 `</script>`。全站 HTML 扫描后，只有叠戴页有这种转义闭合。`tools/jsy_site.py check` 原先用正则找 `</script>`，找不到闭合就不解析 JSON-LD，也不报错，所以当时 problems 0 仍能放过白屏。

### 改了什么
1. **叠戴页** `wholesale-stackable-bracelet-sets/index.html`：5 处 `<\/script>` 改成字面量 `</script>`。正文、图片、表单、title 未改。该页原有的 “exclusive overseas agent” 句子不在本次文案包里，没有顺手改。
2. **回归检查** `tools/jsy_site.py check`：用 HTML 解析器检查每个页面的 script 是否真正闭合；未闭合（包括把结束标签写成 `<\/script>`）记为问题并让检查失败。script 内部合法的 `<\/script>` 字符串（外面仍有真正的 `</script>`）不算错。JSON-LD 必须能解析。检查开始时用一段故意写错的样例自测，确认检测器会拦住它。不能只看 HTTP 200。
3. **已批准可塘文案**（附件核心，不是全文重写）。SEO title、URL、canonical 未改。
   - 首页首屏、信任条里的 `20+ / Years Manufacturing`、`#why-us` 四张卡、`#about`（去掉 “100% Natural / No synthetic”，补 `/about/`）。首页是 React 覆盖静态 HTML 的，所以同时改了预渲染 HTML、`assets/home-image-20261118.js`（由 20261116 复制后只换这些句子）和 `assets/site-home-20261118.js`。`index.html` 与 `404.html` 一起改指向新的 site-home。旧包保留。首页时间轴整段按文案包没有改。
   - `/about/`：首屏角色、What we do、把原来的 How orders run 换成 “How we work together” 五步。去掉 exclusive overseas agent、15–30 天和验货承诺。法律名称仍是 Shanwei Jingshenyuan Jewelry Co., Ltd.。标题未改。后面的 What we handle / What we supply / Who you deal with 没有整段重写。
   - `/custom-gemstone-bracelet/`：选择表、护理句、四步流程、CTA 和表单旁说明。首屏事实条里的 “Bulk 15–30 days after approval” 改为 “Production and shipping times confirmed with your order”。10 件可混只写成成品手链，吊牌和包装按设计确认。FAQ 里同一条交期承诺与 JSON-LD 一起改成 “confirmed with your order”。表单字段、FormSubmit 地址、`#inquiry-form`、按钮 “Send inquiry →” 保留。没有提交测试询盘。
4. **站点脚本** `assets/site-20261118b.js`：只比 `site-20261118.js` 多一行，定制页的表单说明用已批准句子；其他页面的说明不变。静态页的 script 引用改到这个新文件，是为了避免旧脚本把定制页说明写回去。`/beaded-phone-charms-straps/` 只改了这一处 script 文件名，正文没有动。

### 验证（本地，不是线上）
- `node --check`：`site-home-20261118.js`、`site-20261118b.js`、`home-image-20261118.js` 通过。
- `python3 tools/jsy_site.py check`：problems 0。含 script 开闭自测和全站 HTML 扫描；JSON-LD 可解析。
- 本机 `python3 -m http.server` + headless Chrome（桌面 1280×900，手机 390×844）打开叠戴页、首页、`/about/`、`/custom-gemstone-bracelet/`：
  - 四页都有可见 H1 和正文；控制台 error 和 pageerror 为 0；没有横向溢出。
  - 叠戴页 H1 “Wholesale Stackable Bracelet Sets, from 10 pieces, mixed”，虎眼套装图 naturalWidth 1000。懒加载的产品图滚进视口后也能加载。
  - 首页 H1 “Natural Stone Bracelets for Crystal Shops, Boutiques & Gift Stores”；可见文字里没有 “Years Manufacturing”“on time, every time”。优势四卡和 About 入口与批准文案一致，“Read more about JSY” 指向 `/about/`。
  - About H1 “Based in Ketang, working with partner factories”。这页正文没有新照片，页头沿用原有 logo。
  - 定制页选择表、护理句、表单说明可见。`#inquiry-form` 仍在；字段和 `https://formsubmit.co/84de44e7c16b22f5baa08c38d60c1461` 未改；按钮仍是 “Send inquiry →”。
  - 首页首屏 “Submit Your Inquiry” 进入 `/inquiry/#inquiry-form`，表单在页面上。About 的 “Submit Your Inquiry” 同样进入该锚点。定制页 “Get a custom quote” 滚到本页 `#inquiry-form`（平滑滚动结束后表单顶到视口）。叠戴页 “Tell Us What You Need” 指向本页 `#inquiry-form`。**没有提交表单，没有发信。**

### 还没做 / 不要误读
- 正式站仍是修之前的版本，叠戴页线上仍会白屏，直到这个分支合并进 main 且 Pages 部署成功。
- 首页时间轴、`/factory/`、`/ketang/`、`/how-it-works/` 不在本包，没有改。叠戴页正文里原有的 exclusive overseas agent 一句也没改。
- 首页 About 右侧仍是既有官方整徽（徽上原有 Factory Direct 字样）。没有新生成图片，也没有用视频帧。
- 表单能打开不等于询盘已经送达。这次没有做线上提交验收。

---

## 2026-11-18 · 每日发文：/beaded-phone-charms-straps/ 天然石手机挂与手机挂绳落地页

执行：Grok Bot（每日发文例程，日历 11-18 项）。提交 `c4b4c1e`，约 09:08 Asia/Shanghai 线上确认 200。

### 改了什么
1. **新页** /beaded-phone-charms-straps/（静态）。目标词 beaded phone charm / phone strap wholesale / custom phone charm，市场 US（CA/AU/GB 通用）。Title「Beaded Phone Charms and Phone Straps, Wholesale」；H1 对准手机挂与挂绳、10 件起可混。内容：可做的产品（短串珠手机挂、串珠手腕/短挂绳、与包挂/钥匙扣/手链的配套礼盒、logo 吊牌/卡片）；**汗液与日常使用**一节如实写：手机常握在手里，天然石远离汗液、泳池和长时间浸水，**不写天然石防水或防汗**；不锈钢配件可写防水、不褪色；黄铜镀金写防锈和防水，不写不褪色。扣具以不锈钢钩扣、圆环为主，具体卡扣或壳型请买家随询价附照片，不承诺兼容所有手机壳。规格表、one-stop、4 类买家、6 步流程、询价清单、可塘位置、9 条 FAQ、页内表单（`_subject` = Website inquiry – Phone charms & straps）、CTA「Tell Us What You Need」。更长的包链、眼镜链、挂绳可同单询问，暂不链未上线页面。
2. **红线**：无价格/价格区间/目录；JSON-LD 仅 Organization / Service / FAQPage / BreadcrumbList（无 offers/priceRange）。MOQ、交期、运输时长沿用站内口径。不写 925 银/珍珠、ethical 类、WhatsApp/电话、Apple 人名、儿童、欧盟法规、圣诞截单、24 小时回复。
3. **图片**：复用仓库已有概念图（包挂 + 手机挂同框），另存为 keyword 文件名 `media/beaded-phone-charms-straps-natural-stone-concept.webp`；alt 准确并标注 Concept visualization，首图 fetchpriority。
4. **内链**：静态页页脚与 React 原始页脚加 Phone charms & straps；/custom-beaded-bag-charms-keychains/ 正文列表、相关段、FAQ 及 /crystal-car-charms/ 的 Related 回链本页。sitemap 36 个 URL（优先级 0.9）；llms.txt 已加入。
5. **JS 版本**：新建 `assets/site-20261118.js`（STATIC_ROUTES 加新路径），全站 HTML 和 `tools/jsy_site.py` 引用已换；20261117 加入回滚替换表并保留。site-home 未变。

### 验证
- `python3 tools/jsy_site.py check`：problems 0；新页 JSON-LD 可解析，1 个 H1。
- 线上：/beaded-phone-charms-straps/、site-20261118.js、概念图、sitemap、llms.txt 均 200；title 正确；线上 sitemap 已含新页。
- 本例程要求不发邮件，未提交测试询盘（表单结构与已验证的包挂页相同）。

### 待办
- GSC：对 /beaded-phone-charms-straps/ 请求编入索引。
- 明天 11-19：/mixed-metal-beaded-bracelets/（新品细节若 Apple 尚未确认，保持通用写法）。

---

## 2026-11-17 · 每日发文：/wholesale-stackable-bracelet-sets/ 批发叠戴手链套装落地页

执行：Grok Bot（每日发文例程，日历 11-17 项）。提交 `53447de`，约 09:13 Asia/Shanghai 线上确认 200。

### 改了什么
1. **新页** /wholesale-stackable-bracelet-sets/（静态）。目标词 wholesale stackable bracelet sets / bracelet stack sets，市场 US（CA/AU/GB 通用）。Title「Wholesale Stackable Bracelet Sets, from 10 Pieces」；H1 对准叠戴套装、10 件起可混。内容：为何店铺卖套装（成套造型、可整套或拆开单卖）；起订按手链件数计，三条一套计 3 件；现成虎眼三件套（M-10 黄/红/蓝、M-07 虎眼+金曜石+火山石、M-05 虎眼+火山石+木珠，链到虎眼批发页对应锚点）；也可用常规批发石种（紫水晶、粉晶、黄水晶、白水晶）做配色套装；规格表、one-stop、4 类买家、5 步流程、询价清单、可塘位置、11 条 FAQ、页内表单（`_subject` = Website inquiry – Stackable bracelet sets）、CTA「Tell Us What You Need」。
2. **红线**：无价格/价格区间/目录；JSON-LD 仅 Organization / Service / FAQPage / BreadcrumbList（无 offers/priceRange）。MOQ、交期、运输时长、珠数沿用站内口径。天然石不写防水；不锈钢隔珠可写防水、不褪色，黄铜镀金只写防锈和防水。不写 925 银/珍珠、ethical 类、WhatsApp/电话、Apple 人名、儿童、欧盟法规、圣诞截单、24 小时回复。
3. **图片**：复用仓库已有虎眼套装实拍，另存为 keyword 文件名：`media/wholesale-stackable-bracelet-sets-tiger-eye-yellow-red-blue.webp`（首屏）、`…-obsidian-lava.webp`、`…-lava-wood.webp`；alt 准确，首图 fetchpriority，其余 lazy load。配色示例复用已有产品图。
4. **内链**：静态页页脚与 React 原始页脚加 Stackable bracelet sets；/wholesale-crystal-bracelets/ 正文和 Related、/tiger-eye-bracelets-wholesale/ 叠戴段落和 Related、/birthstone-bracelet-sets/ 与 /crystal-car-charms/ 的 Related 回链本页。sitemap 35 个 URL（优先级 0.9）；llms.txt 已加入。
5. **JS 版本**：新建 `assets/site-20261117.js`（STATIC_ROUTES 加新路径），全站 HTML 和 `tools/jsy_site.py` 引用已换；20261116b 加入回滚替换表并保留。site-home 未变。

### 验证
- `python3 tools/jsy_site.py check`：problems 0；新页 JSON-LD 可解析，1 个 H1。
- 线上：/wholesale-stackable-bracelet-sets/、site-20261117.js、三张套装图、sitemap、llms.txt 均 200；title 正确；线上 sitemap 已含新页。
- 本例程要求不发邮件，未提交测试询盘（表单结构与已验证的批发页相同）。

### 待办
- GSC：对 /wholesale-stackable-bracelet-sets/ 请求编入索引。
- 明天 11-18：/beaded-phone-charms-straps/。

---

## 2026-11-16 · 每周 SEO 复盘（GSC 数据截至 11-13）+ 两个高展示页改标题和描述

执行：Grok Bot（每周 SEO 复盘例程）。

### GSC 读数（sc-domain:jsycrystal.com，只读，2026-11-16 读取，数据最新到 11-13）
- 近 7 天（11-07～11-13）：0 点击，90 展示，平均排名 15.1；美国 68 展示。
- 近 28 天（10-17～11-13）：3 点击，163 展示，CTR 1.8%，平均排名 17.1；美国 2/114。
- 搜索词（28 天，展示/排名）：custom stone-set bracelet manufacturer 32/13.9（7 天 13/9.0）；custom gemstone bracelet design 10/32.9（7 天 8.3）；custom gemstone bracelets 10/34.0（7 天 21.7）；custom gemstone bracelet 5/10.8；jsy designs 4/9.0；新出现 wholesale stone bracelets 2/72.5、wholesale crystal bracelets 1/11.0、custom stone bracelets 1/13.0。
- 落地页（7 天，展示/排名）：/custom-gemstone-bracelet/ 52/10.6；/ 15/17.3；/oem-crystal-bracelet-manufacturer/ 11/15.7；/private-label-jewelry/ 4/6.3；/wholesale-crystal-bracelets/ 4/62.8；/choose-gemstone-bracelet-wholesale-supplier/ 3/6.3。全部 0 点击。
- 收录：已编入索引 22（11-09 基线 8），未编入 61；「已发现未编入」10（/about/、/how-it-works/、/ketang/、7 个旧产品页）；「已抓取未编入」3，验证失败（/products/citrine-crystal-bracelet/、无斜杠 /importing-crystal-bracelets-from-china、/ketang）；重定向错误/5xx/404/软 404 验证进行中。
- Sitemap：成功，11-15 读取，发现 33 个 URL。
- 和 11-09 基线（08-13～11-07：20 点击/189 展示/排名 21.2）比：排名从 21 升到 15～17，收录 8→22；点击仍少，询盘 0。

### 抽查（web 搜索工具，非 Google 原始排名）
- 能看到 jsycrystal.com：OEM crystal bracelet manufacturer（第 1）、private label crystal bracelets（第 3）、custom crystal bracelet manufacturer China（第 1）、"best custom crystal bracelet factory for small boutiques with low MOQ"（第 1）、品牌词。
- 看不到：custom gemstone bracelets、wholesale natural stone bracelets、wholesale crystal bracelets、custom beaded bag charms wholesale、wholesale tiger eye bracelets、crystal car charms wholesale。

### 改了什么（有展示没点击 → 改标题和描述，正文不动）
1. /custom-gemstone-bracelet/：title、og/twitter title 改为「Custom Gemstone Bracelets: Your Design, Logo & Box, from 10 Pcs | JSY Crystal」；description 改为买家视角（选天然石、珠径、长度、配件、logo 吊牌、礼盒；先打样；10 件起；发想法来询价）。
2. /oem-crystal-bracelet-manufacturer/：title 改为「OEM Crystal Bracelet Manufacturer in China — Your Brand, from 10 Pcs | JSY Crystal」，description 同步收紧。
- 红线检查：无价格、无目录、无 free、无回复时限、无 925 银/珍珠/ethical 类词。`python3 tools/jsy_site.py check` problems 0。

### 下周看什么
- 这两个页 7 天 CTR 是否从 0 变化；custom gemstone bracelets 排名（7 天 21.7）。
- GSC：对改过的两页和 /crystal-car-charms/ 请求编入索引；「已发现未编入」的 /about/、/how-it-works/ 继续加内链。
- 每日发文继续按日历。

---

## 2026-11-16 · 每日发文：/crystal-car-charms/ 天然石车挂与后视镜挂饰落地页

执行：Grok Bot（每日发文例程，日历 11-16 项）。提交 `d3b48d7`，约 09:3x Asia/Shanghai 线上确认 200。

### 改了什么
1. **新页** `/crystal-car-charms/`（静态）。目标词 crystal car charms / rearview mirror charms / crystal suncatcher，市场 US（CA/AU/GB 通用）。Title「Crystal Car Charms and Rearview Mirror Charms, Wholesale」；H1 对准车挂、10 件起。内容：可做的产品（后视镜挂饰、suncatcher、车挂+钥匙扣套装、车挂+手链礼盒、logo 吊牌/卡片）；**日晒与高温**一节如实写：紫水晶、粉晶、黄水晶及染色珠长时间直晒会褪色，**不承诺不褪色**，可建议较稳定的石头（白水晶、虎眼、黑曜石）并在样品上确认；不锈钢配件不生锈不褪色，黄铜镀金只写防锈、不写不褪色；挂饰尽量短轻、不挡视线，提醒店家让顾客自查当地对后视镜挂物的规定（未写具体州法）；suncatcher 的多面棱镜一般是玻璃，按需做（其他材质只简短提）。规格表、one-stop、4 类买家、6 步流程、询价清单、可塘位置、9 条 FAQ、页内表单（`_subject` = Website inquiry – Car charms）、CTA「Tell Us What You Need」。
2. **红线**：无价格/价格区间/目录；JSON-LD 仅 Organization / Service / FAQPage / BreadcrumbList（无 offers/priceRange）。MOQ、交期、运输时长沿用站内口径。不写 925 银/珍珠、ethical 类、WhatsApp/电话、Apple 人名、儿童、欧盟法规、圣诞截单。
3. **图片**：仓库没有车挂实拍或合适的图，本页不放正文图片；og:image 用官方 logo。
4. **内链**：静态页页脚与 React 原始页脚加 Car charms；`/custom-beaded-bag-charms-keychains/` 正文“we also make crystal car charms”和 Related 回链本页；本页链到包挂、批发、定制、私标、OEM、企业礼品、factory、ketang、inquiry。sitemap 34 个 URL（优先级 0.9）；llms.txt 已加入。
5. **JS 版本**：新建 `assets/site-20261116b.js`（STATIC_ROUTES 加新路径），全站 HTML 和 `tools/jsy_site.py` 引用已换；20261116 加入回滚替换表并保留。site-home 未变。

### 验证
- `python3 tools/jsy_site.py check`：problems 0；新页 JSON-LD 可解析，1 个 H1。
- 线上：/crystal-car-charms/、site-20261116b.js、包挂页、sitemap、llms.txt 均 200；title 正确；线上 sitemap 已含新页；页内全部站内链接 200；表单 `_subject` 正确。
- 本例程要求不发邮件，未提交测试询盘（表单结构与已验证的包挂页相同）。

### 待办
- 有车挂实拍或概念图后补图（标注 Concept visualization）。
- GSC：对 /crystal-car-charms/ 请求编入索引。
- 明天 11-17：/wholesale-stackable-bracelet-sets/。

---

## 2026-11-16 · 旧 React 包运行时覆盖文案：去掉功效说法、24 小时承诺、Factory direct、WhatsApp；8 个旧产品页移除 Product 结构化数据

执行：Grok Bot（Apple 已授权改站发布；起因是 Dot 2026-11-16 核实：首页源码写“尽快回复”，浏览器渲染后却显示“24 小时内回复”，产品卡还有 stress relief / Master Healer，页脚有 Factory Direct；Google 也提示旧产品页结构化数据缺价格、评价）。提交 `1d29c42`，Pages run 43738446102 success（约 00:58 Asia/Shanghai 上线）。

### 原因
非静态页（首页、/contact/、/inquiry/、/how-it-works/、/private-label-jewelry/、/projects/、/travel-group-gifts/、404 和 8 个旧产品页）加载 site JS 后，会再懒加载旧 React 包（首页 `home-image-20261109.js`，其他页 `whatsapp-20261020.js`）。旧包里编译了 Home.tsx / Shop.tsx / ProductDetail / JSYContactV2 / Footer 的老文案和 8 个产品的老描述，运行时整块渲染覆盖静态 HTML，所以只改静态文字不够。

### 改了什么
1. **新版旧包（保留旧文件回滚）**：`tools/patch_legacy_bundle_20261116.py` 由旧包生成 `assets/home-image-20261116.js`（首页）和 `assets/legacy-20261116.js`（其他非静态页），逐条替换文案并对每条做“必须命中”检查。新入口 `assets/site-20261116.js`、`assets/site-home-20261116.js` 只改了 import 路径；`tools/jsy_site.py` 指向新 JS，20261114 加入回滚替换表；全站 HTML 引用已更新。
2. **回复时限**：所有 within 24 hours / 24h / 24 Hours / “48 hours” 改为 as soon as possible / Promptly / Prompt Replies。
3. **功效说法**：8 款产品描述改为客观描述（颜色、天然包裹体、6–12mm 珠径、弹力绳、尺寸/logo 吊牌/包装可定制），去掉 Brazilian / Madagascar 等未核实产地；产品标签 healing/spiritual/protection 改为 custom/wholesale/gift；private label 与 projects 页的“石头-寓意”表（Tranquility & Protection、Abundance & Prosperity、Manifestation 等）改为颜色/外观；wellness/crystal healing 改为 lifestyle；图片 alt 去掉 Master Healer、Venus Hair Stone。
4. **不宣称自有工厂**：Factory Direct / Factory-direct 全部改为 One-Stop Supplier / Partner Workshops / “One-stop custom bracelet supplier in Shanwei, Guangdong, coordinating partner workshops”；页脚 “manufacturer … world's premier colored gemstone hub” 改为一站式口径；`/factory/` 标题去掉 Factory-Direct（改为 Coordinated Crystal Bracelet Production in Shanwei），“Factory-direct terms” 卡片改为 “One coordinated order”；`/choose-gemstone-bracelet-wholesale-supplier/` 中“由那一家工厂 factory-direct 供货”改为一站式协调合作工坊。
5. **未核实数字**：“20+ Years Experience / Years of Experience / 20+ years of experience” 全部去掉（改为 One-stop、Prompt replies 等）。
6. **WhatsApp**：旧包里 wa.me 链接、电话号码、“Chat on WhatsApp Now”“Copy WhatsApp number”等改为邮箱 / 询价页；表单旧的“WhatsApp / Social”字段文案改为 Other contact。源码中已无 wa.me 和电话号码，site JS 里的 WhatsApp 清理代码保留作保险。
7. **价格**：旧包里残留的 Shopify 演示价格（priceRange、variant price）全部置 0（页面本不显示）；旧询价表单里的预算档 “Under $5 USD / pc … Above $50” 改为 Entry level / Mid-range / Premium / Not sure yet。“Children's sizing available” 改为 Custom wrist sizes；“catalog” 类标签改为 Shop / All Styles / standard designs。
8. **结构化数据**：8 个旧产品页（amethyst、citrine、clear-quartz、rose-quartz、golden-obsidian、silver-obsidian、gold-rutilated-quartz、four-seasons-phantom-quartz）删除 Product JSON-LD，保留 Organization 和 BreadcrumbList，未加任何 price/offers/rating/review；与 3 个新产品页一致。meta / og / twitter 描述同步去掉功效和产地说法。

### 验证
- `python3 tools/jsy_site.py check`：problems 0；两个新包 `node --check` 通过。
- 线上 headless Chrome 渲染 18 个页面（首页、/shop/、/inquiry/、/contact/、/factory/、/how-it-works/、8 个旧产品页、/private-label-jewelry/、/projects/、/travel-group-gifts/、/choose-gemstone-…/）：违禁词（24 hours、24h、within 24、healer、stress、calming、protection、negative energy、wealth、manifestation、abundance、prosperity、unconditional love、factory direct、years experience、whatsapp、wa.me、healing、spiritual）可见文字命中 **改前 135 处 → 改后 0 处**；属性和 JSON-LD 也为 0；页面无 “$数字” 价格。
- 首页截图 `/workspace/jsy_home_check_20261116.png`（1280×4000）和整页截图 `/workspace/jsy_home_check_20261116_fullpage.png`，布局与改前一致。
- 测试询盘：从线上 /inquiry/ 表单提交 1 条（name「TEST – JSY site check」，email marketing@，message 写明 TEST ONLY），跳转到 `https://jsycrystal.com/thank-you/`。

### 待办
- 静态页里个别 “manufacturer” 类 SEO 用词（如 /oem-crystal-bracelet-manufacturer/）未动，属于既有关键词策略。
- GSC：可对 8 个旧产品页请求重新抓取，让 Google 更新结构化数据报告。

---

## 2026-11-14 · 全站文案：不写免费、不承诺回复时限、圣诞改全年下单

执行：Grok Bot（Apple 2026-11-14 决定：不写免费、不承诺、只说尽快，赶不上圣诞了，关注全年）。本批为文案修订，未发测试询盘。提交 `7dccd7b`，Pages run 43540673447 success（约 09:27 Asia/Shanghai 上线）。

### 改了什么
1. **不再承诺回复时限。** 全站去掉 “within 24 hours / 24h / same day / within one business day” 等回复承诺，改成自然的英文说法 “as soon as possible” 或 “promptly”。涉及：各页正文和 CTA、FAQ、FAQ JSON-LD、询价表单旁说明（“We reply as soon as possible”）、thank-you 页及 meta、llms.txt、`how-it-works` 页头数据（原 “24 Hours / Inquiry Response” 改为 “Promptly”）和步骤徽章、交期表里的 “Reply to your brief” 一行。要点列表里的 “Reply within 24 hours” 改为 “Prompt replies”。
2. **不写免费。** 全站检索后，公开页本身没有 “free mockup / free sample / free shipping”。企业礼品页的 logo mockup 段原本就没写免费，保持只写先出效果图再打样。样品费和运费收费的既有说法未改。
3. **圣诞改全年。** `/corporate-gifts/` 去掉 “Holiday Timelines / holiday orders / Christmas and Lunar New Year” 截单规划块（原 `#holiday-orders`）。改为 `#year-round-orders`：按客户自己的送礼日历规划（客户答谢、入职礼盒、公司周年、活动、春节和其他季节），预留样品时间和生产时间；交期仍用站内已有口径（大货 15–30 天、快递约 7–10 天、海运约 25–35 天），不写具体日期。Title / meta / FAQ（含 JSON-LD）同步。生日石套装页里 “圣诞节和母亲节前柜台好卖” 属于常年礼品场景，未改。
4. **资源**：新建 `assets/site-20261114.js`、`assets/site-home-20261114.js`（表单旁 SLA 同步；用于清除旧目录文案的正则仍匹配 “within 24 hours”，以免残留旧句，替换句已改为 as soon as possible）。`tools/jsy_site.py` 指向新 JS，20261113b 保留回滚。`content/content-calendar.md`：11-14 条目标记已按决定改完；11-15 圣诞截单文取消（全年指引已写在企业礼品页）；转化说明里的 24 小时回复承诺已改掉。

### 改到的页面
about、birthstone-bracelet-sets、choose-gemstone-bracelet-wholesale-supplier、contact、corporate-gifts（含节日段重写）、custom-beaded-bag-charms-keychains、custom-bracelets-for-tour-groups、custom-gemstone-bracelet、factory、gemstone-bracelet-bead-size-guide、how-it-works、importing-crystal-bracelets-from-china、首页、inquiry、ketang、oem-crystal-bracelet-manufacturer、private-label-jewelry、products/snow-phantom-quartz、strawberry-quartz、super-seven、projects、shop、thank-you、tiger-eye-bracelets-wholesale、wholesale-crystal-bracelets，以及 llms.txt。其余产品页、404、travel-group-gifts 只换了 JS 文件名。

### 验证
- `python3 tools/jsy_site.py check`：problems 0。
- 线上抽查（均为 200）：首页、/corporate-gifts/、/shop/、/thank-you/、/inquiry/、/contact/、/how-it-works/、/custom-gemstone-bracelet/、/wholesale-crystal-bracelets/、/private-label-jewelry/、/factory/、/about/、/birthstone-bracelet-sets/、/tiger-eye-bracelets-wholesale/、/oem-crystal-bracelet-manufacturer/、/custom-beaded-bag-charms-keychains/、/importing-crystal-bracelets-from-china/、/products/strawberry-quartz-crystal-bracelet/、llms.txt、两个新 JS。公开 HTML 中已无 “24 hours” 和 “free mockup”；/corporate-gifts/ 可见 Year-Round Orders、全年下单段和 “As soon as possible”。新 JS 里仅清理旧目录文案的匹配正则仍含 “within 24 hours”，替换句已是 as soon as possible。

### 待办
- 11-15 原计划的 `/holiday-bracelet-order-timeline/` 已取消，不要再做今年圣诞截单页；当日若发文请改其他选题。
- 全站页头 logo 是否都换成徽章上半部分，仍待 Apple 定。

---

## 2026-11-14 · 每日发文：/corporate-gifts/ 企业礼品落地页升级（custom bracelets for corporate gifts）

执行：Grok Bot（每日发文例行任务）。提交 `a6071c0`，Pages run 43538455729 success（约 09:06 Asia/Shanghai 上线）。

### 改了什么
1. **主词**：custom bracelets for corporate gifts（美国）。Title「Custom Bracelets for Corporate Gifts — Logo Tags, Gift Boxes & Holiday Timelines」；H1 改为「Custom bracelets for corporate gifts」；meta / og / twitter 描述同步；面包屑改为同名。
2. **新增 4 段**：
   - Logo mockup 先确认再打样（4 步：发 logo 和卡片文字 → 我们回 mockup → 客户改/批 → 按 mockup 打实物样）。**没写“免费”或“24 小时内”**——这两点 Apple 尚未确认，确认后可加。
   - 交期阶段表（回复 24 小时内 / mockup 和样品按项目确认 / 大货 15–30 天（样品确认后）/ 快递约 7–10 天 / 海运约 25–35 天），全部沿用站内已有口径；没有编造“数量档→天数”，用“什么会让它变长”一栏代替；加倒推示例；关税一句交给报关行。
   - 圣诞与春节：只写规划思路和“春节前后工坊放缓、停工一段时间”，**不写具体截单日期**，写明发需求时由我们确认本季最后生产日。
   - 询价清单（人数、日期、石头/颜色、logo 与卡片文字、包装、收货地址），价格口径「Pricing depends on quantity, design and packaging; we quote each inquiry.」
3. **CTA**：首屏和底部按钮改为「Tell Us What You Need」→ `/inquiry/?intent=corporate`；清单段落后再加一个。
4. **FAQ**：7 → 10 条（新增 logo mockup、圣诞/春节下单时间、价格怎么算）；FAQ JSON-LD 同步；Service 名称改为 Custom Bracelets for Corporate Gifts。无 offers/price。
5. **内链**：how-it-works、importing 指南、bead size guide、factory、wholesale、OEM、inquiry（原有 travel、bag charms、private label 保留）。
6. **sitemap**：`tools/jsy_site.py` PRIORITY 加 `/corporate-gifts/` = 0.9，重建 sitemap（33 个 URL）。**llms.txt**：corporate 条目改为带说明的新标题。
7. 图片：沿用页面原有图片，未新增。

### 验证
- `python3 tools/jsy_site.py check`：problems 0；JSON-LD 全部可解析；1 个 H1；FAQ 10 条。
- 线上 https://jsycrystal.com/corporate-gifts/ 返回 200，title / H1 / 新段落均已更新。

### 待办
- 请 Apple 确认：logo mockup 能否写“免费”、能否承诺“24 小时内回 mockup”；以及今年圣诞、春节前最后生产日。确认后补进页面。
- GSC：对 /corporate-gifts/ 请求重新编入索引。
- 明天 11-15：/holiday-bracelet-order-timeline/，上线后从本页节日段加内链。

---

## 2026-11-13 · 虎眼石专题页 /tiger-eye-bracelets-wholesale/ + /shop/ 改静态并上架 13 款虎眼石商品卡

执行：Grok Bot（大总管转达 Apple 要求；已有发布授权）。本批不 force push。提交 `aa6af6e`，Pages run 43500368914 success（约 12:19 PT 上线）。

### 改了什么
1. **新页** `/tiger-eye-bracelets-wholesale/`（静态）。目标词 wholesale tiger eye bracelets。Title「Wholesale Tiger Eye Bracelets, 7A Graded」；H1「Wholesale Tiger Eye Bracelets — 7A graded, ready to stack」。内容：7A 是行业分级不是证书的说明、男款 7A 亮面素圈 4 色、男款叠戴三件套、女款、规格表、私牌礼盒、one-stop（明确写 JSY 不自有工厂）、询价清单、11 条 FAQ、页内表单（`_subject` = Website inquiry – Tiger eye bracelets）、CTA「Tell Us What You Need」。JSON-LD：Organization / Service / FAQPage / ItemList / BreadcrumbList（无 offers/price）。
2. **/shop/ 改为静态页**（原为 React 渲染，首屏还写着 "Indicative unit prices below"，与禁价规则冲突，一并去掉）。保留原 8 款水晶手串卡片（链接原产品页），新增「Wholesale tiger eye bracelets」区：男款 8 张、女款 5 张卡片，卡片链接到专题页对应锚点（#m-01 等）。CollectionPage ItemList 21 项。
3. **商品卡（13 款，款号与 2026-11-13 报价单一致）**
   - 男款 8：M-01 黄 / M-02 金 / M-03 红 / M-04 蓝 7A 亮面弹力素圈（8/10 mm，12 mm 可加选）；M-05 虎眼+火山石+木珠三件套；M-06 虎眼隔片+火山石隔片+木珠三件套；M-07 虎眼+金曜石（黑曜石）+火山石三件套；M-10 7A 黄红蓝三色三件套。
   - 女款 5：T-39 葫芦链条手链、T-52 爱心蝴蝶结耳坠、T-53 葫芦耳钉、T-59 圆珠耳钉、T-69 太阳花开口戒。
   - 英文名按「材质 + 石头 + 造型」；规格写珠径/颗数、7A（只在报价单写明 7A 的 M-01~04、M-10）、颜色、绳/金属。女款金属写 gold-tone（报价单只写"铜锆/金色合金理解"，未确认镀金黄铜，故不写防锈防水）。
4. **图片**：`media/tiger-eye/*.webp`，13 张 1000×1000 白底。用 rembg 去背景后放白底；三件套为三张白底单条图竖排拼合。M-03 报价单用的是模特腕拍，改用同一 1688 链接的红虎眼白底主图；M-02 原图为深色底，去背景后放白底。T-69 原图带卖家卡片文字，已裁掉并补白。
5. **Logo**：新页面页头和私牌区只用徽章上半部分（`media/jsy-crystal-jewelry-logo-top-160.webp` / `-600.webp`，来自 `/workspace/brand/JSY_logo_top.png`）；`tools/jsy_site.py` 新增：`<html data-jsy-logo="top">` 的页面页头自动用上半部分 logo。其他旧页面仍是完整徽章（未动）。
6. **内链**：首页 Wholesale 卡片（预渲染 + `site-home-20261113b.js` 的 `ensureTigerEyeHomeLink`）、静态页页脚与 React 原始页脚、/shop/、/wholesale-crystal-bracelets/ 和 /birthstone-bracelet-sets/ 的 Related。sitemap 33 个 URL（新页 0.9）；llms.txt 已加。
7. **JS 版本**：新建 `assets/site-20261113b.js`、`assets/site-home-20261113b.js`（STATIC_ROUTES 加 `/tiger-eye-bracelets-wholesale/` 和 `/shop/`），全站 HTML 和 `tools/jsy_site.py` 引用已换；20261113 保留回滚。

### 没放进来的（及原因）
- M-08 / M-09 / M-11 / M-12（可调绳款）：主珠是"磨砂石"，材质未核实，市面常见为磨砂黑玛瑙，按"不用黑玛瑙"规则先不上。
- 女款其余 61 款：卖家原图都是带道具/卡片文字的场景图，没有白底图；去背景效果差（项链被画框截断、残留文字或灰底）的不上。含珍珠点缀的（T-02/04/06/07/41/38/44/11 等）一律不上。T-66、T-68、T-16 去背景后有残影/灰底/截断，未用。
- 黑胆石、黑玛瑙款：报价单本来就未收录。

### 规则冲突与处理
- 简报要求写"可塘合作天然石工厂直供"。核对来源：这批货源是 1688 上的义乌商家和连云港（东海）店铺，不是可塘工厂。为不写不实信息，页面改写为：JSY 不自有工厂；以汕尾可塘为基地，协调中国天然石珠行业的合作工坊和供应商，统一负责打样、质检、包装、出货。没写"factory direct"。
- 7A：写明是行业分级、不是证书。红/蓝虎眼常见热处理或染色，FAQ 写"已知处理会在报价单注明"。
- 防水：FAQ 明确天然石不防水，建议洗澡、游泳、运动前摘下。

### 验证
- `python3 tools/jsy_site.py check`：problems 0
- 线上：新页、/shop/、首页、两个新 JS、13 张商品图、logo、sitemap、llms.txt 全部 200；/shop/ 为静态渲染；首页渲染后有 1 个指向新页的链接；新页 FAQ 11 条，表单 `_next` 正确；手机 390px 无横向溢出。
- 全页截图：`/workspace/tigereye_screens/live_tiger-eye-bracelets-wholesale_full.png`、`/workspace/tigereye_screens/live_shop_full.png`
- 测试询盘：从新页表单字段提交 1 条（name「TEST – JSY site check」，email marketing@，message「TEST ONLY, please ignore」），FormSubmit 返回 302 → `https://jsycrystal.com/thank-you/`。

### 待办
- GSC：对新页和 /shop/ 请求编入索引。
- 有实拍白底图后补女款（项链、耳圈等）；拿到磨砂石材质确认后再决定可调绳款。
- 是否把全站页头 logo 都换成上半部分，待 Apple 定。

---

## 2026-11-13 · 每日发文：/birthstone-bracelet-sets/ 生日石手链套装批发落地页

执行：Grok Bot（每日发文例程，日历 11-13 项）。本批不 force push。

### 改了什么
1. **新页** `/birthstone-bracelet-sets/`（静态）。目标词 birthstone bracelet sets wholesale / birthstone bracelet set，市场 US（CA/AU/GB 通用）。Title「Birthstone Bracelet Sets Wholesale, 12 Months」；H1 对准给店铺的 12 个月套装、10 件起。内容：店铺为什么备货（只需知道生日月份，节日和生日都能卖；10 件起按整单算，一套 12 条即达标）、按月份的天然石起点表（现代生日石 + 珠子常用替代石，如 4 月用白水晶代钻石、6 月用月光石；客户可给自己的清单；每种石头如实命名）、3 个已有产品图示例、规格表、one-stop、4 类买家、5 步流程（节日倒推时间只写站内已有口径）、询价清单、可塘位置、9 条 FAQ（含绿松石常见为染色菱镁/再造、黄水晶多为热处理紫晶，报价单如实标注）、页内表单（`_subject` = Website inquiry – Birthstone bracelet sets）、CTA「Tell Us What You Need」。
2. **红线**：无价格/价格区间/目录；JSON-LD 仅 Organization / Service / FAQPage / BreadcrumbList（无 offers/priceRange）。6 月不写珍珠（初稿 FAQ 提到 pearl，被 check 标出后整条删除）。不写儿童。MOQ、交期、运费时长沿用站内口径。
3. **图片**：复用已有紫水晶产品图另存为 `media/birthstone-bracelet-sets-february-amethyst.webp`（首图）；示例区用已有紫水晶/白水晶/黄水晶产品图，alt 准确，lazy load。
4. **内链**：静态页页脚与 React 原始页脚「Wholesale for distributors」加 Birthstone bracelet sets；`/wholesale-crystal-bracelets/` Related 加链接；页内链到 wholesale、custom、private label、产品页、bead size guide、factory、ketang、inquiry。sitemap 32 个 URL（优先级 0.9）；llms.txt Main pages 加入。
5. **JS 版本**：新建 `assets/site-20261113.js`、`assets/site-home-20261113.js`（STATIC_ROUTES 加新路径），全站 HTML 和 `tools/jsy_site.py` 引用已换；20261111d 保留回滚。
6. **顺手修红线**：`/wholesale-crystal-bracelets/` 询价清单的 "women, men, kids" 改为 "women or men"；`/custom-gemstone-bracelet/` 规格表去掉 children's sizing。

### 验证
- `python3 tools/jsy_site.py check`：problems 0（THIN 为原有 /thank-you/）
- 提交 `b729ccb`，Pages run 43342959888 success。线上（约 09:13 Asia/Shanghai）：新页 200、title/H1 正确；`site-20261113.js`、首图均 200；线上 sitemap 已含新页

### 待办
- 11-14 企业礼品升级（节日截单具体日期仍待 Apple 确认，先写占位不写日期）
- 生日石其他月份暂无实拍图，有真实产品图后补进示例区

---

## 2026-11-11 · 新落地页：/custom-beaded-bag-charms-keychains/ 天然石串珠包挂与钥匙扣定制

执行：Grok Bot（Apple 同意做包挂和钥匙扣定制落地页，并授权后续同类事项自行决定）。本批不 force push。

### 改了什么
1. **新页** `/custom-beaded-bag-charms-keychains/`（静态）。目标词 bag charm wholesale、custom keychain charms、beaded keychain、crystal bag charm、custom logo keychain。Title「Bag Charm Wholesale and Custom Keychain Charms」；H1 对准定制串珠包挂和钥匙扣，10 件起、可加 logo。内容：可做的产品（包挂、钥匙扣、手腕钥匙扣、手机挂/挂绳、流苏、logo 吊牌，可配不锈钢配件）、规格表、one-stop「What we handle」、6 类买家（精品/礼品/水晶店，普拉提和瑜伽馆，跑团和赛事，匹克球/帕德尔/网球和读书会，企业与活动礼，品牌贴牌）、6 步流程（发想法/logo → 效果图 → 样品确认 → 生产 → 质检 → 合并出货）、护理说明、询价清单、可塘位置、9 条 FAQ、页内表单（`_subject` = Website inquiry – Bag charms & keychains；alias、`_captcha=false`、绝对 `_next`、`_honey`；按钮旁 “We reply within 24 hours”）。CTA「Tell Us What You Need」。
2. **红线**：无价格/价格区间/目录或价格表；JSON-LD 只有 Organization / Service / FAQPage / BreadcrumbList（无 offers/priceRange）。MOQ、交期、运输时长沿用站内已有口径（10 件可混；打样后 15–30 天；快递约 7–10 天；海运约 25–35 天）。不宣称自有工厂。天然石写明远离汗液、泳池和长时间浸水，不写天然石防水；不锈钢配件可写防水、不褪色；黄铜镀金只写防水。不写儿童款，不写 925 银/珍珠，不写 ethical 等用语。
3. **同线产品（正文提及，暂不链未上线页）**：车挂、手机挂/挂绳、包带/手机链/眼镜链/挂绳等串珠链。后续这些落地页上线后再回补内链。
4. **图片**：仓库没有现成包挂/钥匙扣实拍，用 4 张概念图（标 Concept visualization；无文字、无 logo、无珍珠、无 925 银；以赠送/分享场景为主，已检查手部）：`media/custom-beaded-bag-charm-tote-gift-concept.webp`、`media/custom-beaded-keychains-keys-concept.webp`、`media/custom-beaded-charm-gift-boxes-concept.webp`、`media/custom-beaded-bag-and-phone-charms-concept.webp`。已压成 webp。
5. **内链**：首页双客群卡片（预渲染 + `site-home` 注入/补链）和 “What we handle” 的 charms 一行；页脚（静态壳 + React 原始页脚）；`/corporate-gifts/`、`/custom-gemstone-bracelet/`、`/wholesale-crystal-bracelets/` 相关链接。sitemap 优先级 0.9；llms.txt 已加入。
6. **JS 版本**：新建 `assets/site-20261111d.js`、`assets/site-home-20261111d.js`（STATIC_ROUTES 加新路径），全站 HTML 和 `tools/jsy_site.py` 引用已换；20261111c 保留回滚。
7. **日历**（`content/content-calendar.md`）延长并重排：生日石套装放 11-13（赶 12 月高峰）；企业礼品升级和节日交期指引仍留 11-14、11-15；其后交错插入车挂、叠戴套装、手机挂、混搭金属、串珠链、字母款；11-22～11-24 为三篇社群落地页（普拉提/瑜伽馆、跑团和赛事含 HYROX、匹克球/帕德尔/网球俱乐部），写之前先调研买家真实用语，并内链到配件产品页；原 11-14 起未写条目后移至 11-25～12-05。混搭金属页在 Apple 确认新线细节前只写通用口径。

### 验证
- `python3 tools/jsy_site.py check`：problems 0（THIN 为原有 /thank-you/）
- 提交 `76b7579`（完整 `76b75798ecc0cc12c7a9d175d2728c6e4b5d1705`），Pages run 43010418324 success。线上（约 19:16 Asia/Shanghai）：新页 200、title/H1 正确、静态渲染（非 React 404）；`site-20261111d.js` 与 4 张概念图均为 200；sitemap 31 个 URL 且含新页；页内全部站内链接 200；首页/企业礼品/定制/批发页已有回链。
- 从表单提交 1 条标明 TEST 的询盘（name「TEST – JSY site check」，email marketing@，message「TEST ONLY, please ignore」）：FormSubmit 返回 302，Location 为 `https://jsycrystal.com/thank-you/`（未跟随后续 POST）。

### 待办
- 后续配件页上线时，回补本页内链
- 11-13 生日石套装落地页；11-14 企业礼品升级（节日截单具体日期仍待 Apple 确认）
- 车挂页写明高温车内限制，不承诺不褪色
- 混搭金属页等 Apple 确认新线具体款式后再写细

---

## 2026-11-11 · 每日发文：/wholesale-crystal-bracelets/ 批发主词落地页

执行：Grok Bot（每日发文例程，日历 11-11 项）。本批不 force push。

### 改了什么
1. **新页** `/wholesale-crystal-bracelets/`（静态）。目标词 `wholesale crystal bracelets`，市场 US（AU/UK/CA 通用英文）。Title「Wholesale Crystal Bracelets from 10 Pieces, Mixed Stones」；H1 同主题。内容：10 件起混石的意义、4 个常见石种（复用仓库已有产品图 `media/products/*.webp`，alt 准确，lazy load）、规格表（石种/珠径/长度/绳/配件/吊牌卡片/包装/MOQ/交期/定价口径）、one-stop「What we handle」、4 类买家、5 步流程、「What to send us」清单、可塘位置、9 条 FAQ、页内表单（`_subject` = Website inquiry – Wholesale）、CTA「Tell Us What You Need」→ 表单与 `/inquiry/?intent=custom`。
2. **红线**：无任何价格/价格区间/目录或价格表承诺，统一「Pricing depends on quantity, design and packaging; we quote each inquiry.」；JSON-LD 只有 Organization / Service / FAQPage / BreadcrumbList（无 offers/priceRange）。MOQ、交期、运输时长只用站内已有口径（10 件混、打样后 15–30 天、快递约 7–10 天、海运约 25–35 天）。
3. **内链**：`tools/jsy_site.py` 页脚「Wholesale for distributors」加「Wholesale from 10 pcs, mixed」，React 页原始页脚同步；sitemap 优先级 0.9；llms.txt Main pages 加入。sitemap 30 个 URL。
4. **JS 版本**：新页必须进 STATIC_ROUTES，否则 React 接管显示 404。新建 `assets/site-20261111c.js`、`assets/site-home-20261111c.js`（只加一条路由），全站 HTML 和 `tools/jsy_site.py` 引用已换；20261111b 保留回滚。

### 验证
- `python3 tools/jsy_site.py check`：problems 0（THIN 为原有 /thank-you/）
- 本地 headless Chrome 截图：新页正常渲染（改 JS 前曾显示 React 404，已修复）；首页正常
- 线上（提交 db40098，约 2 分钟后）：新页 200、title 正确；site-20261111c.js 200；首页 200；线上 sitemap 已含新页

### 待办
- 11-12 已完成；下一项 11-13 corporate gifts 升级
- GSC：对新页请求编入索引（需 Apple 在 Search Console 操作或授权）

---

## 2026-11-10 · 去掉目录/价格表承诺，并撤掉全站标价

执行：Grok Bot（Apple 说明：产品目录要等与客户多轮沟通、需求明确之后才给，网站不要管目录；同时全站不得公布价格或价格区间）。本批不 force push。

### 改了什么
1. **撤掉目录/价格表承诺**：页头、菜单、页脚、表单旁的 “Get Catalog & Price Ranges”（原链到 `/inquiry/?intent=catalog`，承诺 24 小时内发目录和价格区间）全部改为需求导向入口。
   - 按钮文案：**Tell Us What You Need**，链到 `/inquiry/?intent=custom`。
   - 表单旁说明：Tell us your quantity, stones, packaging and timeline. We'll reply within 24 hours with suggestions and next steps.
   - 旧链接 `/inquiry/?intent=catalog` 仍可用，但按普通询盘处理，`_subject` 为 `Website inquiry – General`，页面上不再出现 catalog 文案。
   - “Wholesale catalog / View Full Catalog / Browse the catalog” 等买家可见说法改为 wholesale bracelets / Browse wholesale 等。
2. **撤掉全站标价**：产品页、批发页上的 “From x.xx USD”、价格区间、示例单价，以及 Product JSON-LD 里的 `offers` / `lowPrice` / `highPrice` 全部删除。统一口径：Pricing depends on quantity, design and packaging; we quote each inquiry. 样品费仍可提及，但不写金额。
3. **规则写入**：`AGENTS.md`、`content/content-calendar.md`、`content/benchmarks-top10.md` 注明后续每日发文（尤其 11-11 批发页）不得再加目录/价格表入口，也不得公布价格。
4. **资源**：`assets/site-20261111b.js`、`assets/site-home-20261111b.js`（旧版 20261111 保留回滚）；运行时会改写 React 包里残留的目录按钮和标价。表单本身未改：仍用原 FormSubmit 别名、`_captcha=false`、绝对 `_next`、`_honey`、按 intent 的 `_subject`、选填项和 “We reply within 24 hours”。

### 验证
- `python3 tools/jsy_site.py check`：problems 0
- 推送后 curl 首页、`/inquiry/`、`/inquiry/?intent=catalog`、`/custom-gemstone-bracelet/`、`/corporate-gifts/`，用 grep 确认买家可见文案不再出现 catalog，也不再出现标价
- 本次未再提交测试询盘（表单字段未改）

### 待办
- 11-11 写 `/wholesale-crystal-bracelets/`（10 件起、可混石种；**不写价格、不提供目录**）
- 11-13 企业礼品 mockup 与交期表；节日截单具体日期仍待 Apple 确认

---
## 2026-11-10 · 目录索取 CTA + 询价表单升级 + 日历对标重排

执行：Grok Bot（对标十佳行动 1/3；Apple KPI = 网站带来的真实询盘）。本批不 force push。

### 改了什么
1. **内容日历**（`content/content-calendar.md`）按 `benchmarks-top10.md` 重排：11-11 批发主词落地页、11-12 目录/表单升级（本日完成标 ✅）、11-13 企业礼品升级、11-14 贴牌、11-15 节日交期指引、11-22 紫水晶批发产品页、11-25 Why Ketang；「澳洲进口」「OEM vs 贴牌」移入 backlog。
2. **内部文档防抓取**：仓库有 `.nojekyll`（Jekyll 关闭），`_config.yml` exclude 不可用。已在 `robots.txt` 增加 `Disallow: /content/`、`/AGENTS.md`、`/WORKLOG.md`、`/README.md`、`/docs/`；sitemap 本就不含这些 md。
3. **Get Catalog & Price Ranges**：静态页头/`jsx-cta-catalog`、React 原始顶栏、页脚、表单旁均链到 `/inquiry/?intent=catalog`；承诺 24 小时内邮件发送目录与价格区间（尚无 PDF）。
4. **询价表单升级**（`/inquiry/`、`/contact/`、`/custom-gemstone-bracelet/`、`/oem-crystal-bracelet-manufacturer/` + 运行时 JS）：可选买家类型、数量档、needed-by、是否要包装；按钮旁 “We reply within 24 hours”；FormSubmit `_subject` 按页面/intent 区分；保留 alias、`_captcha=false`、绝对 `_next`、`_honey`。
5. **资源**：`assets/site-20261111.js`、`assets/site-home-20261111.js`；`tools/jsy_site.py` 指向新文件并刷新 shell。

### 验证
- `python3 tools/jsy_site.py check`：problems 0
- 推送后 curl 线上页头 CTA、询价页字段、robots Disallow
- curl POST FormSubmit 测试一单（标记 TEST），确认跳转 `/thank-you/`

### 待办
- 11-11 写 `/wholesale-crystal-bracelets/`（from 10 pcs, mixed；价格区间 on request）
- 目录 PDF / 可公开价格带（需 Apple 提供或授权制作）
- 11-13 企业礼品 mockup 与交期表；节日截单具体日期仍待 Apple 确认

---

## 2026-11-10 · 一站式定位（one-stop custom bracelet solution）

执行：Grok Bot（Apple 确认：独家海外代理可保留作背景；主推一站式，合作多家可塘工厂，客户不必分开找珠子/配件/包装）。本批不 force push。

### 改了什么
1. **定位主句**：JSY = one-stop custom bracelet solution supplier；合作 Shanwei/Ketang **partner factories**（复数）；不宣称自有工厂。独家海外代理保留在 About、`/factory/`、OEM「factory or trading company?」FAQ。
2. **首页**：hero 副标题改为 One partner… coordinated across our Shanwei partner factories…；双客群卡片与 lead 同步；新增 “What we handle for you” 区块；`assets/site-home-20261110b.js` 运行时 reinject/patch。
3. **转化页**写入 one-stop 导语 + What we handle 列表 + FAQ “Do I need separate suppliers for boxes, tags and beads?”（含 FAQ JSON-LD，凡原有 FAQPage 的页面）：`/custom-gemstone-bracelet/`、`/oem-crystal-bracelet-manufacturer/`、`/custom-bracelets-for-tour-groups/`、`/travel-group-gifts/`、`/corporate-gifts/`、`/private-label-jewelry/`（至少原始 HTML）、`/about/`、`/factory/`。
4. **Organization JSON-LD description**、`llms.txt`、页脚/`tools/jsy_site.py` shell 文案同步。
5. **`AGENTS.md` 增加 Positioning 节**；`content/topic-library.md`、`content/content-calendar.md` 注明后续文章（含 11-20 礼盒）带 one-stop 角度。

### 验证
- `python3 tools/jsy_site.py check`：problems 0（THIN 提示为原有 React 页）
- 推送后 curl 线上转化页 200 并抽查新文案

### 待办
- React 顶栏 Products/Services 仍待源码仓重建；private-label 可见层仍以 React 为主，one-stop 已写入原始 HTML，静态化时一并放进可见页。

---

## 2026-11-09 · 去掉 WhatsApp、表单直达感谢页、首页双客群路径

执行：Grok Bot（Apple 授权：全站可改可发）。本批不 force push。

### 目标
询盘只走邮件/表单；提交后直达 `/thank-you/`（不再卡 FormSubmit 验证码页）；首页突出两类买家路径。

### 改了什么
1. **全站去掉 WhatsApp / 手机号对外露出**
   - `tools/jsy_site.py` 页头/页脚/悬浮条不再生成 wa.me；改为 Email + Send inquiry。
   - 静态 HTML、JSON-LD `telephone`、llms.txt、产品页 CTA、about 正文中的 WhatsApp 说法已清掉。
   - React 包（`whatsapp-20261020.js` / `home-image-20261109.js`）不改压缩源码；由 `assets/site-20261109.js` 与 `site-home-20261109.js` 运行时隐藏/删除 `a[href*="wa.me"]`、`.jsy-whatsapp`，并注入 Email 悬浮条。
2. **FormSubmit 跳过验证码页**
   - 所有表单（静态 + React 注入）增加 `name="_captcha" value="false"`；保留绝对地址 `_next=https://jsycrystal.com/thank-you/` 与蜜罐 `_honey`。
   - **未改** FormSubmit 别名 `84de44e7c16b22f5baa08c38d60c1461`（不回退到明文邮箱）。
   - 未加 `_autoresponse`。
3. **`/thank-you/` 文案**
   - “We'll reply to the email address you entered within 24 hours.”
   - 说明中国时区（GMT+8）时差；提醒查垃圾箱；不出现 “Apple” 人名；无 WhatsApp。
4. **联系/询盘页文案**
   - 标题与导语改为邮件/表单；React 渲染后也会被脚本改成 “our team / JSY Crystal”。
5. **首页双路径（hero 正下方）**
   - A. Custom for end clients → travel / corporate / boutique custom
   - B. Wholesale for distributors → shop + private label
   - 各有 Get a quote → `/inquiry/`；静态预渲染 + React 加载后注入；样式 `assets/buyer-paths-20261109.css`
   - 静态页导航改为 Travel Groups / Corporate Gifts / Custom Bracelets / Wholesale / Private Label / Contact；页脚两列对应两类买家；React 页另加 `jsy-subnav` 次级导航。
   - DIY 未做（预留空间、无占位文案）。

### 涉及文件
- 修改：几乎全部 `*/index.html`、`404.html`、`index.html`、`llms.txt`、`tools/jsy_site.py`、`assets/site-20261109.js`、`assets/site-home-20261109.js`、`assets/static-shell-20261109.css`
- 新增：`assets/buyer-paths-20261109.css`
- 未改压缩包文件名（仍引用 `whatsapp-20261020.*` 作为旧 bundle 文件名，仅品牌样式，页面上不再露出 WhatsApp 联系方式）

### 验证
- `python3 tools/jsy_site.py check`：problems 0
- 本地 headless：home/inquiry/contact/custom 可见 DOM 无 wa.me/WhatsApp/8898；inquiry/contact/custom 表单含 `_captcha=false` 与绝对 `_next`；别名保留
- 截图：`/workspace/jsy-verify/home-buyer-paths.png`、`home-buyer-paths-mobile.png`、`inquiry-desktop.png`、`thankyou-desktop.png`、`home-desktop.png`、`home-mobile.png`
- **未真实提交表单**（避免打进真实邮箱）

### 待办
- React 顶栏仍是旧的 Products/Services（压缩包内）；已用 `jsy-subnav` 与静态壳导航补两类路径。若要彻底改顶栏，需改源码仓重建 bundle。
- Apple 之前的 FormSubmit 送达测试若已完成可在下轮确认；HTTP→HTTPS 500 仍在域名侧。

---

## 2026-11-09 · 去掉 WhatsApp、表单直达感谢页、首页双客群路径

执行：Grok Bot（Apple 授权：全站可改可发）。本批不 force push。

### 目标
询盘只走邮件/表单；提交后直达 `/thank-you/`（不再卡 FormSubmit 验证码页）；首页突出两类买家路径。

### 改了什么
1. **全站去掉 WhatsApp / 手机号对外露出**
   - `tools/jsy_site.py` 页头/页脚/悬浮条不再生成 wa.me；改为 Email + Send inquiry。
   - 静态 HTML、JSON-LD `telephone`、llms.txt、产品页 CTA、about 正文中的 WhatsApp 说法已清掉。
   - React 包（`whatsapp-20261020.js` / `home-image-20261109.js`）不改压缩源码；由 `assets/site-20261109.js` 与 `site-home-20261109.js` 运行时隐藏/删除 `a[href*="wa.me"]`、`.jsy-whatsapp`，并注入 Email 悬浮条。
2. **FormSubmit 跳过验证码页**
   - 所有表单（静态 + React 注入）增加 `name="_captcha" value="false"`；保留绝对地址 `_next=https://jsycrystal.com/thank-you/` 与蜜罐 `_honey`。
   - **未改** FormSubmit 别名 `84de44e7c16b22f5baa08c38d60c1461`（不回退到明文邮箱）。
   - 未加 `_autoresponse`。
3. **`/thank-you/` 文案**
   - “We'll reply to the email address you entered within 24 hours.”
   - 说明中国时区（GMT+8）时差；提醒查垃圾箱；不出现 “Apple” 人名；无 WhatsApp。
4. **联系/询盘页文案**
   - 标题与导语改为邮件/表单；React 渲染后也会被脚本改成 “our team / JSY Crystal”。
5. **首页双路径（hero 正下方）**
   - A. Custom for end clients → travel / corporate / boutique custom
   - B. Wholesale for distributors → shop + private label
   - 各有 Get a quote → `/inquiry/`；静态预渲染 + React 加载后注入；样式 `assets/buyer-paths-20261109.css`
   - 静态页导航改为 Travel Groups / Corporate Gifts / Custom Bracelets / Wholesale / Private Label / Contact；页脚两列对应两类买家；React 页另加 `jsy-subnav` 次级导航。
   - DIY 未做（预留空间、无占位文案）。

### 涉及文件
- 修改：几乎全部 `*/index.html`、`404.html`、`index.html`、`llms.txt`、`tools/jsy_site.py`、`assets/site-20261109.js`、`assets/site-home-20261109.js`、`assets/static-shell-20261109.css`
- 新增：`assets/buyer-paths-20261109.css`
- 未改压缩包文件名（仍引用 `whatsapp-20261020.*` 作为旧 bundle 文件名，仅品牌样式，页面上不再露出 WhatsApp 联系方式）

### 验证
- `python3 tools/jsy_site.py check`：problems 0
- 本地 headless：home/inquiry/contact/custom 可见 DOM 无 wa.me/WhatsApp/8898；inquiry/contact/custom 表单含 `_captcha=false` 与绝对 `_next`；别名保留
- 截图：`/workspace/jsy-verify/home-buyer-paths.png`、`home-buyer-paths-mobile.png`、`inquiry-desktop.png`、`thankyou-desktop.png`、`home-desktop.png`、`home-mobile.png`
- **未真实提交表单**（避免打进真实邮箱）

### 待办
- React 顶栏仍是旧的 Products/Services（压缩包内）；已用 `jsy-subnav` 与静态壳导航补两类路径。若要彻底改顶栏，需改源码仓重建 bundle。
- Apple 之前的 FormSubmit 送达测试若已完成可在下轮确认；HTTP→HTTPS 500 仍在域名侧。

---

## 2026-11-09 · 第一批：修坏链接、静态可读、定制落地页、询盘成功页

执行：Grok Bot（受 Apple 授权：网站全权负责，可直接修改并发布）。改前基线提交：`f7ea9fac4aa22756326d29b67b74ff5757727f9c`（`git log` 中 “fix: restore homepage hero…”）。回滚方式：新建提交恢复受影响文件，**不要 force push**。

### 目标
11 月底前官网至少拿到 1 个真实 B2B 询盘。官网迄今约 3 个询盘（含现在的美国订单、9 月意大利客户），客户主要搜 custom / OEM / private label / DIY 类词；最早带来询盘的是 2026 年 5 月的纯静态 HTML 版。

### GSC 基线（2026-11-09 读取；数据区间 2026-08-13～11-07，资源 sc-domain:jsycrystal.com）
- 合计：20 次点击，189 次展示，CTR 10.6%，平均排名 21.2；国家里没有意大利。
- 搜索词（点击/展示/排名）：custom gemstone bracelets 0/21/56；custom stone-set bracelet manufacturer 0/20/16.4；custom gemstone bracelet 0/9/51；custom gemstone bracelet design 0/8/47；jsy designs 0/6/9.3。
- 页面：`/` 19/79；`/custom-gemstone-bracelet` 0/89（美国 52）；`/shop` 0/21；`/products/amethyst-crystal-bracelet` 1/12；`/contact` 1/6；`/private-label-jewelry/` 1/4。
- 索引（11-06）：8 已收录，49 未收录。重定向错误 9（8 个 `/products/*` 无斜杠 + `/shop`）；5xx 9；404 6（strawberry-quartz、snow-phantom-quartz、`/how-it-works`、`/contact`、`/$`、`/shop?filter=amethyst`）；软 404 4（`/factory`、`/choose-…supplier`、`/gemstone-bracelet-bead-size-guide`、`/corporate-gifts`）；已抓取未编入 6；已发现未编入 1（`/about`）。
- 原因判断：10-26 前大部分路径还没有静态文件，React 应用对未知路径渲染 404 内容 → 软 404 / 404；11-09 上午之前的版本里 React 会覆盖静态正文。到今天无斜杠路径已是 GitHub 301 → 带斜杠 200，GSC 里的错误多是历史记录，需要在 GSC 里点「验证修复」。

### 本批改了什么、为什么
1. **坏 URL 全部修好**
   - 恢复 3 个曾有收录/展示但 404 的旧产品页为真实静态页面：`/products/strawberry-quartz-crystal-bracelet/`、`/products/snow-phantom-quartz-crystal-bracelet/`、`/products/super-seven-crystal-bracelet/`（仓库里没有这三种的图片和价格，页面写“Contact us for current pricing”，并说明可索要批次照片；不加 Product 结构化数据，避免缺 offers 报错）。
   - 2026-05 旧站的 URL 做跳转页（目录 index.html + meta refresh 0 + JS replace + canonical 指向新地址 + 可点击链接）：`/products/`、`/products/bracelets/`、`/products/bracelets/materials/`、`/products/bangles/`、`/products/rings-necklaces-pendants/`、`/products/decorative-crystals/` → `/shop/`；`/products/bracelets/materials/amethyst/` → `/products/amethyst-crystal-bracelet/`；`/$/` → `/`。
   - GitHub Pages 不能对单个 URL 发 301，这是能做到的最接近的方式；跳转页不进 sitemap。
2. **所有页面原始 HTML 可读（不靠 JS）**
   - 删除每个 HTML 里内联的 Manus 预览运行时 `<script id="manus-runtime">`（约 366KB/页，只用于 Manus 编辑器预览，不渲染网站内容）。页面体积从约 370–400KB 降到 3–35KB。本地 headless Chrome 验证 React 页面照常渲染。
   - 首页 `index.html`：`#root` 里放入 React 首页的预渲染快照（H1、服务、8 个产品、流程、联系方式、询盘按钮都在原始 HTML 里），React 加载后照常接管。标题/描述改为对准 custom gemstone bracelet manufacturer、OEM、private label。
   - 其余 React 页面（shop、8 个产品、contact、inquiry、how-it-works、projects、private-label、travel）：原有预渲染正文保留；原始 HTML 的顶部导航换成完整链接（含 Custom Bracelets），末尾加联系方式与内链（标记 `<!--jsy:rawnav-->`、`<!--jsy:rawfooter-->`）。
   - 静态页（不加载 React）：about、factory、ketang、corporate-gifts、3 篇指南，加上本批新做的 custom-gemstone-bracelet、thank-you、3 个恢复的产品页。统一新页头（logo + 导航 + “Submit Your Inquiry”）、页脚（邮箱、WhatsApp、内链）和底部 WhatsApp/询盘悬浮条，样式在 `assets/static-shell-20261109.css`。
3. **`/custom-gemstone-bracelet/` 重做为核心落地页（静态）**
   - Title：Custom Gemstone Bracelets — OEM Stone Bracelet Manufacturer | JSY Crystal；H1：Custom Gemstone Bracelets, made to your spec。
   - 内容：可定制项表格、OEM / 白牌 / 新设计三种合作方式、6 步流程（样品、15–30 天、运输时间）、11 种天然石（链接到产品页）、报价清单、8 条 FAQ、页内询盘表单 + WhatsApp + 邮箱。
   - 结构化数据：Organization、Service、FAQPage、BreadcrumbList。
   - 所有数字都来自仓库已有内容：MOQ 每单 10 件可混、珠径 6/8/10/12mm、手围 15–20cm、大货 15–30 天、DHL/FedEx 7–10 天、海运 25–35 天、24 小时内回复、20+ 种石头、NDA 可签。样品费写成“按项目报价，是否抵扣写在报价里”（仓库里几页说法不一致，取最保守的）。
   - 互链：首页（React 首页本来就有链接）、全站新页头/页脚、private-label 原始 HTML、产品页、llms.txt。
4. **询盘表单**
   - 收件地址不变：FormSubmit → marketing@jsycrystal.com；蜜罐 `_honey` 保留。
   - 新增 `/thank-you/`（noindex，不进 sitemap）。静态表单直接带 `_next=https://jsycrystal.com/thank-you/`；React 渲染的表单由 `assets/site-20261109.js` 自动补 `_next`（MutationObserver）。
   - **未真实提交测试**（按要求）。FormSubmit 对一个新地址的第一次提交需要在 marketing@ 邮箱里点激活邮件——是否已激活未知，见待办 1。
5. **sitemap / robots / llms / canonical**
   - `sitemap.xml`：27 个 200 的规范 URL（全部 `https://jsycrystal.com/...` 带斜杠），lastmod 2026-11-09。
   - `robots.txt`：允许全部，并显式允许 Googlebot、Bingbot、GPTBot、OAI-SearchBot、ChatGPT-User、ClaudeBot、Claude-SearchBot、PerplexityBot、Google-Extended、Applebot；声明 sitemap。
   - 新增 `llms.txt`：业务要点、联系方式、主要页面。
6. **图片**：不新增内容图片。非首屏 `<img>` 补 `loading="lazy" decoding="async"`；首页主图加 `fetchpriority="high"`。`manus-storage/jsy-logo-full_cd68681f.png`（React 页头/页脚 logo）原图 1254px/1.9MB，原地缩到 640px/约 210KB（同文件名，画面不变）。新增 `media/jsy-crystal-jewelry-logo-128.webp`（官方 logo 的 128px 缩小版，供静态页头用，约 6KB）。

### 涉及文件
- 新增：`assets/site-20261109.js`、`assets/site-home-20261109.js`、`assets/static-shell-20261109.css`、`tools/jsy_site.py`、`llms.txt`、`WORKLOG.md`、`thank-you/`、3 个产品目录、8 个跳转目录（`products/…`、`$/`）、`media/jsy-crystal-jewelry-logo-128.webp`
- 修改：全部页面 HTML、`404.html`、`sitemap.xml`、`robots.txt`、`manus-storage/jsy-logo-full_cd68681f.png`、`AGENTS.md`（加 WORKLOG 指引）
- 保留不动：旧 `assets/*` 版本（回滚用）、`CNAME`、`.nojekyll`、`media/` 原图、字体、Pages 设置。

### 站点结构说明（给下一位接手的人）
- **两种页面**
  - React 页面：`<html lang="en">`，加载 `/assets/site-20261109.js`（首页和 404 用 `site-home-20261109.js`），再动态加载旧的 React 包（`whatsapp-20261020.js` / `home-image-20261109.js`）。`#root` 里的 HTML 是给爬虫看的预渲染，React 会替换它。改这些页面的可见内容需要改 React 源码（另一个仓库 `jsycrystal-com-full-backup-2026`）或者把页面改成静态页。
  - 静态页：`<html lang="en" data-jsy-render-mode="static">`，路径必须同时在 `assets/site-20261109.js` 的 `STATIC_ROUTES` 里，否则 React 会覆盖。
- **新增一个静态页**：复制 `custom-gemstone-bracelet/index.html` 或 `products/strawberry-quartz-crystal-bracelet/index.html` 到新目录 `新路径/index.html`，改 title / description / canonical / og / JSON-LD / 正文；在 `assets/site-20261109.js` 的 `STATIC_ROUTES` 里加路径（改了 JS 最好换新文件名避免缓存，并用脚本替换所有 HTML 的引用）；然后运行 `python3 tools/jsy_site.py all`。
- **`tools/jsy_site.py`**：`shell` 刷新静态页的页头/页脚和 React 页的原始导航；`clean` 去 Manus 运行时、换资源版本、补懒加载；`sitemap` 重建 sitemap（只收 canonical 等于自身、非 noindex、非跳转的页面，lastmod 为当天）；`check` 查站内死链、JSON-LD、H1、红线词。
- **跳转页**：目录 + index.html，含 `meta refresh`、`location.replace`、canonical、可点击链接。
- **询盘去向**：所有表单 POST 到 `https://formsubmit.co/marketing@jsycrystal.com`，成功后到 `/thank-you/`；WhatsApp `https://wa.me/8613688980405`（Apple）；邮箱 marketing@jsycrystal.com。
- **发布**：push 到 main → GitHub Actions “pages build and deployment” 自动部署，约 1–2 分钟。用 `gh run list --repo gaogaoapple/jsycrystal-site` 看状态，再用 curl 查线上。
- **内容红线**：只写天然石；不写 925 银、珍珠；不用 ethical / fair-trade / sustainable / eco / charity 等说法；不编造认证、客户、数字（MOQ、交期、价格只用已有信息，否则写 contact us）。

### 验证（本批）
- 本地静态服务器：站内链接 0 死链；全部 JSON-LD 可解析；每页原始 HTML 有且只有 1 个 H1；红线词 0 命中。
- 本地 headless Chrome：React 页面（首页、contact、inquiry、private-label、产品、shop、how-it-works）正常渲染；React 表单已带 `_next`。
- 线上（提交 2765299，Pages run 42633567446 success，2026-11-09 22:21 北京时间部署完成）：GSC 列出的坏 URL 全部变为 200，或 301 → 200，跳转页 200 + meta refresh；sitemap 27 个 URL；首页原始 HTML 正文约 7,800 字符（改前约 190）；custom 页 JSON-LD 为 Organization / Service / FAQPage / BreadcrumbList；渲染后的 /contact/ 表单带 `_next`。
- 仍然：`http://jsycrystal.com/` 返回 500（见待办 3）。

### 待办（按优先级）
1. **【必须，Apple 本人做】FormSubmit 送达测试**：用自己的另一个邮箱在 https://jsycrystal.com/inquiry/ 提交一条测试；去 marketing@jsycrystal.com（含垃圾箱）找 FormSubmit 的激活邮件并点确认；再提交一次，确认收到邮件、能直接回复客户、提交后跳到 thank-you 页。没做这一步之前，表单是否能收到询盘都不能保证。
2. **GSC**：提交新 sitemap；对「重定向错误 / 404 / 软 404 / 5xx」各点「验证修复」；对 `/custom-gemstone-bracelet/`、首页、3 个恢复的产品页请求编入索引。1–2 周后看 custom gemstone bracelets 的排名变化。
3. **HTTP 500**：`http://jsycrystal.com/` 与 `http://www.jsycrystal.com/` 返回 Pingora 500（不是 GitHub），在域名/CDN 服务商那边改成 301 到 https。仓库内改不了。
4. **OEM / private label 落地页**：新做 `/oem-crystal-bracelet-manufacturer/` 静态页；把 `/private-label-jewelry/`（广告落地页，目前 React 渲染）改成静态页并加 FAQ。
5. **DIY**：先跟 Apple 确认是否真的供应散珠/半成品；确认后再做 `/diy-natural-stone-beads/`（只写天然石）。
6. **产品页**：8 个 React 产品页原始正文偏少（约 1,450 字符），可改成静态页并补规格/FAQ；为 strawberry、snow phantom、super seven 拍真实产品图后补图和 Product 结构化数据。
7. **图片**：corporate/travel 的 JPG（400–620KB）转 WebP；考虑 image sitemap。
8. **`/ketang/`**：介绍汕尾可塘珠宝/水晶集散地，与业务相关，保留；如长期不被收录，可合并进 `/factory/`。
9. **内容**：按审计选题写 2–3 篇文章（OEM vs private label、custom bracelet brief、MOQ 10 件试单）。

## 2026-11-09 23:3x 表单激活
- Apple 已在 marketing@jsycrystal.com 收到 FormSubmit 激活邮件并点了 Activate。
- 按 FormSubmit 建议，把 contact、inquiry、custom-gemstone-bracelet 静态表单和 home-image、whatsapp 两个 React 包里的表单地址，从明文邮箱换成 FormSubmit 别名（不再在表单 action 里暴露邮箱）。mailto 链接保持不变。
- 待办：Apple 再提交一次真实测试，确认收信和跳转 /thank-you/。

## 2026-11-09 23:59 陌生客户全站测试 + 去掉 "Apple" 人名
- 自测（硬刷新后）：首页导航、两条客户线卡片、浮动按钮、页脚、3 个产品页、custom/private-label/travel/corporate 全部正常，无 404。
- 真实提交 1 条测试询盘（标注 TEST），提交后跳到 /thank-you/，不再出现 FormSubmit 验证页。
- 按 Apple 要求，对客户可见文案里不出现 "Apple" 人名：travel-group-gifts、choose-supplier、about 的静态页和 React 包字符串，统一改成 our team / JSY Crystal team。

## 2026-11-10 00:5x 选题库 + 16 天日历 + OEM 落地页 + 旅行团下单指南
- **研究**：11 个同行/竞品站（Aeva、Peiax、Crystalrocc、Auranova、Customcy、Bestone 等）；Google 自动补全（US/AU/MY/UK）；Notion「JSY 已回复客户」库只读提炼 10 个客户痛点（不含客户名）。结果写在 `content/topic-library.md`（34 题）和 `content/content-calendar.md`（11-10～11-25 每天 1 项）。
- **市场**（Apple 最终决定）：美国为主；澳洲若干；马来西亚 1–2 篇；欧洲轻量 1–2 篇只写定制/贴牌，不写欧盟法规，不做意大利专题。
- **新页 1**：`/oem-crystal-bracelet-manufacturer/`（静态）。Title 对准 OEM crystal bracelet manufacturer；规格表、4 类买家、6 步流程、复购一致性、可塘位置、8 条 FAQ（含“是工厂还是贸易公司”的如实回答：合作工厂独家海外代理）、页内询盘表单（_subject = OEM crystal bracelet inquiry）。JSON-LD：Organization / Service / FAQPage / BreadcrumbList。
- **新页 2**：`/custom-bracelets-for-tour-groups/`（静态文章，原定 11-11，提前上线）。倒推时间线、选石、珠径与手围、吊牌字要短、包装、看样、统一收货、报价清单、6 条 FAQ。图片：复用仓库已有概念图，另存为 `media/custom-bracelets-for-tour-groups-tiger-eye-tag-concept.webp`，alt 准确并标注 Concept visualization，lazy load。JSON-LD：BlogPosting / FAQPage / BreadcrumbList。
- **“其他材质”一句话**（Apple 要求）：custom 页（正文 + FAQ + FAQ JSON-LD）、private-label 和 shop 的原始 HTML 预渲染里加了“Need other bead materials or crystal items? Tell us…”。注意：private-label、shop 仍是 React 页，浏览器里看到的是 React 渲染内容，这句目前只在爬虫读到的原始 HTML 里；等 11-12 private-label 静态化时一起放进可见页面。
- **内链**：静态页页脚加 “OEM manufacturing”“Tour group ordering guide”；React 页原始页脚加 OEM；travel-group-gifts 原始 HTML 加指南链接；custom 页 Related 加 OEM。llms.txt 加两页和“其他材质”说明。sitemap 29 个 URL。
- **JS 版本**：`assets/site-20261110.js`、`assets/site-home-20261110.js`（STATIC_ROUTES 加两条新路径），全站 HTML 和 `tools/jsy_site.py` 引用已换；旧 20261109 文件保留回滚。
- **验证**：`jsy_site.py check` 0 问题（THIN 提示为原有 React 页）；本地 headless Chrome 截图两页正常渲染。
- **下一步**：11-12 把 private-label 改成静态页 + FAQ；之后按日历每天 1 篇。
