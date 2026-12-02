# 五里雾

本站使用 Hugo 0.171.0。进入本站目录后运行 `hugo server` 可以在本机预览。新文章可用 `hugo new content posts/my-post.md` 创建，填写标题和正文后，设置 `draft: false` 即可发布。通过文章头部的 `url` 字段指定旧网址，例如 `url: /my-post/`。

## 控制文章显隐

- **公开**。设置 `draft: false`，构建后文章会出现在列表中。
- **草稿**。设置 `draft: true`。本机可运行 `hugo server -D` 阅读，正式构建会跳过这篇文章。公开仓库的读者仍可查看源文件和提交历史。需要保密的文章、附件和整站备份应保存在仓库之外。
- **仅通过链接阅读**。保留 `draft: false`，并在文章头部加入以下字段。页面仍可直接访问，列表和 RSS 会省略它，搜索引擎会收到 `noindex` 标记。手写在其他页面上的链接需要单独处理。

```yaml
build:
  list: never
sitemap:
  disable: true
```

历史评论按文章保存。只导入旧站已公开且审核通过的评论，模板展示昵称、日期和正文。原评论链接可通过 `#comment-数字` 访问。

## 发布

将文章提交并推送到 `main` 后，GitHub Actions 会重新构建并发布到 <https://dzxmxd.github.io/>。也可以从 Actions 页面手动运行 Deploy Hugo to GitHub Pages。
