# 个人网站 · 景楚然

太原理工大学本科在读的个人简介网站，纯静态站点，无需构建。

## 在线访问

- WorkBuddy 托管版：https://jing-profile.app.workbuddy.host/?sharecode=7SARO5C2UZ
- Cloudflare Pages 版：部署后在此处补充链接

## 页面结构

| 文件 | 说明 |
| --- | --- |
| index.html | 首页（个人简介导航） |
| works.html | 作品集（含 AI 产物区） |
| gallery.html | 作品墙 |
| blog.html / blog-wall.html / blog-post-1.html / blog-post-2.html | 博客列表、博客墙与文章详情 |
| resume.html / resume.pdf | 简历页与 PDF 下载 |
| parrot-run/ | Canvas 小游戏「鹦鹉快跑」（自包含） |
| mystery-invite/ | 邀请函彩蛋页（base64 内嵌） |
| c-practice/ | C 语言在线练习页（依赖 Tailwind / Monaco CDN） |

## 本地运行

```bash
# 在项目根目录执行，任选其一
python -m http.server 8642
npx serve .
```

然后浏览器打开 http://localhost:8642 即可。

## 部署方式

- **Cloudflare Pages**：Git 集成自动部署
  - 构建命令：留空（纯静态，无需构建）
  - 输出目录：`/`（项目根目录）
- 推送到 main 分支后自动触发构建与发布
