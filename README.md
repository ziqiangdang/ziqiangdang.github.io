# Ziqiang Dang · 党自强

轻量的学术个人主页，使用 HTML、CSS 和少量原生 JavaScript，无第三方前端依赖。所有字体、论文缩略图和机构标志均保存在本地，页面运行时不依赖外部 CDN。

## 本地使用

在本目录执行：

```powershell
node scripts/build.mjs
node scripts/serve.mjs
```

在浏览器打开 `http://127.0.0.1:4173`。`dist/index.html` 也可以直接双击打开。

## 修改内容

- `site-data.mjs`：简介、关键词、论文、工作和教育经历、奖项。
- `dist/style.css`：布局、配色、响应式和打印样式。
- `dist/app.js`：主题切换与导航。
- `dist/assets/`：本地字体和图片。
- `scripts/build.mjs`：将数据生成完整的静态 HTML；内容在禁用 JavaScript 时仍然可读。

修改 `site-data.mjs` 后执行 `node scripts/build.mjs`。

## 本次内容约定

- 已删除参考主页 1 的论文悬浮侧栏和 Open-Source Projects。
- 主体延续参考主页 1 的头像与简介、研究关键词、图文论文列表、细分隔线和胶囊链接样式。
- 经历采用参考主页 2 的机构标志加详细信息的逐行布局，共 7 段，按开始日期倒序排列。
- 背景对应参考主页 2 的径向渐变方式，改成极浅蓝色；默认浅色，可手动切换深色并记忆选择。
- Google Scholar 共 9 条记录，排除用户指定的 SparkUI-Parser 和 Difficulty-Aware Reasoning 后，保留 7 篇。
- 简介和两项 Awards 按要求暂时使用参考主页 1 的内容。简介以英文重新表述，事实仍来自原参考，**不是党自强的正式履历**；发布到公开学术主页前应替换。研究关键词保持原样。
- 头像使用 ZD 字母占位，没有使用参考主页作者的照片。后续可替换 `scripts/build.mjs` 中 `.portrait` 为自己的图片。
- 邮箱来自 M²-Miner 作者项目页及论文中的公开通讯信息。
- Qilin Investment 是“启林投资”的暂用英文译名，文字标志不是该机构的官方 logo。
- G²S-Indoor 缩略图为概念示意图，图中已有标明；其余论文图片来自论文或作者项目页。

## 论文和排名来源

核对日期：2026-12-01。排名以目录中的 venue 为单位，不把 CAAI、CCF 或 CORE 混用，也不把期刊 CVMJ 和会议 CVM 混用。

| 论文/出处 | 年份 | CCF | CORE（ICORE2026） |
| --- | --- | --- | --- |
| M²-Miner / ICLR | 2026 | Not listed | A* |
| SemTalk / ICCV | 2025 | A | A* |
| GaussianUpdate / ICCV | 2025 | A | A* |
| Cascaded Dual Vision Transformer / WACV | 2025 | Not listed | A |
| TexPro / Computational Visual Media (CVMJ) | 2025 | C | N/A（期刊不适用会议排名） |
| G²S-Indoor / PRCV | 2025 | C | Not listed |
| MoManifold / BMVC | 2024 | C | A |

`Not listed` 表示不在所查目录中，不表示排名 C；`N/A` 表示该排名体系不适用。

- [用户的 Google Scholar](https://scholar.google.com/citations?user=SsN-risAAAAJ&hl=en)
- [CCF 人工智能目录](https://www.ccf.org.cn/Academic_Evaluation/AI/)
- [CCF 计算机图形学与多媒体目录](https://www.ccf.org.cn/Academic_Evaluation/CGAndMT/)
- [CORE / ICORE 会议排名](https://portal.core.edu.au/conf-ranks/)
- [ICLR](https://portal.core.edu.au/conf-ranks/2273/)
- [WACV](https://portal.core.edu.au/conf-ranks/763/)
- [BMVC](https://portal.core.edu.au/conf-ranks/296/)

每篇论文的标题、Paper、arXiv 和 Project 链接都指向其论文或作者页面，原始链接也保存在 `site-data.mjs`。

## 部署

将 `dist/` 的内容放到任何静态托管服务即可。对于 GitHub Pages，把 `dist/` 内文件放入 Pages 配置的发布目录，或通过 Actions 将 `dist/` 作为 artifact 发布；无需服务端。`dist/.nojekyll` 用于跳过 Jekyll。

`.openai/hosting.json` 是此次 Sites 私人预览的发布配置，与 GitHub Pages 部署互相独立。源代码内不包含部署凭证。

## 验证

浏览器验证涵盖 320、390、768、1024、1440 像素宽度，以及图片加载、论文数量、排除项、作者高亮、排名标签、摘要展开、导航、主题持久化和横向溢出。验证报告和截图保存在本地 `verification/`，不随网页部署。

参考设计：[Zesong Yang](https://yzszy.github.io/) · [Yuan Li](https://y-u-a-n-l-i.github.io/)。网页底部保留设计来源链接；论文图片版权属于相应作者。
