---
title: 从 Hexo 到 Shirone：瑜璟博客的重建过程
draft: false
published: 2026-12-21T23:58:00+08:00
description: 记录一次从旧 Hexo 博客残留页面出发，重建 Astro、Shirone 与 GitHub Pages 博客的过程。
category: 博客搭建
tags:
  - Astro
  - Shirone
  - GitHub Pages
  - Pages CMS
  - 博客
pinned: false
---

这篇文章记录瑜璟博客的重建过程。

我的旧博客使用的是 Hexo，主题是 Butterfly，评论系统接入过 Gitalk、Twikoo 和 Waline，网站部署在 GitHub Pages 上。后来本地文件丢失，原来的文章和配置无法继续从本地提交，维护体验也变得越来越不稳定。

好在已经发布的网页和 GitHub 仓库还留下了一些线索。于是我决定不再原样恢复旧的 Hexo 工程，而是重新搭建一套结构更清晰、适合在线写作的博客。

## 为什么选择 Astro 和 Shirone

这次选择了 Astro 作为站点框架，并使用 Shirone 作为主题。

Astro 适合内容型网站：文章在构建时生成静态页面，部署简单，访问速度也比较稳定。Shirone 则提供了完整的博客页面、文章列表、侧边栏、归档、标签、分类、目录、主题切换和响应式布局，不需要从空白页面开始制作。

我保留了 Shirone 原有的页面结构，只做了适合自己的调整：

- 网站标题改为“瑜璟博客”；
- 更换了头像和主页背景图；
- 保留主页侧边栏，不让文章区域失去平衡；
- 将主页标题缩小到更适合阅读的尺寸；
- 接入了自己的网易云歌单；
- 暂时关闭相册、游戏、动漫等不需要的扩展页面。

这样既保留了主题的完整功能，也避免主页变得过于拥挤。

## 文章和图片放在哪里

文章源文件保存在 GitHub 仓库的 `shirones/content/posts/` 目录中。每篇文章使用一个目录，目录内放置 `index.md` 文件。

文章开头是 frontmatter，用来设置标题、发布时间、摘要、分类、标签和草稿状态。例如：

```yaml
---
title: 文章标题
draft: false
published: 2026-12-21T23:58:00+08:00
description: 文章摘要
category: 分类
tags:
  - 标签
---
```

博客图片目前保存在同一个 GitHub 仓库的 `public/` 目录中。头像和主页背景图属于站点资源，放在仓库里最简单，也最容易随源码一起备份。文章中的上传图片则放在 `public/uploads/`，发布后会变成网站的 `/uploads/` 路径。

对于目前这个博客，构建产物还很小，图片直接存放在仓库不会带来明显的速度问题。以后如果图片数量明显增加，再考虑把文章图片迁移到对象存储或独立图床。

## 为什么使用 Pages CMS

以前我习惯在本地编辑 Markdown，再使用 Git 推送到 GitHub。这个方式适合熟悉 Git 的人，但本地环境一旦丢失、依赖安装失败，或者网络不稳定，发布文章就会变得很麻烦。

现在使用 Pages CMS 在线编辑文章。它直接连接 GitHub 仓库，保存文章时会向 `main` 分支提交修改。这样文章仍然是标准 Markdown，源码和历史记录也都保留在 GitHub 中，但不再要求我必须在本地配置完整的开发环境。

发布文章的流程是：

1. 登录 Pages CMS 并选择 `yujingsea/yujingsea.github.io` 仓库；
2. 进入“文章”集合，新建或编辑文章；
3. 填写标题、摘要、分类、标签和正文；
4. 确认取消“草稿”选项；
5. 保存并等待 GitHub Actions 完成构建。

如果要删除文章，可以在 Pages CMS 中删除对应文章并保存，也可以直接删除 GitHub 中对应的文章目录。删除后同样会触发重新部署。

## GitHub Pages 如何发布网站

当前网站的源码和文章都保存在公开仓库：

```text
https://github.com/yujingsea/yujingsea.github.io
```

GitHub Actions 会在 `main` 分支有新提交时运行。工作流会安装依赖、执行 Astro 构建，然后把 `dist/` 目录发布到 GitHub Pages。

因为仓库名称和用户主页地址一致，所以网站使用根路径：

```text
https://yujingsea.github.io/
```

这与部署到普通项目仓库不同。项目仓库通常会使用 `/仓库名/` 作为路径前缀，需要额外配置 `base`；当前博客使用用户主页仓库，不需要增加这一层路径。

## 评论系统的选择

Shirone 目前预留了 Twikoo、Waline 和 Giscus 三种评论接入方式。

Twikoo 和 Waline 更适合允许游客留言，但需要额外部署服务端并准备数据库。Giscus 直接使用 GitHub Discussions 保存评论，维护成本较低，但评论者需要登录 GitHub。

旧博客曾经接入过 Twikoo 和 Waline。由于 LeanCloud 已经发布停服公告，旧评论数据应该先从原服务中导出，再决定是否迁移。新博客暂时不急着启用评论，等确认旧数据是否能够恢复后，再选择 Twikoo、Waline 或 Giscus。

## 后续计划

目前这套博客已经完成了基础重建，后续会保持简单，不一次性加入太多功能。

接下来主要考虑几件事：

- 整理并导入旧博客中真正值得保留的文章；
- 确认旧评论数据能否备份和迁移；
- 根据中国大陆的访问情况，评估是否增加 Cloudflare Pages 或 EdgeOne Pages 作为备用部署；
- 图片数量增加后，再评估独立图床或对象存储；
- 继续微调字体、间距和侧边栏，让阅读体验保持清爽。

对个人博客来说，能够稳定写作和发布，比堆叠很多功能更重要。现在我可以直接用 Pages CMS 写文章，GitHub 负责保存源码和历史记录，GitHub Actions 负责发布，这套流程已经足够支撑日常更新。
