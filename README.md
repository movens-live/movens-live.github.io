# Movens-Live 项目主页

页面就是 `index.html`。样式在 `static/css/style.css`，`static/js/main.js` 只做两件事：复制 BibTeX、点章节跳到视频对应位置。纯静态页面，不连任何外部资源，不需要构建，GitHub Pages 原样发布。

## 本地预览

在本文件夹里运行下面这行，再用浏览器打开 http://localhost:8000 。直接双击 `index.html` 也能看，但视频拖动和章节跳转用本地服务器更稳。

```
python3 -m http.server 8000
```

## 发布到 GitHub Pages

1. 在网页上新建组织 `movens-live`（Free 即可）：https://github.com/account/organizations/new
2. 在组织下新建公开仓库 `movens-live.github.io`，README、.gitignore、license 都不要勾：https://github.com/organizations/movens-live/repositories/new
3. 本文件夹已经是 git 仓库，主分支是 `main`，有一个提交。在本文件夹里运行：

```
git remote add origin https://github.com/movens-live/movens-live.github.io.git
git push -u origin main
```

4. 打开仓库的 Settings → Pages，确认 Source 是 Deploy from a branch，分支 `main`，目录 `/ (root)`。几分钟后 https://movens-live.github.io 就能访问。

装了 GitHub CLI 的话，第 2、3 步可以换成这一行：

```
gh repo create movens-live/movens-live.github.io --public --source . --remote origin --push
```

视频 `static/videos/movens-live_demo.mp4` 是 35.7 MB，低于 GitHub 单文件 50 MB 的警告线，不用 Git LFS。

## 链接出来以后要改的地方

都在 `index.html` 里，改完 commit 再 push。

| 要改什么 | 在哪 | 怎么改 |
|---|---|---|
| 论文、代码、模型权重、Movens-Duplex 数据集和基准的按钮 | 搜 `RESOURCE LINKS`（第 54–94 行） | 注释里给了“Coming soon”和“Available”两种写法，把对应的 `<span class="res is-soon">` 换成带链接的 `<a class="res is-on" href="...">`，圆点换成 `dot dot-on`，文字换成 `Available` |
| BibTeX 里的 arXiv 编号 | 搜 `XXXX.XXXXX`（第 228 行） | 换成真实编号 |
| 结果图 | `static/images/key_results.png`（已放好，就是论文图 4） | 论文里的图 4 改了以后，用 350 dpi 重新导出 PNG 覆盖这个文件；宽高比变了的话，同步改第 188 行 `<img>` 的 width 和 height |
