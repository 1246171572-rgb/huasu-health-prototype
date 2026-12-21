// Source names remain compatible. Each meaning has one API key.
export const FIELD_ALIASES={
  "order.date": "order.createdAt",
  "aftersale.aftersaleId": "aftersale.id",
  "aftersale.date": "aftersale.createdAt",
  "aftersale.result": "aftersale.handlingResult",
  "contactRequest.text": "contactRequest.content",
  "contactRequest.date": "contactRequest.createdAt",
  "reportCandidate.result": "reportCandidate.reviewResult",
  "appointment.reference": "appointment.id",
  "appointment.name": "appointment.service",
  "appointment.productName": "appointment.service",
  "appointment.count": "appointment.quantity",
  "executionItem.id": "executionItem.recordId",
  "lotteryResult.date": "lotteryResult.createdAt",
  "redemptionCatalogue.productName": "redemptionConfiguration.product",
  "redemptionCatalogue.skuName": "redemptionConfiguration.specification",
  "redemptionCatalogue.points": "redemptionConfiguration.points",
  "lotteryConfiguration.cost": "lotteryConfiguration.points",
  "product.sku.name": "sku.name",
  "storeInventory.quantity": "inventory.quantity",
  "storeInventory.id": "inventory.inventoryId",
  "wearableDevice.name": "deviceCatalogue.name",
  "wearableDevice.type": "deviceCatalogue.deviceType",
  "wearableDevice.manufacturer": "deviceCatalogue.manufacturer",
  "personalPlan.title": "personalPlan.name",
  "personalPlanVersion.title": "personalPlan.name",
  "personalPlanVersion.version": "personalPlan.version",
  "personalPlanVersion.date": "personalPlan.preparedOn",
  "orderDraftItem.quantity": "cartItem.quantity",
  "orderDraftItem.skuName": "cartItem.skuName",
  "orderDraftItem.price": "cartItem.price",
  "personalPlan.date": "personalPlan.preparedOn",
  "entitlementUsage.serviceId": "entitlementUsage.serviceRecordId",
  "appointment.actualId": "appointment.serviceRecordId",
  "entitlementUsage.service": "entitlementUsage.serviceName",
  "assessmentReport.confirmedVersion": "assessmentPublication.versionLabel",
  "healthReport.version": "assessmentPublication.versionLabel",
  "assessmentReport.version": "assessment.revisionLabel"
};
export function semanticFieldKey(key){
 let current=key;const seen=new Set();
 while(FIELD_ALIASES[current]){if(seen.has(current))throw Error("字段别名形成循环");seen.add(current);current=FIELD_ALIASES[current];}
 return current.endsWith(".planVersion")?current+"Label":current;
}
