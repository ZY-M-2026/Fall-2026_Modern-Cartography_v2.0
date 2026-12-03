# 2026-12-03优化版上传提醒

本次必须同时上传 assets、data、docs 三个文件夹，以及全部HTML/CSS/JS。methods.html、course.css、json-data.js都是新增文件。上传后保留index.html与这三个文件夹在同一层。不要仅替换旧的几个HTML，否则JSON和方法页会404。

# GitHub Pages 整理和发布清单

适用：本次“从国科大出发”纯静态网站上传包。上传包根目录已包含网页，不需要编译，不需要购买服务器。百度地图 API 已启用，高德保持关闭。

## 1. 创建或选择仓库

- [ ] 登录你自己的 GitHub 账号，创建仓库，例如 `ucas-green-travel`。
- [ ] 使用 GitHub Free 时选择 Public（公开仓库）。如果已有相同用途的仓库，直接更新它，不需要再次创建。
- [ ] 仓库说明可写：中国科学院大学四校区绿色出行与培养单位分布课程作品（非官方）。

## 2. 整理并上传文件

- [ ] 下载最新 `国科大绿色出行_GitHubPages.zip`，先在电脑上解压。
- [ ] 在 GitHub 仓库选择 Add file → Upload files，上传解压后里面的文件和 assets 文件夹。
- [ ] 确认打开仓库就能看到 `index.html`，不要在外面再套 `dist` 或压缩包同名文件夹；不要只上传 ZIP 文件。
- [ ] 保留 `.nojekyll`。如果电脑隐藏了这个文件，可在 GitHub 使用 Add file → Create new file，文件名填 `.nojekyll`，内容写一行注释后提交。
- [ ] 点击 Commit changes 提交，分支一般为 `main`。

推荐仓库结构：

```text
ucas-green-travel/
  index.html                    首页
  map.html                      四校区出行与地图界面
  lines.html                    公交／地铁运营目录
  institutions.html             培养单位与省级分布图
  campus.html                   校史、校情及四校区
  places.html                   北京打卡指南
  about.html / credits.html      方法、来源与版权
  config.js                     地图开关，当前关闭且Key为空
  institutions-data.js           核实后的单位与地址数据
  provinces.js / province.css    省级汇总、底图符号及交互
  statistics.js                 城市柱图、气泡图及统计表
  其他 .js / .css 文件            全部保留，不要按“看起来没用”删除
  assets/                       官方地图、校徽、字体、许可证等
  .nojekyll
  README.md                     本清单
```

- [ ] 不上传个人凭据、聊天记录、下载研究临时文件、`.git`、`.openai` 或本地浏览器测试目录。这些均不在本次上传包内。
- [ ] 不要添加一个笼统的素材开源许可证：官方校徽、地图、字体及第三方资料各有权利和使用条件，应保留现有来源及许可证说明。

## 3. 开启 Pages

- [ ] 仓库 Settings → Pages。
- [ ] Build and deployment 下，Source 选 **Deploy from a branch**。
- [ ] Branch 选 **main**，文件夹选 **/(root)**，点击 Save。
- [ ] 等待部署完成；在 Pages 页面查看实际发布网址，或在 Actions 查看部署结果。
- [ ] 项目网址通常是 `https://你的用户名.github.io/ucas-green-travel/`，以 GitHub 实际显示为准。

官方依据：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 4. 电脑与手机验收

- [ ] 首页、导航、校徽与来源说明正常显示。
- [ ] 培养分布页默认显示中国底图，省级气泡与柱状可以切换。
- [ ] 点一个省级符号，检查单位列表同步筛选；切换“全部区域”可以恢复。
- [ ] 在手机浏览器打开相同网址，点“导航菜单”，地图可横向滑动、放大；也可通过省级清单查看数量。
- [ ] 使用手机蜂窝网络和校园 Wi-Fi 分别打开一次，确认实际访问情况。不要把本机的 localhost 网址分享给别人。
- [ ] 百度底图和路线能正常查询；检查新域名是否已加入百度 Referer 白名单。高德仍关闭。

## 5. 以后如何更新

- [ ] 页面或样式改动：上传对应 HTML/CSS/JS 文件并提交。
- [ ] 单位地址改动：更新 `institutions-data.js`，保留地址来源和核对状态；省级数量自动按城市归组计算。
- [ ] 一次改动多个关联文件时，尽量同一次 Commit 一起提交，避免半更新状态。
- [ ] 每次提交 main 后，等待 Pages 自动重新发布；若仍显示旧版，用浏览器强制刷新或新开隐私窗口。
- [ ] 若已有旧版文件，使用同路径的新文件覆盖。新增 `provinces.js` 和 `province.css` 必须一并上传。

## 6. 已启用的百度地图配置

- [ ] 先确定最终 GitHub Pages 访问网址，按地图平台规则配置 Referer 白名单。
- [ ] `config.js` 中 `apiEnabled` 改为 `true`，填写百度浏览器端 `baiduAk`，`provider` 保持 `baidu`。
- [ ] `amapEnabled` 继续为 `false`；高德目前仅为后续候选服务，不是本版实际数据来源。
- [ ] 提交后再验证真实路线、线路方向和城市／卫星底图。百度服务已经开启；具体联调状态以随包验证记录为准。

GitHub Pages 的地址不保证所有网络均稳定可达。当前会话未连接你的 GitHub 账号，本文件是可执行的整理清单，不表示已经在你的账号创建或发布仓库。
