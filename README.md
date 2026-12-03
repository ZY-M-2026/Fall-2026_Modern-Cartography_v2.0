# 从国科大出发 · 低碳绿色出行

现代地图学课程作品，作者：ZY-M-2026，非学校或交通运营方官方发布。

- 在线网页：https://zy-m-2026.github.io/Fall-2026_Modern-Cartography/
- 方法与数据说明：methods.html
- 实践回溯：docs/REFLECTION.md
- 如实自查：docs/QA-CHECKLIST.md

## 地理问题与功能

同一目的地，从国科大四校区出发的公共交通耗时、换乘与步行负担如何不同？默认雁栖湖，可切换奥运村、中关村、玉泉路。路线比较使用百度实际查询结果，记录查询时间与策略，不使用人工耗时补齐失败结果。四校区比较由用户按需发起四次独立查询，不能视为严格同一时刻的实验或因果结论。

培养单位辅助视图按已核实通讯城市归省，以气泡面积／柱高表达目录记录总数，不用总数进行省域分级设色。城市图表与目录联动。kepler.gl仅为图层参数、属性提示和筛选设计参考，未引入其运行时。

## 数据与质量

data/institutions.json：国科大官方培养单位目录和官方招生通讯地址，156条记录、146条已核实城市、10条缺失。每条保留来源和原分类。名称省略号已据官方页面补齐。data/operations.json：公交地铁目录和部分时刻快照。data/provinces.json：城市归省映射。data/metadata.json：数据定义与坐标说明。data/quality-report.json：校验结果。缺失不是零，样本不是完整普查。

来源：https://www.ucas.ac.cn/zzjg/pydw/index.htm
https://admission.ucas.ac.cn/Assistant/ContactInformation/b6230dd9-bc46-4bbf-ad1f-7c4c6ba6ae58

## 坐标、投影与制图

百度检索、路线和省级地理编码均采用平台原生BD-09，叠加百度底图，保留原生比例尺、版权及审图信息。省级代表点为平台对省名返回的位置，不是单位入口或严格几何质心。未混用高德GCJ-02与WGS84坐标。在线投影不用于计算图面省区面积；无全球面积专题。首页连接插画的位置仅为排版，不是地理数据。

比例符号：气泡面积与条目数成正比，柱高线性对应数量；附1/10/50条图例。蓝色#0072b2，选中橙色#e69f00；文字和线型辅助编码。标准地图完整原图仅在展开参考时加载。六处版图专项、色觉专项、微信真机需作者继续核验，自查文件不自动宣称全部通过。

## 运行和部署

网站根目录即首页 index.html，使用HTTPS静态托管。GitHub Pages：main、/(root)，保留assets、data、docs和.nojekyll。上传包需解压后上传内部所有文件，不只上传HTML。

完整源码包以dist为部署目录；Node.js20+运行 `node dev-server.mjs`，打开http://127.0.0.1:4173/。无第三方npm依赖。验证：`node validate-data.mjs`、`node verify-course.mjs`。真实服务验证需设置TRANSIT_LIVE_URL为已加入百度白名单的正式网址。config.js为浏览器端AK配置，高德仍关闭，不填服务端私钥。不要直接双击HTML打开模块。

## 版权与复用

具体来源、标识权利与许可证见credits.html及assets。公开源码不表示第三方校徽、标准地图或其他资料自动获得商业授权。侵权和纠错通过课程作品原发布渠道反馈，不公开个人联系方式。
