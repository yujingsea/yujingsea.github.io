# 瑜璟博客

[博客首页](https://yujingsea.github.io/) · [在线写作](https://app.pagescms.org/) · [发布记录](https://github.com/yujingsea/yujingsea.github.io/actions/workflows/pages.yml)

在 Pages CMS 里选择 `yujingsea/yujingsea.github.io` 的 `main` 分支，进入「文章」。
新文章默认是草稿，确认后取消「草稿」并保存。技术文章可以切到 Source 模式粘贴 Markdown。
仓库公开，草稿和上传的图片也公开，请勿写入私人信息。

正文保存在 `shirones/content/posts/`，后台上传的图片在 `public/uploads/`。
也可以在 GitHub 网页上直接添加 Markdown 文件。最简示例：

```markdown
---
title: 文章标题
published: 2026-12-21T18:00:00+08:00
draft: true
---

正文
```

推送到 `main` 后，GitHub Actions 的 `Publish blog` 自动构建并发布 `dist/`。
请保持 Settings → Pages → Source 为 GitHub Actions，避免从源码目录发布 README。

## Theme

This site runs on [Shirone](https://github.com/LyraVoid/Shirone) — an
anime-inspired, Material 3 Expressive blog theme for Astro, installed as the
`shirones` npm package.

## Commands

```bash
pnpm install   # install dependencies (run once after init)
pnpm dev       # start the dev server at http://localhost:4321
pnpm build     # static build → dist/
pnpm preview   # preview the production build locally
```

## Project layout

| Path | What it is |
| --- | --- |
| `shirones/config/` | site configuration — URL, title, theme colour, sidebar, fonts (TypeScript, fully typed) |
| `shirones/config/data/` | friends, projects, skills, timeline, … |
| `shirones/content/` | your posts, moments and other collections |
| `src/components/` | drop a file here to override a theme component (mirrors the theme's `src/components/` tree) |
| `src/layouts/` | …same for layouts |
| `public/` | static assets (favicons, banners, images) |

## Updating the theme

```bash
npx shirones init            # report drift only
npx shirones init --update   # add missing files without replacement
npx shirones init --force    # replace the template after backing up the old copy
```

`--force` moves the previous `shirones/`, `public/` and project scaffold files
to `.shirones-backup/` before copying the installed template. See the package
documentation for the full configuration reference and component-override rules.
