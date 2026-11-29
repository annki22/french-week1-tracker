# Carnet de français · 法语学习手记

直接用浏览器打开同目录的 `index.html`。HTML、样式、脚本和巴黎插画均在本地，无需安装、构建或联网。播客、词典和 AI 陪练请在各自的应用中使用。

- 七天共 22 项练习，预计 250 分钟。默认从 2026-11-30 开始，调整日期会平移七天的日历，保留各天记录。
- 勾选当天任意一项即算打卡。连续打卡从最近有勾选的计划日向前数。补充事项计入完成率和预计分钟数。
- 每天独立正计时。切换页面或关闭后再打开，运行中的计时按实际经过的时间累计，超过当天预计时长也会继续。开始另一天的计时会暂停原先的一次。点击「记入当天」将本段时长计入当天，并把计时器归零。
- 每天可复制陪练指令，记录收获、生词、卡壳点和体感。「周复盘」汇总七天记录，可导出 Markdown。
- 进度自动保存到当前浏览器的 localStorage。换浏览器、换打开方式或移动目录前，请从「数据管理」导出 JSON，再在新位置导入。备份保留计时进度，恢复后可手动续计。导入和清空本周数据均需确认。

## 在 GitHub Pages 部署与添加到 iPhone 主屏幕

1. 准备发布时，将项目文件放到 GitHub 仓库 `main` 分支的根目录，保留 `icons/` 和空文件 `.nojekyll`。
2. 在仓库的 **Settings → Pages** 选择 **Deploy from a branch**，选 `main` 和 `/(root)`，保存。部署完成后，用 iPhone 的 Safari 打开 Pages 显示的 HTTPS 地址，通常为 `https://<用户名>.github.io/<仓库名>/`。[GitHub Pages 官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
3. 在 Safari 轻点「共享」→「添加到主屏幕」。若看到「作为网页 App 打开」，将它开启，再轻点「添加」。[Apple 使用手册](https://support.apple.com/zh-cn/guide/iphone/iphea86e5236/ios)
4. 第一次从主屏幕打开「法语手记」时保持联网，让页面完成离线缓存。之后可在飞行模式下重新打开，继续打卡、计时和写复盘。发布新版后，联网刷新即可读取新内容。

如果电脑上已有打卡记录，先导出 JSON，再到 iPhone 主屏幕版的「数据管理」导入一次即可接着学。
