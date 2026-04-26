const requirementsApi = window.prototypeStudioRequirements;
const requirementsUi = window.prototypeStudioRequirementsUi;

requirementsUi.attachRequirementsOverlay({
  pageId: "page-customer-detail",
  requirementDocument: requirementsApi.requirementDocument,
  initialSectionId: requirementsApi.getSectionByPageId("page-customer-detail")?.sectionId
});
