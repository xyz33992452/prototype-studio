(() => {
const searchParams = new URLSearchParams(window.location.search);
const role = searchParams.get("role") || "viewer";

const requirementDocument = {
  documentId: "prototype-requirements",
  title: "CRM 原型需求说明",
  version: "0.1.0",
  updatedAt: "2026-04-26T18:40:00Z",
  updatedBy: "prototype-author",
  permissions: {
    authorIds: ["author"],
    editorIds: ["editor"],
    viewerMode: "view-download"
  },
  sections: [
    {
      sectionId: "req-customer-list",
      pageId: "page-customer-list",
      pageTitle: "客户列表",
      pageMode: "list-page",
      pageModeLabel: "列表页",
      route: "./customer-list.html",
      fileName: "customer-list.html",
      summary: "用于浏览、筛选和管理客户记录。",
      pageGoal: "帮助销售运营快速找到客户、判断当前状态，并进入详情页或继续后续动作。",
      targetUsers: ["sales-ops", "customer-success-manager"],
      mainModules: ["顶部指标概览", "筛选与搜索区", "主操作区", "客户列表表格"],
      keyInteractions: ["按名称搜索", "按状态和负责人筛选", "从列表进入详情页", "删除前二次确认"],
      businessRules: ["流失风险客户需优先显示提醒", "删除客户前必须二次确认"],
      dataRules: ["列表使用 mock 数据但字段结构需接近真实 CRM", "最近跟进信息需保持可见"],
      edgeCases: ["筛选后无结果", "没有删除权限的用户仅显示查看操作"],
      unresolvedQuestions: ["是否支持批量删除", "是否需要保存筛选器"],
      notes: ["即使是粗略原型，也应展示足够行数来说明列表密度和操作位置"]
    },
    {
      sectionId: "req-customer-detail",
      pageId: "page-customer-detail",
      pageTitle: "客户详情",
      pageMode: "detail-page",
      pageModeLabel: "详情页",
      route: "./customer-detail.html",
      fileName: "customer-detail.html",
      summary: "用于查看单个客户的业务概况、关键联系人和跟进进度。",
      pageGoal: "帮助客户经理快速理解客户现状，并定位下一步需要推进的事项。",
      targetUsers: ["account-manager", "sales-director"],
      mainModules: ["头部状态区", "客户概览卡片", "业务信息区", "关键联系人区", "跟进时间线"],
      keyInteractions: ["编辑客户信息", "发起商机", "新增跟进记录", "打开需求章节"],
      businessRules: ["重点客户需在头部显示强提示标记", "时间线记录按时间倒序展示"],
      dataRules: ["金额字段统一为人民币格式", "时间线优先展示最近关键动作"],
      edgeCases: ["联系人区域为空", "查看者角色不显示编辑操作"],
      unresolvedQuestions: ["是否将商机信息并入详情页", "是否需要审批历史模块"],
      notes: ["高保真版本应接近真实企业软件详情页，同时保留充足的可编辑空间"]
    }
  ]
};

function getUserRole() {
  return role;
}

function canEditRequirements() {
  return role === "author" || role === "editor";
}

function canDownloadRequirements() {
  return role === "author" || role === "editor" || role === "viewer";
}

function getSectionByPageId(pageId) {
  return requirementDocument.sections.find((section) => section.pageId === pageId);
}

window.prototypeStudioRequirements = {
  requirementDocument,
  getUserRole,
  canEditRequirements,
  canDownloadRequirements,
  getSectionByPageId
};
})();
