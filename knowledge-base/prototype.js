"use strict";

const allNodes = new Map();
function indexCategories(entries, parent = null) {
  for (const [id, name, children] of entries) {
    const hasChildren = Array.isArray(children);
    allNodes.set(id, {id, name, parent, root: parent ? allNodes.get(parent).root : id,
      type: hasChildren ? null : children, custom:false});
    if (hasChildren) indexCategories(children, id);
  }
}
indexCategories(categories);
const files = initialDocuments;
const state = {
  view:({"#permissions":"permissions","#ren":"ren"})[location.hash] || "library", role:"知识库管理员", category:"all",
  space:"全部空间", expanded:new Set(["health","intake"]), permissionTab:"roles", permissionRole:"",
  query:"", type:"", status:"", stage:"", page:1, pageSize:20, stageView:"all", customer:"甲",
  scenario:"standard", followup:null, detail:null, renQuestion:"", renStatus:"", renResults:[]
};

const byId = id => document.getElementById(id);
const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ch]);
const role = () => roles[state.role];
const button = (label, action, value = "", variant = "button") =>
  '<button type="button" class="' + variant + '" data-action="' + action + '" data-value="' + esc(value) + '">' + esc(label) + '</button>';
const option = (value, label = value, current = "") =>
  '<option value="' + esc(value) + '"' + (String(current) === String(value) ? " selected" : "") + '>' + esc(label) + '</option>';
const badge = (label, color = "") => '<span class="pill ' + color + '">' + esc(label) + '</span>';
const stageNames = type => (coreTypes[type] || []).map(index => stages[index]).join("、") || "—";
const today = () => "2026-11-16";
let serial = 0;
let noticeTimer;

function notify(message) {
  const notice = byId("notice");
  notice.textContent = message;
  notice.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { notice.hidden = true; }, 3200);
}

function pathFor(id) {
  const path = [];
  while (allNodes.has(id)) {
    const node = allNodes.get(id);
    path.unshift(node);
    id = node.parent;
  }
  return path;
}
const categoryPath = id => pathFor(id).map(node => node.name).join(" / ");
const isChild = (id, ancestor) => ancestor === "all" || pathFor(id).some(node => node.id === ancestor);
const childrenOf = id => [...allNodes.values()].filter(node => node.parent === id);
const nodeAllowsFiles = node => node.type !== null || node.custom;
const canReadCustomer = (customer, policy = role()) => Boolean(policy.customers?.includes(customer));

function canRead(file) {
  if (file.storedUpload) return true;
  if (role().statistics) return file.space === "公司共享" && file.status === "已发布";
  if (file.space === "个人资料") return file.owner === state.role;
  if (role().publisher || file.department === role().department ||
    role().professionalReview && file.status === "待专业审核" && coreTypes[file.type]) return true;
  return file.space === "公司共享" && ["已发布","已替代","已撤回"].includes(file.status);
}
function canEdit(file) {
  if (file.storedUpload) return false;
  const allowed = canContribute(allNodes.get(file.category));
  if (file.space === "个人资料") return allowed && file.owner === state.role;
  return allowed && (role().publisher || file.department === role().department);
}
function canReview(file) {
  if (file.status === "待部门审核") return role().departmentReview && role().department === file.department;
  if (file.status === "待专业审核") return role().professionalReview && Boolean(coreTypes[file.type]);
  if (file.status === "待发布") return role().publisher;
  return false;
}
function canContribute(node) {
  return Boolean(node && !role().statistics &&
    (role().roots.includes(node.root) || node.custom && node.owner === state.role));
}

function visibleFiles() {
  return files.filter(file => !["已替代","已撤回"].includes(file.status) && canRead(file) &&
    (state.space === "全部空间" || file.space === state.space));
}

function renderNavigation() {
  const entries = [["library","资料管理","▤"],["types","核心类型","▦"],["permissions","权限管理","⚿"],
    ["review","审核发布","✓"],["followup","随访评估","◷"],["stats","群体统计","▥"],["ren","REN 检索","⌕"]];
  byId("navigation").innerHTML = entries.map(([id,label,icon]) =>
    '<button type="button" class="nav-button" data-action="view" data-value="' + id + '"' +
    (state.view === id ? ' aria-current="page"' : "") + '><span class="nav-icon" aria-hidden="true">' +
    icon + '</span>' + label + '</button>').join("");
  byId("directory").hidden = state.view !== "library";
  document.querySelector('[data-action="new-category"]').hidden = Boolean(role().statistics);
}

function renderTree() {
  const visible = visibleFiles();
  function treeButton(id, name, count) {
    return '<button type="button" class="tree-name" data-action="category" data-value="' + esc(id) + '"' +
      (state.category === id ? ' aria-current="true"' : "") + '><span>' + esc(name) +
      '</span><small>' + count + '</small></button>';
  }
  function renderNode(node) {
    const children = childrenOf(node.id);
    const open = state.expanded.has(node.id);
    const toggle = children.length ? '<button type="button" class="expander" data-action="expand" data-value="' +
      esc(node.id) + '" aria-expanded="' + open + '" aria-label="' + (open ? "收起" : "展开") +
      esc(node.name) + '">' + (open ? "⌄" : "›") + '</button>' : "";
    const count = visible.filter(file => isChild(file.category, node.id)).length;
    return '<div class="tree-row' + (children.length ? "" : " tree-leaf") + '">' + toggle +
      treeButton(node.id,node.name,count) + '</div>' +
      (open && children.length ? '<div class="tree-indent">' + children.map(renderNode).join("") + '</div>' : "");
  }
  byId("tree").innerHTML = '<div class="tree-row">' + treeButton("all","全部分类",visible.length) +
    '</div>' + childrenOf(null).map(renderNode).join("");
}

function heading(title, path = "", actions = "") {
  return '<div class="titlebar"><div>' + (path ? '<p class="breadcrumb">' + esc(path) + '</p>' : "") +
    '<h1>' + esc(title) + '</h1></div><div class="actions" style="margin-top:0">' + actions + '</div></div>';
}
function statusBadge(status) {
  const color = status === "已发布" ? "green" : status.startsWith("待") ? "orange" : "";
  return badge(status,color);
}

function renderFiles(rows, review = false) {
  const heads = ["资料名称","核心类型","共享范围","适用环节","版本","状态","操作"];
  const pageCount = Math.max(1, Math.ceil(rows.length / state.pageSize));
  const page = Math.min(state.page,pageCount);
  const current = rows.slice((page-1)*state.pageSize, page*state.pageSize);
  const records = current.map(file => '<tr><td><span class="file-name"><span class="document-icon" aria-hidden="true">▤</span>' +
    '<span>' + esc(file.title) + '<br><small class="subtle">' + esc(file.format + " · " + file.department) + '</small></span></span></td>' +
    '<td>' + esc(file.type) + '</td><td>' + esc(file.space) + '</td><td>' + esc(stageNames(file.type)) + '</td><td>v' +
    file.version + '</td><td>' + statusBadge(file.status) + '</td><td>' +
    button(review && canReview(file) ? "办理" : "详情","detail",file.id,"link") + '</td></tr>').join("");
  return '<div class="table-wrap"><table aria-label="资料列表"><thead><tr>' + heads.map(head => '<th scope="col">' + head + '</th>').join("") +
    '</tr></thead><tbody>' + (records || '<tr><td class="empty" colspan="7">暂无资料</td></tr>') +
    '</tbody></table></div><div class="pager"><label>每页 <select id="page-size">' +
    [10,20,50].map(size=>option(size,size+" 条",state.pageSize)).join("") + '</select></label>' +
    '<button type="button" class="button" data-action="page" data-value="' + (page-1) + '"' + (page <= 1 ? " disabled" : "") + '>上一页</button>' +
    '<span>' + page + ' / ' + pageCount + '</span>' +
    '<button type="button" class="button" data-action="page" data-value="' + (page+1) + '"' + (page >= pageCount ? " disabled" : "") + '>下一页</button></div>';
}

function renderLibrary() {
  const category = allNodes.get(state.category);
  const actions = category?.custom && category.owner === state.role
    ? button("编辑分类","edit-category",category.id) : "";
  const searchText = state.query.trim().toLowerCase();
  const rows = visibleFiles().filter(file => isChild(file.category,state.category) &&
    (!searchText || (file.title + " " + file.source + " " + categoryPath(file.category)).toLowerCase().includes(searchText)) &&
    (!state.type || state.type === file.type) && (!state.status || state.status === file.status) &&
    (state.stage === "" || coreTypes[file.type]?.includes(Number(state.stage))));
  return heading(category?.name || "知识库管理",category ? "知识库管理 / " + categoryPath(category.id) : "企业知识库",actions) +
    '<div class="panel"><div class="tabs" role="tablist" aria-label="资料空间">' +
    spaces.map(space => '<button type="button" role="tab" class="tab" aria-selected="' + (state.space === space) +
      '" data-action="space" data-value="' + space + '">' + space + '</button>').join("") +
    '</div><form id="filters" class="filters"><label>资料名称<input name="query" type="search" placeholder="搜索名称或出处" value="' +
    esc(state.query) + '"></label><label>核心类型<select name="type">' + option("","全部",state.type) +
    [...Object.keys(coreTypes),"普通资料"].map(type=>option(type,type,state.type)).join("") +
    '</select></label><label>适用环节<select name="stage">' + option("","全部",state.stage) +
    stages.map((stage,index)=>option(index,stage,state.stage)).join("") + '</select></label><label>状态<select name="status">' +
    option("","全部",state.status) + ["已发布","草稿","待部门审核","待专业审核","待发布","已退回"].map(status=>option(status,status,state.status)).join("") +
    '</select></label><button class="button primary" type="submit">查询</button>' + button("重置","reset") +
    '</form><div class="toolbar"><div><strong>资料列表</strong><span class="count">共 ' + rows.length + ' 项</span></div>' +
    button("上传资料","upload","","button primary") + '</div>' + renderFiles(rows) + '</div>';
}

function renderTypes() {
  const rows = Object.entries(coreTypes).filter(([, values]) => state.stageView === "all" || values.includes(Number(state.stageView)));
  return heading("核心类型","企业知识库") + '<div class="panel"><div class="tabs" role="tablist" aria-label="健康管理环节">' +
    [["all","全部环节"],...stages.map((label,index)=>[String(index),label])].map(([id,label]) =>
      '<button class="tab" type="button" role="tab" aria-selected="' + (state.stageView === id) +
      '" data-action="type-stage" data-value="' + id + '">' + label + '</button>').join("") +
    '</div><div class="table-wrap"><table aria-label="系统核心类型"><thead><tr><th>核心类型</th><th>适用环节</th><th>配置状态</th><th>操作</th></tr></thead><tbody>' +
    rows.map(([type])=>'<tr><td>'+type+'</td><td>'+stageNames(type)+'</td><td>'+badge("系统锁定","green")+
      '</td><td>'+button("查看资料","type-files",type,"link")+'</td></tr>').join("") + '</tbody></table></div></div>';
}

function renderReview() {
  const rows = files.filter(file => file.status.startsWith("待") && canRead(file));
  return heading("审核发布","企业知识库") + '<div class="panel"><div class="toolbar"><div><strong>待处理资料</strong>' +
    '<span class="count">共 ' + rows.length + ' 项</span></div></div>' + renderFiles(rows,true) + '</div>';
}

function renderFollowup() {
  const result = state.followup;
  const details = !result ? "" : '<div class="section-body"><h2>随访摘要</h2><div class="preview" data-result="' +
    esc(result.kind) + '">' + esc(result.message) + '</div>' +
    (result.sources.length ? '<h3>引用依据</h3><div class="table-wrap"><table aria-label="引用依据"><thead><tr><th>名称</th><th>出处</th><th>版本</th><th>适用环节</th></tr></thead><tbody>' +
      result.sources.map(file=>'<tr><td>'+esc(file.title)+'</td><td>'+esc(file.department)+'</td><td>v'+file.version+'</td><td>随访评估</td></tr>').join("") +
      '</tbody></table></div>' : "") + (result.kind === "ready" && role().professionalReview ?
      '<div class="actions">'+button("确认摘要","confirm-followup","","button primary")+'</div>' : "") + '</div>';
  return heading("随访评估","企业知识库") + '<div class="panel"><form class="filters" id="follow-form">' +
    '<label>客户<select name="customer">' + option("甲","客户甲",state.customer) + option("乙","客户乙",state.customer) +
    '</select></label><label>规则范围<select name="scenario">' + option("standard","睡眠管理首月",state.scenario) +
    option("combined","睡眠管理首月与运营排班",state.scenario) + '</select></label>' +
    '<button class="button primary" type="submit">生成随访摘要</button></form>' + details + '</div>';
}

function runFollowup(form) {
  const data = new FormData(form);
  state.customer = data.get("customer");
  state.scenario = data.get("scenario");
  if (!canReadCustomer(state.customer)) {
    state.followup = {kind:"denied", message:"当前角色无权读取此客户档案。", sources:[]};
    return;
  }
  const versions = files.filter(file => file.status === "已发布" && file.space !== "个人资料" &&
    canRead(file) && coreTypes[file.type]?.includes(4) && file.frequency &&
    (file.scope === "睡眠管理首月" || state.scenario === "combined" && file.category === "schedule"));
  const newest = versions.find(file => file.scope === "睡眠管理首月");
  if (!newest) {
    state.followup = {kind:"empty",message:"暂无可用的睡眠随访规范。",sources:[]};
  } else if (new Set(versions.map(file=>file.frequency)).size > 1) {
    state.followup = {kind:"conflict",message:"规则待确认\n" + versions.map(file=>file.title + " v" + file.version + "，每 " + file.frequency + " 天随访一次。").join("\n") +
      "\n已暂缓生成随访安排，待负责人确认。",sources:versions};
  } else {
    state.followup = {kind:"ready",message:"客户甲 · 睡眠管理首月\n本期已记录 5 天作息。客户希望保持固定就寝时间。\n拟按每 " +
      newest.frequency + " 天随访一次，待健康管理师确认。",sources:versions};
  }
}

function renderRen() {
  const rows = state.renResults.map(item =>
    '<article class="section-body"><h3>' + esc(item.title) + '</h3><p class="subtle">' +
    esc(item.source_path || item.document_id) + ' · 片段 ' + esc(item.chunk_id) +
    '</p><div class="preview">' + esc(item.content) + '</div></article>').join("");
  const form = location.protocol === "file:" ?
    '<p><a href="http://127.0.0.1:5301/#ren">打开本机 REN 检索</a></p>' :
    '<form id="ren-form" class="filters"><label>检索问题<input name="question" type="search" required maxlength="1000" ' +
    'placeholder="例如：中医如何辨识气虚质？" value="' + esc(state.renQuestion) + '"></label>' +
    '<button class="button primary" type="submit"' + (state.renLoading ? ' disabled' : '') + '>检索 REN</button></form>';
  return heading("REN 检索", "企业知识库") +
    '<div class="panel"><div class="section-body"><p>检索范围为 REN 健康管理参考资料。此入口用于本机联调，原型角色仅用于演示。</p>' +
    form + '<p role="status">' + esc(state.renStatus) + '</p></div>' + rows + '</div>';
}

async function searchRen(form) {
  if (state.renLoading) return;
  const question = new FormData(form).get("question").trim();
  if (!question) return;
  state.renQuestion = question;
  state.renResults = [];
  state.renStatus = "正在检索 REN…";
  state.renLoading = true;
  render();
  try {
    const response = await fetch("/api/search", {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({question})
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "检索失败，请重试。");
    state.renResults = data.results;
    state.renStatus = data.results.length ? "找到 " + data.results.length + " 个原文片段。" : "未找到匹配片段。请换一个更具体的问题。";
  } catch (error) {
    state.renStatus = error.message || "无法连接本机检索服务。";
  } finally {
    state.renLoading = false;
    if (state.view === "ren") render();
  }
}

function renderStats() {
  const summary = role().statistics ? '<div class="table-wrap"><table aria-label="汇总结果"><thead><tr><th>管理主题</th><th>人数</th><th>已完成随访</th></tr></thead><tbody>' +
    '<tr><td>睡眠管理</td><td>32</td><td>27</td></tr><tr><td>体重管理</td><td>24</td><td>19</td></tr></tbody></table></div>' :
    '<div class="section-body empty">当前角色无权查看群体统计。</div>';
  return heading("群体统计","企业知识库") + '<div class="panel">' + summary + '</div>';
}

function permissionTable(label, headers, rows) {
  return '<div class="table-wrap"><table class="permission-table" aria-label="' + esc(label) + '"><thead><tr>' +
    headers.map(header=>'<th scope="col">'+esc(header)+'</th>').join("") + '</tr></thead><tbody>' +
    rows.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join("")+'</tr>').join("") + '</tbody></table></div>';
}

function renderRolePermissions() {
  const entries = Object.entries(roles).filter(([name])=>!state.permissionRole || state.permissionRole === name);
  const rows = entries.map(([name, policy]) => [
    '<strong>'+esc(name)+'</strong><br><small class="subtle">'+esc(policy.department)+'</small>',
    esc(policy.statistics ? "无" : policy.roots.map(root=>allNodes.get(root).name).join("、") || "仅本人自建类目"),
    esc(policy.statistics ? "公司已发布资料" : policy.publisher ? "本人、各部门、公司共享" :
      policy.professionalReview ? "本人、本部门、公司生效资料、待专业审核的核心资料" : "本人、本部门、公司生效资料"),
    esc(policy.statistics ? "无" : policy.publisher ? "授权类目的草稿和退回件" : "本人及本部门授权类目的草稿和退回件"),
    esc(policy.statistics ? "无" : policy.publisher ? "授权类目的草稿和退回件" : "本人及本部门授权类目的草稿和退回件"),
    esc(policy.departmentReview ? "本部门资料" : policy.professionalReview ? "待专业审核的核心资料" : "无"),
    esc(policy.publisher ? "可发布、撤回" : "无"),
    button("权限详情","role-crud",name,"link") + button("切换角色","use-role",name,"link") +
      (role().publisher ? button("配置类目","edit-grant",name,"link") : "")
  ]);
  return '<div class="filters"><label>角色<select id="permission-role">' +
    option("","全部角色",state.permissionRole) +
    Object.keys(roles).map(name=>option(name,name,state.permissionRole)).join("") + '</select></label></div>' +
    permissionTable("角色权限",["角色","新增","查询","修改","删除","审核","发布","操作"],rows);
}

function renderSpacePermissions(policy = role()) {
  const author = !policy.statistics;
  const shared = policy.roots.length > 0 && author;
  const dept = esc(policy.department);
  const companyAccess = policy.statistics ? "仅已发布的公司资料" : policy.publisher ?
    "全部公司资料" : "本部门公司资料，及其他部门已发布的公司资料与历史版本";
  const draftOnly = "仅可删除草稿或退回件";
  const editDrafts = "可编辑草稿或退回件，已发布或撤回的资料须创建新版本";
  return permissionTable("空间权限",["资料空间","新增","查询与下载","修改","删除","审核与发布"],[
    ["个人资料",author ? "授权类目或本人自建类目" : "无",author ? "仅本人创建的资料" : "无",author ? "仅本人草稿" : "无",
      author ? "仅本人草稿" : "无","无"],
    ["部门共享",shared ? "在授权类目上传至本部门" : author ? "可在本人自建类目上传至本部门" : "无",
      policy.statistics ? "无" : policy.publisher ? "各部门资料" : dept + "资料" +
      (policy.professionalReview ? "，以及待专业审核的跨部门核心资料" : ""),
      author ? (policy.publisher ? "授权类目内。" : "本部门授权类目内。")+editDrafts : "无",
      author ? (policy.publisher ? "授权类目内。" : "本部门授权类目内。")+draftOnly : "无",
      policy.publisher ? "可发布、撤回" : policy.departmentReview ? "本部门审核" :
        policy.professionalReview ? "核心资料专业审核" : "无"],
    ["公司共享",policy.publisher ? "可在授权类目上传" : "无", companyAccess,
      shared ? (policy.publisher ? editDrafts : "本部门授权类目内。"+editDrafts) : "无",
      shared ? (policy.publisher ? draftOnly : "本部门授权类目内。"+draftOnly) : "无",
      policy.publisher ? "可发布、撤回" : policy.departmentReview ? "审核本部门提交内容" :
        policy.professionalReview ? "核心资料专业审核" : "无"]
  ]);
}

function renderArchivePermissions() {
  const status = allowed=>badge(allowed ? "已授权" : "未授权",allowed ? "green" : "");
  return permissionTable("档案权限",["数据范围","当前角色权限","取用范围","操作"],[
    ["客户甲档案",status(canReadCustomer("甲")),"本人授权范围内的随访资料",button("查看随访权限","check-customer","甲","link")],
    ["客户乙档案",status(canReadCustomer("乙")),"本次服务未获得客户乙授权",button("查看随访权限","check-customer","乙","link")],
    ["群体统计",status(role().statistics),"按批准用途查看去标识化汇总",button("查看群体统计","view","stats","link")]
  ]) + '<div class="toolbar"><h2>客户档案与统计操作</h2></div>' +
    permissionTable("客户档案操作权限",["身份","新增","查询","修改","删除"],[
      ["客户本人","提交本人资料","查看本人档案","更正本人可维护的资料","由档案管理流程处理"],
      ["获授权的服务人员","按职责记录本次服务资料","读取服务授权范围内的字段","按业务流程更正并保留记录","由档案管理流程处理"],
      ["外部合资格人员","由外部机构业务流程管理","按本次服务另行授权","由外部机构业务流程管理","由外部机构业务流程管理"],
      ["知识库管理员","按独立档案权限判断","须有对应客户授权","按独立档案权限判断","由档案管理流程处理"],
      ["统计人员","提交已获批准的统计任务","查看去标识化汇总","调整获批任务条件","无客户档案删除权限"]
    ]);
}

function renderPermissions() {
  const tabs = [["roles","角色与类目"],["spaces","空间权限"],["archives","病案与统计"]];
  const panels = {roles:renderRolePermissions,spaces:renderSpacePermissions,archives:renderArchivePermissions};
  return heading("权限管理","企业知识库") + '<div class="panel"><div class="tabs" role="tablist" aria-label="权限类型">' +
    tabs.map(([id,label])=>'<button class="tab" type="button" role="tab" aria-selected="' +
      (state.permissionTab === id) + '" data-action="permission-tab" data-value="' + id + '">' + label + '</button>').join("") +
    '</div>' + panels[state.permissionTab]() + '</div>';
}

function render() {
  renderNavigation();
  if (state.view === "library") renderTree();
  const views = {library:renderLibrary, types:renderTypes, permissions:renderPermissions,
    review:renderReview, followup:renderFollowup, stats:renderStats, ren:renderRen};
  byId("workspace").innerHTML = views[state.view]();
}

function dialog(title, body) {
  const drawer = byId("detail");
  drawer.innerHTML = '<div class="dialog-head"><h2 id="dialog-title">' + esc(title) + '</h2>' +
    '<button type="button" class="icon-button" data-action="close" aria-label="关闭">×</button></div>' +
    '<div class="detail-content">' + body + '</div>';
  if (!drawer.open) drawer.showModal();
}

function editRoleCategories(name) {
  if (!role().publisher || !Object.hasOwn(roles,name)) return;
  const policy = roles[name];
  dialog("配置上传类目",'<form id="permissions-form" data-role="'+esc(name)+'" class="form-grid"><dl><dt>角色</dt><dd>'+
    esc(name)+'</dd><dt>所属部门</dt><dd>'+esc(policy.department)+'</dd></dl><fieldset class="permission-options"><legend>可上传类目</legend>'+
    categories.map(([id,label])=>'<label><input type="checkbox" name="root" value="'+id+'"'+
      (policy.roots.includes(id) ? " checked" : "")+'>'+esc(label)+'</label>').join("")+
    '</fieldset><div class="actions">'+button("取消","close")+
    '<button class="button primary" type="submit">保存权限</button></div></form>');
}

function showRolePermissions(name) {
  if (!Object.hasOwn(roles,name)) return;
  const policy = roles[name];
  const scope = policy.customers?.map(customer=>"客户"+customer).join("、") || "未授权";
  const labels = [["所属部门",policy.department],["可上传的系统类目",policy.roots.map(root=>allNodes.get(root).name).join("、") || "无"],
    ["客户档案",scope],["群体统计",policy.statistics ? "可查阅已批准的汇总" : "未授权"]];
  dialog(name+' · 权限详情','<dl>'+labels.map(([label,value])=>'<dt>'+label+'</dt><dd>'+esc(value)+'</dd>').join("")+
    '</dl><h3>文件增删改查</h3>'+renderSpacePermissions(policy)+
    '<h3>分类目录</h3>'+permissionTable("分类目录操作",["目录类型","新增","查询","修改","删除"],[
      ["系统锁定类目","由系统统一维护","可查看目录和获授权的资料","由系统统一维护","由系统统一维护"],
      ["自定义类目",policy.statistics ? "无" : "可新建","可查看","仅创建人可改名称","仅创建人可删除空目录"]
    ]));
  byId("detail").classList.add("wide-drawer");
}
function showDetails(file) {
  if (!file || !canRead(file)) return;
  state.detail = file.id;
  const pairs = [["资料名称",file.title],["分类目录",categoryPath(file.category)],["核心类型",file.type],
    ["适用环节",stageNames(file.type)],["共享范围",file.space],["维护部门",file.department],["出处",file.source],
    ["文件格式",file.format],["版本","v"+file.version],["状态",file.status]];
  const previous = files.filter(item => item.category === file.category && item.title === file.title && item.type === file.type &&
    canRead(item)).sort((a,b)=>b.version-a.version);
  const logs = file.history.map(entry=>'<li>'+esc(entry)+'</li>').join("");
  const editable = canEdit(file);
  const actions = [];
  if (file.attachmentName) actions.push(button("下载附件","download-attachment",file.id));
  if (file.body) actions.push(button("下载正文","download",file.id));
  if (editable && ["草稿","已退回"].includes(file.status)) {
    actions.push(button("编辑资料","edit-file",file.id));
    if (file.space !== "个人资料") actions.push(button("送审","submit-review",file.id,"button primary"));
    actions.push(button("删除","confirm-delete",file.id));
  }
  if (editable && ["已发布","已撤回"].includes(file.status) && !previous.some(item=>item.version > file.version && !["已替代","已撤回"].includes(item.status))) {
    actions.push(button("创建新版本","revise",file.id));
  }
  if (canReview(file)) {
    actions.push(button(file.status === "待发布" ? "发布" : "审核通过","approve",file.id,"button primary"));
    actions.push(button("退回","reject",file.id));
  }
  if (role().publisher && file.status === "已发布") actions.push(button("撤回","withdraw",file.id));
  dialog(file.title,'<dl>'+pairs.map(([label,value])=>'<dt>'+label+'</dt><dd>'+esc(value)+'</dd>').join("")+'</dl>' +
    (file.attachmentName ? '<h3>附件</h3><p>'+esc(file.attachmentName)+'</p>' : "") +
    (file.body ? '<h3>正文</h3><div class="preview">'+esc(file.body)+'</div>' : "") +
    '<h3>版本记录</h3><div class="table-wrap"><table aria-label="版本记录"><thead><tr><th>版本</th><th>状态</th><th>日期</th><th>操作</th></tr></thead><tbody>' +
    previous.map(item=>'<tr><td>v'+item.version+'</td><td>'+statusBadge(item.status)+'</td><td>'+item.date+'</td><td>'+
      (item.id === file.id ? "当前查看" : button("查看","detail",item.id,"link"))+'</td></tr>').join("") +
    '</tbody></table></div>' + (logs ? '<h3>审批记录</h3><ul>'+logs+'</ul>' : "") + '<div class="actions">'+actions.join("")+'</div>');
}

function categoryForm(node) {
  const editing = Boolean(node);
  const parent = editing ? node.parent : state.category;
  const available = [...allNodes.values()].filter(item=>pathFor(item.id).length < 3 && item.id !== node?.id);
  dialog(editing ? "编辑分类" : "新建分类",'<form id="category-form" class="form-grid" data-id="' + esc(node?.id) +
    '"><label class="form-row"><span>分类名称</span><input required maxlength="22" name="name" value="' + esc(node?.name) +
    '"></label><label class="form-row"><span>上级分类</span><select name="parent"' + (editing ? " disabled" : "") + '>' +
    option("","一级分类",parent) + available.map(item=>option(item.id,categoryPath(item.id),parent)).join("") +
    '</select></label><p class="form-error" role="alert"></p><div class="actions">' + button("取消","close") +
    '<button class="button primary" type="submit">保存分类</button>' +
    (editing && !childrenOf(node.id).length && !files.some(file=>file.category===node.id) ? button("删除分类","delete-category",node.id) : "") +
    '</div></form>');
}

function saveCategory(form) {
  const data = new FormData(form);
  const existing = allNodes.get(form.dataset.id);
  const parent = existing ? existing.parent : (data.get("parent") || null);
  const name = data.get("name").trim();
  if (!name || childrenOf(parent).some(node=>node.name===name && node.id!==existing?.id)) {
    form.querySelector(".form-error").textContent = "请输入同级目录中未使用的分类名称。";
    return;
  }
  const id = existing?.id || "custom-" + ++serial;
  const node = {id, name, parent, root:parent ? allNodes.get(parent).root : id, type:"普通资料",custom:true,owner:state.role};
  allNodes.set(id,node);
  for (const ancestor of pathFor(id)) state.expanded.add(ancestor.id);
  state.category = id;
  state.page = 1;
  byId("detail").close();
  render();
  notify("分类已保存");
}

function uploadForm(file, revise = false) {
  const allowed = [...allNodes.values()].filter(node=>nodeAllowsFiles(node) &&
    (file ? canContribute(node) : !node.custom));
  if (!allowed.length) {
    dialog("上传资料",'<p>当前角色无可上传的分类。</p>');
    return;
  }
  const selected = file?.category || (allowed.some(node=>node.id===state.category) ? state.category : allowed[0].id);
  const selectedNode = allNodes.get(selected);
  const canKeepSpace = file?.space || (state.space === "个人资料" ? state.space : "部门共享");
  dialog(revise ? "创建新版本" : file ? "编辑资料" : "上传资料",
    '<form id="file-form" class="form-grid" data-id="'+esc(file?.id)+'" data-revise="'+revise+'">' +
    '<label class="form-row"><span>分类目录</span><select name="category"' + (file ? " disabled" : "") + '>' +
    allowed.map(node=>option(node.id,categoryPath(node.id),selected)).join("") + '</select></label>' +
    '<label class="form-row"><span>资料名称</span><input required name="title" maxlength="64" value="'+esc(file?.title)+'"'+(revise?" readonly":"")+'></label>' +
    (file ? '<label class="form-row"><span>共享范围</span><select name="space"'+(revise?" disabled":"")+'>' +
    spaces.slice(1).filter(space=>space!=="公司共享" || role().publisher || file?.space === space)
      .map(space=>option(space,space,canKeepSpace)).join("")+'</select></label>' : "") +
    '<div class="form-row"><span>核心类型</span><div><p id="form-type">'+esc(selectedNode.type)+'</p><small class="subtle" id="form-stage">'+esc(stageNames(selectedNode.type))+'</small></div></div>' +
    '<label class="form-row"><span>出处</span><input required maxlength="80" name="source" value="'+esc(file?.source)+'"></label>' +
    '<label class="form-row"><span>文件格式</span><select name="format">' +
    ["文档","PDF","图文","视频","音频"].map(format=>option(format,format,file?.format)).join("")+'</select></label>' +
    '<label class="form-row"><span>正文</span><textarea '+(file ? "required " : "")+'maxlength="2000" name="body">'+esc(file?.body)+'</textarea></label>' +
    (!file ? '<label class="form-row"><span>附件</span><input type="file" name="attachment"></label>' : "") +
    (file?.frequency ? '<label class="form-row"><span>随访间隔（天）</span><input type="number" name="frequency" required min="1" max="365" value="'+file.frequency+'"></label>' : "") +
    '<p class="form-error" role="alert"></p><div class="actions">'+button("取消","close")+'<button type="submit" class="button primary">保存草稿</button></div></form>');
}

function readAttachment(file) {
  return new Promise((resolve,reject)=>{
    const reader = new FileReader();
    reader.onload = () => resolve({name:file.name,base64:reader.result.split(",",2)[1]});
    reader.onerror = () => reject(new Error("附件无法读取。"));
    reader.readAsDataURL(file);
  });
}

async function saveUpload(form) {
  const submit = form.querySelector('button[type="submit"]');
  if (submit.disabled) return;
  const error = form.querySelector(".form-error");
  error.textContent = "";
  const data = new FormData(form);
  const attachment = data.get("attachment");
  const body = data.get("body").trim();
  if (!body && !attachment.name) {
    error.textContent = "请填写正文或选择附件。";
    return;
  }
  if (attachment.size > 12 * 1024 * 1024) {
    error.textContent = "附件不能超过 12 MB。";
    return;
  }
  const payload = {
    category:data.get("category"), title:data.get("title"), source:data.get("source"),
    format:data.get("format"), body,
  };
  submit.disabled = true;
  try {
    if (attachment.name) payload.attachment = await readAttachment(attachment);
    const response = await fetch("/api/uploads", {
      method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload),
    });
    const result = await response.json();
    if (!response.ok) {
      error.textContent = result.error || "资料保存失败，请重试。";
      return;
    }
    files.unshift(result);
    showSavedFile(result.category);
  } catch {
    error.textContent = "资料保存失败，请重试。";
  } finally {
    submit.disabled = false;
  }
}

function saveFile(form) {
  if (!form.dataset.id) return saveUpload(form);
  const data = new FormData(form);
  const existing = files.find(file=>file.id===form.dataset.id);
  const revise = form.dataset.revise === "true";
  const node = allNodes.get(existing?.category || data.get("category"));
  if (!canContribute(node) || existing && !canEdit(existing)) return;
  const title = data.get("title").trim();
  const source = data.get("source").trim();
  const body = data.get("body").trim();
  if (!title || !source || !body) {
    form.querySelector(".form-error").textContent = "请填写资料名称、出处和正文。";
    return;
  }
  const space = data.get("space") || existing?.space || "部门共享";
  const values = {
    title,source,body,space,category:node.id,type:node.type, format:data.get("format"),
    department:existing?.department || role().department,owner:existing?.owner || state.role,
    status:"草稿",date:today(), ...(data.has("frequency") ? {frequency:Number(data.get("frequency"))} : {})
  };
  if (existing && !revise) Object.assign(existing,values);
  else {
    const version = existing ? 1 + Math.max(...files.filter(file=>file.category===node.id && file.title===title).map(file=>file.version)) : 1;
    files.unshift({...existing,...values,id:"upload-"+ ++serial,version,history:[]});
  }
  showSavedFile(node.id);
}

function showSavedFile(category) {
  state.category = category;
  for (const ancestor of pathFor(category)) state.expanded.add(ancestor.id);
  state.space = "全部空间";
  state.query = state.type = state.status = state.stage = "";
  state.view = "library";
  state.page = 1;
  byId("detail").close();
  render();
  notify("草稿已保存");
}

function transition(file, action) {
  let status, message;
  if (action === "submit-review" && canEdit(file) && file.space !== "个人资料" && ["草稿","已退回"].includes(file.status)) {
    status = "待部门审核";
    message = "已送部门审核";
  } else if (action === "approve" && canReview(file)) {
    if (file.status === "待部门审核") status = coreTypes[file.type] ? "待专业审核" : "待发布";
    if (file.status === "待专业审核") status = "待发布";
    if (file.status === "待发布") {
      status = "已发布";
      for (const previous of files.filter(item=>item.id!==file.id && item.title===file.title && item.category===file.category && item.status==="已发布")) {
        previous.status = "已替代";
      }
    }
    message = status === "已发布" ? "资料已发布" : "审核已通过";
  } else if (action === "reject" && canReview(file)) {
    status = "已退回";
    message = "资料已退回";
  } else if (action === "withdraw" && role().publisher && file.status === "已发布") {
    status = "已撤回";
    message = "已撤回此版本";
  }
  if (!status) return;
  file.status = status;
  file.history.push(today()+" · "+state.role+" · "+message);
  state.followup = null;
  render();
  showDetails(file);
  notify(message);
}

function resetFilters() {
  state.query = state.type = state.status = state.stage = "";
  state.page = 1;
}

function handleAction(action, value) {
  const file = files.find(item=>item.id===value);
  const category = allNodes.get(value);
  switch (action) {
    case "view":
      state.view = value;
      state.page = 1;
      break;
    case "category":
      state.category = value;
      state.page = 1;
      if (category) state.expanded.add(value);
      break;
    case "expand": 
      if (state.expanded.has(value)) state.expanded.delete(value);
      else state.expanded.add(value);
      break;
    case "space":
      state.space = value;
      state.page = 1;
      break;
    case "reset":
      resetFilters();
      break;
    case "page":
      state.page = Number(value);
      break;
    case "type-stage":
      state.stageView = value;
      break;
    case "type-files":
      resetFilters();
      state.view = "library";
      state.category = "all";
      state.space = "全部空间";
      state.type = value;
      break;
    case "permission-tab":
      state.permissionTab = value;
      break;
    case "use-role":
      if (Object.hasOwn(roles,value)) {
        byId("role").value = value;
        state.role = value;
        state.permissionTab = "spaces";
        state.page = 1;
        state.followup = null;
      }
      break;
    case "edit-grant":
      editRoleCategories(value);
      return;
    case "role-crud":
      showRolePermissions(value);
      return;
    case "check-customer":
      state.view = "followup";
      state.customer = value;
      state.followup = null;
      break;
    case "new-category":
      if (!role().statistics) categoryForm();
      return;
    case "edit-category":
      if (category?.custom && category.owner === state.role) categoryForm(category);
      return;
    case "delete-category":
      if (category?.custom && category.owner === state.role && !childrenOf(value).length && !files.some(item=>item.category===value)) {
        allNodes.delete(value);
        state.category = "all";
        byId("detail").close();
        notify("分类已删除");
      }
      break;
    case "upload":
      uploadForm();
      return;
    case "detail":
      showDetails(file);
      return;
    case "edit-file":
      if (file && canEdit(file)) uploadForm(file);
      return;
    case "revise":
      if (file && canEdit(file)) uploadForm(file,true);
      return;
    case "close":
      byId("detail").close();
      return;
    case "download-attachment": {
      if (!file?.storedUpload || !file.attachmentName) return;
      const link = document.createElement("a");
      link.href = "/api/uploads/" + encodeURIComponent(file.category) + "/" + file.id + "/attachment";
      link.click();
      return;
    }
    case "download":
      if (!file || !canRead(file)) return;
      const url = URL.createObjectURL(new Blob([file.body],{type:"text/plain;charset=utf-8"}));
      const link = document.createElement("a");
      link.href = url;
      link.download = file.title + "-v" + file.version + ".txt";
      link.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
      return;
    case "confirm-delete":
      if (file && canEdit(file)) dialog("删除资料",'<p>确定删除「'+esc(file.title)+'」的草稿？</p><div class="actions">'+button("取消","detail",file.id)+button("删除","delete-file",file.id,"button primary")+'</div>');
      return;
    case "delete-file":
      if (file && canEdit(file) && ["草稿","已退回"].includes(file.status)) {
        files.splice(files.indexOf(file),1);
        byId("detail").close();
        notify("草稿已删除");
      }
      break;
    case "submit-review":
    case "approve":
    case "reject":
    case "withdraw":
      if (file) transition(file,action);
      return;
    case "confirm-followup":
      if (role().professionalReview && state.followup?.kind === "ready") {
        state.followup.kind = "confirmed";
        state.followup.message = state.followup.message.replace("拟按","按").replace("，待健康管理师确认。","。健康管理师已确认。");
      }
      break;
    default:
      return;
  }
  render();
}

document.addEventListener("click",event=>{
  const target = event.target.closest("button[data-action]");
  if (target) handleAction(target.dataset.action,target.dataset.value);
});
document.addEventListener("submit",event=>{
  event.preventDefault();
  const form = event.target;
  if (form.id === "ren-form") searchRen(form);
  if (form.id === "category-form") saveCategory(form);
  if (form.id === "file-form") saveFile(form);
  if (form.id === "permissions-form" && role().publisher && Object.hasOwn(roles,form.dataset.role)) {
    const selected = new FormData(form).getAll("root");
    roles[form.dataset.role].roots = categories.map(([id])=>id).filter(id=>selected.includes(id));
    byId("detail").close();
    render();
    notify("权限已保存");
  }
  if (form.id === "follow-form") {
    runFollowup(form);
    render();
  }
  if (form.id === "filters") {
    for (const [key,value] of new FormData(form)) state[key] = value;
    state.page = 1;
    render();
  }
});
document.addEventListener("change",event=>{
  const target = event.target;
  if (target.id === "role") {
    state.role = target.value;
    state.page = 1;
    state.followup = null;
    render();
  }
  if (target.id === "page-size") {
    state.pageSize = Number(target.value);
    state.page = 1;
    render();
  }
  if (target.id === "permission-role") {
    state.permissionRole = target.value;
    render();
  }
  if (target.form?.id === "file-form" && target.name === "category") {
    const type = allNodes.get(target.value).type;
    byId("form-type").textContent = type;
    byId("form-stage").textContent = stageNames(type);
  }
});

byId("detail").addEventListener("close",()=>byId("detail").classList.remove("wide-drawer"));
byId("role").innerHTML = Object.keys(roles).map(name=>option(name,name,state.role)).join("");
const linkedPermissionRole = new URLSearchParams(location.search).get("permissionRole");
if (state.view === "permissions" && Object.hasOwn(roles,linkedPermissionRole)) {
  state.permissionRole = linkedPermissionRole;
}
render();
if (state.permissionRole) showRolePermissions(state.permissionRole);

async function loadSavedUploads() {
  try {
    const response = await fetch("/api/uploads");
    if (!response.ok) throw new Error();
    const {records} = await response.json();
    const existingIds = new Set(files.map(file=>file.id));
    files.unshift(...records.filter(file=>!existingIds.has(file.id)));
    render();
  } catch {
    notify("资料读取失败，请刷新重试。");
  }
}

loadSavedUploads();
