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
- 简介正文已替换为用户确认的英文介绍：Ant Group 的 researcher and algorithm engineer；2025 年获得浙江大学硕士学位，导师为崔兆鹏教授；2022 年获得武汉大学计算机学院本科学位。研究经历和兴趣使用用户提供的表述，包含 3D vision、computer graphics、AIGC、多模态 GUI agents 的后训练与环境交互，以及对 AGI 和通用机器人的个人愿景。Ant Group、ZJU3DV group 和 Prof. Zhaopeng Cui 均附用户指定的链接。研究关键词保持为 GUI Agent、MLLM、3D Vision、Computer Graphics、AIGC。
- Awards 使用用户提供的信息：Chiang Chen Scholarship, Zhejiang University（2023、2024）；AEON Scholarship, Wuhan University（2020）；National Scholarship, Wuhan University（2019）。三项使用相同的普通文字样式。
- 浙江大学经历结束时间已更新为 2025 年 6 月。
- 已移除左上角 ZD. 标志和 About venue rankings 说明。
- 头像使用用户提供的党自强照片，原图保存在 `dist/assets/profile.jpg`，通过 CSS 圆形显示，取景略向右移使人物稍靠左并露出右侧地址牌；`site-data.mjs` 的 `profile.photo` 可更换图片地址。
- 联系邮箱已按用户要求设为 `ZiqDangQaQ@gmail.com`。
- 通义实验室和启林投资使用用户提供的图标，保存在 `dist/assets/logos/tongyi.png` 和 `dist/assets/logos/qilin.jpg`。两者在桌面端为 74×74 px，手机端为 63×63 px。Qilin Investment 是“启林投资”的暂用英文译名。
- ICLR 2026、WACV 2025、PRCV 2025 和 BMVC 2024 的缩略图使用用户提供的图片；其余论文图片来自论文或作者项目页。

## 论文和排名来源

最后更新：2026-12-03。以下为按用户修订要求显示的排名标签，CORE 在前，CCF 在后；空白标签不生成。ICLR 的 CCF A 与 CVMJ 的 CCF B 按用户提供的信息更新，不将该次修订描述为重新核对官方目录。

| 论文/出处 | 年份 | CORE | CCF |
| --- | --- | --- | --- |
| M²-Miner / ICLR | 2026 | A* | A |
| SemTalk / ICCV | 2025 | A* | A |
| GaussianUpdate / ICCV | 2025 | A* | A |
| Cascaded Dual Vision Transformer / WACV | 2025 | A | — |
| TexPro / Computational Visual Media (CVMJ) | 2025 | — | B |
| G²S-Indoor / PRCV | 2025 | — | C |
| MoManifold / BMVC | 2024 | A | C |

BMVC 的标签顺序为 CORE A、TH-CPL B、CCF C；CVMJ 的标签顺序为 CCF B、SCI Q1。新增标签按用户提供的信息显示。

`—` 表示按要求不显示该标签。下方链接保留为先前版本的资料来源。

- [用户的 Google Scholar](https://scholar.google.com/citations?user=SsN-risAAAAJ&hl=en)
- [CCF 人工智能目录](https://www.ccf.org.cn/Academic_Evaluation/AI/)
- [CCF 计算机图形学与多媒体目录](https://www.ccf.org.cn/Academic_Evaluation/CGAndMT/)
- [CORE / ICORE 会议排名](https://portal.core.edu.au/conf-ranks/)
- [ICLR](https://portal.core.edu.au/conf-ranks/2273/)
- [WACV](https://portal.core.edu.au/conf-ranks/763/)
- [BMVC](https://portal.core.edu.au/conf-ranks/296/)

每篇论文的标题、Paper、arXiv 和 Project 链接都指向其论文或作者页面，原始链接也保存在 `site-data.mjs`。

## 论文内容核对（2026-12-03）

逐篇核对了正式标题、作者姓名与顺序、共同一作、通讯作者和摘要。作者姓名与顺序没有发现错误；TexPro 的标题大小写已与正式期刊版一致。原来遗漏的 6 篇通讯作者已补齐，统一使用上标 `†`；共同一作使用上标 `*`，并保留原有说明。ICLR 原本的 3 位通讯作者保持不变。

| 论文 | 核对来源 | 共同一作 | 通讯作者 |
| --- | --- | --- | --- |
| M²-Miner | [ICLR 2026 正式论文首页和脚注](https://proceedings.iclr.cc/paper_files/paper/2026/file/0a6059857ae5c82ea9726ee9282a7145-Paper-Conference.pdf) | Rui Lv、Juncheng Mo | Ziqiang Dang、Chenguang Ma、Lei Zhao |
| SemTalk | [ICCV 2025 正式论文首页和脚注](https://openaccess.thecvf.com/content/ICCV2025/papers/Zhang_SemTalk_Holistic_Co-speech_Motion_Generation_with_Frame-level_Semantic_Emphasis_ICCV_2025_paper.pdf) | Xiangyue Zhang、Jianfang Li | Zhigang Tu |
| GaussianUpdate | [ICCV 2025 正式论文首页和脚注](https://openaccess.thecvf.com/content/ICCV2025/papers/Zeng_GaussianUpdate_Continual_3D_Gaussian_Splatting_Update_for_Changing_Environments_ICCV_2025_paper.pdf) | Lin Zeng、Boming Zhao | Zhaopeng Cui |
| Cascaded Dual Vision Transformer | [WACV 2025 正式论文首页和脚注](https://openaccess.thecvf.com/content/WACV2025/papers/Dang_Cascaded_Dual_Vision_Transformer_for_Accurate_Facial_Landmark_Detection_WACV_2025_paper.pdf) | Ziqiang Dang、Jianfang Li | Jianfang Li |
| TexPro | [CVMJ 正式期刊 PDF](https://www.sciopen.com/local/article_pdf/10.26599/CVM.2025.9450489.pdf)及[出版社页面](https://www.sciopen.com/article/10.26599/CVM.2025.9450489) | Ziqiang Dang、Wenqi Dong | Zhaopeng Cui |
| G²S-Indoor | [Springer 正式章节页面：标题、作者、摘要及 Corresponding author](https://link.springer.com/chapter/10.1007/978-981-95-5737-0_28) | 出版社公开页面未注明共同一作，不添加 | Zhaopeng Cui |
| MoManifold | [BMVC 2024 正式论文首页和脚注](https://bmva-archive.org.uk/bmvc/2024/papers/Paper_108/paper.pdf) | Ziqiang Dang、Tianxing Fan | Zhaopeng Cui |

摘要保留精简英文概述，不冒充逐字原文。此次按正式摘要校准了研究问题、关键方法和实验结论，并去掉项目主页介绍、访问引导及代码发布宣传。尤其补充了 SemTalk 的粗到细交叉注意力与节奏一致性、G²S-Indoor 的误差驱动体素细分和递归融合，以及 TexPro 的视图对齐与材料分类匹配。

核对范围：前 5 篇及 MoManifold 使用正式 PDF；G²S-Indoor 的正文 PDF 需要订阅，相关信息依据出版社公开提供的完整摘要、作者名单和通讯作者栏核验。PRCV 2025 为会议年份，出版社的章节上线时间为 2026 年，页面保留会议年份。

## 部署

将 `dist/` 的内容放到任何静态托管服务即可，无需服务端。

### GitHub Pages

本项目已包含 `.github/workflows/deploy-pages.yml`。提交到 `main` 后，工作流使用 Node.js 24 生成主页，并且只发布 `dist/` 内的网页与资源。

若使用目标网址 `https://ziqiangdang.github.io/`：

1. 仓库所有者必须是用户名或组织名为 `ziqiangdang` 的账号。可以在现有个人账号下创建同名组织，名称是否可用以 GitHub 的检查结果为准。
2. 在该所有者下创建公开仓库 `ziqiangdang.github.io`，将本项目源代码上传到仓库的 `main` 分支，包含 `.github/` 目录。
3. 打开仓库的 **Settings → Pages**，将 **Build and deployment → Source** 设置为 **GitHub Actions**。
4. 在 **Actions** 中等待 **Deploy homepage to GitHub Pages** 成功。若首次上传早于启用 Pages，可手动运行该工作流。

以后修改 `site-data.mjs`、样式或图片后，提交到 `main` 即可自动更新网站。`dist/.nojekyll` 同时保留，便于使用其他静态托管方式。

`.openai/hosting.json` 是此次 Sites 私人预览的发布配置，与 GitHub Pages 部署互相独立。源代码内不包含部署凭证。

## 验证

浏览器验证涵盖 320、390、768、1024、1440 像素宽度，以及图片加载、论文数量、排除项、作者高亮、排名标签、摘要展开、导航、主题持久化和横向溢出。验证报告和截图保存在本地 `verification/`，不随网页部署。

浙江大学和武汉大学的校徽使用用户提供的 JPG 原图，通过统一圆形容器和留白缩放补偿使徽章视觉大小一致：桌面容器为 74×74 px，手机端为 63×63 px。校徽保留原有颜色。

参考设计：[Zesong Yang](https://yzszy.github.io/) · [Yuan Li](https://y-u-a-n-l-i.github.io/)。按用户要求，网页底部已移除设计来源文字，参考链接保留在本说明中；论文图片版权属于相应作者。
