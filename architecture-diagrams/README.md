# 患者五模块与PC菜单对应图

[打开对应图](patient-pc-linked-mindmaps.html)。菜单更新日期：2026-11-10。

客户运营按当前PC原型分为运营记录、内容管理、运营规则配置三组。内容管理包含看一看、读一读、玩一玩、答一答、测一测；运营规则配置增加内容类型配置、所属栏目配置。

本轮对照 `demo/app/pc-navigation.mjs` 同步名称、层级及顺序。新增7个菜单节点和5条栏目对应，保留原123条关系。游戏附注归入玩一玩。患者节点和其他PC节点保持原状。

当前共258个节点、101个PC菜单节点、72项PC页内附注、128条对应关系。图源为 `map-data.json`、`patient.tree.json`、`pc.tree.json`；入口由 `build_linked.py` 生成。

页面与字段状态保留2026-11-07的16份文档、158项核对结果。本轮未重做字段审核。已齐仅表示当时的页面与字段显示，不表示真实业务逻辑完成。新增节点的“菜单已核对”只表示菜单名称、层级和顺序已核对。

[本轮静态核对](evidence/customer-operations-sync-20261110/static-check.json)、[浏览器核对](evidence/customer-operations-sync-20261110/linked-browser-check.json)、[点击关联核对](evidence/customer-operations-sync-20261110/linked-interactions.json)、[PC原生树检查](evidence/customer-operations-sync-20261110/native-full-access/pc.tree.finalize-summary.json)均通过。截图保存于同一证据目录。旧截图及旧检查文件仅供追溯。

[原页面字段复核总览](../../历史归档资料/产品实现/双端文档原型对应核查_20261107/页面与核心字段复核总览_20261107.md)。本轮未修改产品原型、健康字段或业务数据库。
