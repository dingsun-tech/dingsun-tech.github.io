# AI 算量 · 网页 HTML 标准 v1

2026-12-15 整理。依据是 AI 算量项目现行代码（core/ 下的建页脚本）、作业 SOP 3.3 和老板历次定下的规矩，没有另编新规矩。以后改建页代码时同步改这份。

## 1. 管哪些网页

- 土建三维页：桩、承台、梁板柱、墙、门窗、楼梯、装饰分层，点构件看计算式和出处。
- 机电三维页：水、暖、电、消防管网，管件、支吊架、桥架、器具。
- 料单页和工程量对比表页。

交付形式只用网页（手机能看），不出 IFC。每次重建都更新同一个网页，不另开新页，并报版本号。

## 2. 总原则（老板定的，必守）

1. 网页和算量读同一个带哈希的构件快照。机电是单一几何源（core/mep_geom.py），网页、碰撞、门禁只读它，哈希不一致拒绝出页。
2. 三维跟现实一样，不许整板、整块"示意"。外墙保温装饰层按洞口开洞并半透明，垫层扣占位，坡道按坡面，楼梯按剖面每跑摆，每个类别有自己的颜色。【老板 12-08】
3. 进量的必须看得见（R-QA-01）：清单来源构件在网页上必须有图元，不画的要写理由。网页也不许画不进量的几何。
4. "已含在某构件里"的东西，三维里必须找得到。
5. 证据不够的构件按推定值出量，网页标红，同时进疑问单。
6. 显示层（门画成打开、楼梯加踏步、漫游、传力动画）只管显示，不改任何量和几何。

## 3. 文件形式

- 单文件 HTML：`<!DOCTYPE html>`，`<html lang="zh">`，`<meta charset="utf-8">`，`<meta name="viewport" content="width=device-width,initial-scale=1">`。
- three.js 内嵌在页面里（core/three.module.min.js），不依赖外网。
- 数据内嵌为一行 `const D={...};`。离线质检、老板视角回归、反建 glb 都从这一行取数据，所以这一行的写法不能改。
- 模板是 core/model3d_viewer.html，由 core/model3d_export.py 填数据和类别颜色表（COLOR）。
- 版面：左上面板（标题、收起、复位视角、着色方式 按类别/按状态、楼层勾选、类别勾选、检查发现列表点一下定位），右上信息框（点构件显示），手机宽度 ≤600px 面板缩窄。
- 页面里的 `<meta name="claude:search" content="...">` 一段中文说明，引号一律用中文引号，英文双引号会把属性截断。

## 4. 建页顺序（土建，见 build_web_vNN.sh）

1. 合并检查结果：结构碰撞 + 装饰碰撞 → core/patrol_merge.py（假人巡检）→ core/gate_load_clash.py（传力门）。
2. core/model3d_export.py：solids.json + three.js + 检查结果 → viewer.html。
3. core/model3d_info_inject.py：点构件看计算式、输入、量、状态、模板面积、出处（图号、句柄）、施工常识问题。
4. core/qa_web_addon.py：疑点模式 + 点构件看算式出处，带 `<!--R-QA-WEB-->` 标记。
5. core/load_anim_inject.py：传力动画（竖向荷载按支座链，水平力为示意）。
6. core/walk_inject.py：漫游（WASD / 手机摇杆，Q E 换层，F 穿墙，V 退出）和按楼层看；土建页同时注入门打开、楼梯踏步、防闪烁。楼层表在 decisions/project_geom/<项目>/walk_floors.json。
7. core/rules_check.py civil：施工常识门。不过只留 index_unchecked.html，不出 index.html，不发布。

所有注入都可重复跑，旧注入块先整块删再加，不改各模板本身。

机电页同理：先过 G-GEOM、G-RENDER、G-CONST 三层门（读同一份 geom），再出页。

## 5. 发布前必须过的检查

- 施工常识门 rules_check（不过不出页）。白名单写规则、构件键、理由和疑问单号或图纸原文，几何一改就重新拦。
- 渲染门 G-RENDER（core/gate_render.py）：按网页实际画出来的几何查管端、桥架端面、吊杆是否贴上东西。拓扑通不等于画出来通。
- 质检员：core/qa_inspector.py prep → 看图 → ingest，抽 10 个构件核算式和出处。出图用 core/qa_render.py 按页面里同一份 D 离线投影（本机无 WebGL，截网页是空白），页面 sha 记进清单。
- 统一门末尾 G-QA-RULES（进量必须看得见）和 G-QA（本页有质检记录、抽 10 全过、高问题有去向、页面带 R-QA-WEB 标记）。
- 老板历次截图视角回归 core/boss_views.py：构件丢了一律红，变化的视角人看图确认是改对还是退步。改一项跑一次，不许退步。

## 6. 料单页和对比表页

- 按量对比，不按价。价格不进对账。
- 我们的口径（按实际施工）为主值，控制价口径和国标只作对比列。
- 每行带出处，差异写五选一原因（对上、读图错、规则错、口径不同、答案错）。
- 新版核过无退步，直接切现行版本并重出网页料单和对比表，报版本号。

## 7. 汇报口径

- 门禁全绿不等于做对。不写"全部可以""全清"，只报查了什么、各多少、拦了哪些、放行哪些、没查什么。
- 对外不写准确率百分比。

## 8. 不许进网页、不许进仓库

图纸原件、控制价及其页码内容、客户真实图纸裁图、任何密钥和令牌。

## 9. 对应代码

| 作用 | 文件 |
| --- | --- |
| 模板 | core/model3d_viewer.html |
| 出页 | core/model3d_export.py |
| 点构件看算式出处 | core/model3d_info_inject.py |
| 疑点模式 | core/qa_web_addon.py |
| 传力动画 | core/load_anim_inject.py、core/load_anim_viewer.js |
| 漫游、按层看 | core/walk_inject.py、core/walk_mode.js |
| 门打开、楼梯踏步 | core/view_door_open.js、core/view_stair_steps.html |
| 施工常识门 | core/rules_check.py |
| 渲染门 | core/gate_render.py |
| 离线出图、质检 | core/qa_render.py、core/qa_inspector.py |
| 老板视角回归 | core/boss_views.py |
| 反建 glb 自查 | core/web_glb_export.js |
