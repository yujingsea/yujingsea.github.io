---
title: 从 Hexo 到 Astro：瑜璟博客的重建过程
draft: false
published: 2026-12-21T23:58:00+08:00
description: " Hexo+Butterfly+Waline(leancloud) -> Astro+Shirone+Waline(Netlify)"
category: 博客搭建
tags:
  - 博客搭建
pinned: false
---
我的旧博客使用的是 Hexo+Butterfly的组合，评论系统接入过 Gitalk、Twikoo 和 Waline，网站部署在 GitHub Pages 上。后来硬盘坏掉了，本地文件丢失，所以博客暂时搁置了。

在现在这样的ai时代，读取旧博客的GitHub 仓库里的文章和主题配置进行博客重建已经相当容易了，但是新的框架往往也是相当好用，我关注的主要是网站加载速度和简约风格。所以我选择了Astro+Shirone主题的组合。以后在这个基础上进行魔改和拓展。

文章保存在 GitHub 仓库的 `shirones/content/posts/` 目录中，通过PageCMS在线编辑和发布，文章、瞬间和关于界面都可以添加到PageCMS进行修改。

博客图片目前保存在同一个 GitHub 仓库的 `public/` 目录中。文章中的上传图片放在 `public/uploads/`，后续再考虑有没有必要使用图床，之前用的是Typora+PicGo+阿里云OSS搭建的图床。

直到最近才发现leancloud已经停止服务了，我的少量网站评论由leancloud管理可以说是免费又方便的选择。虽然现在评论系统的部署依旧有很多选择，但能在国内访问且免费的部署选择已经不多了。

之前也有尝试过买域名和服务器然后使用wordpress建站，也是相当方便，但是这样的静态博客对我来说就已经足够了。