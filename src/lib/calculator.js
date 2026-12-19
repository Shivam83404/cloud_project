import { RATE_CARD, SYSTEM_CONFIG } from "./config";

export function calculateInstances(requests, capacity) {
  if (
    !Number.isFinite(requests) ||
    !Number.isFinite(capacity) ||
    requests < 0 ||
    capacity <= 0
  ) {
    throw new Error("Invalid workload or capacity");
  }

  const required = Math.ceil(
    requests /
    (capacity * SYSTEM_CONFIG.targetUtilisation)
  );

  return Math.max(
    SYSTEM_CONFIG.minimumInstances,
    required
  );
}

export function calculateStorageCost(storageGB) {
  return storageGB * RATE_CARD.storage.pricePerGB;
}

export function calculateTransferCost(dataGB) {
  return dataGB * RATE_CARD.dataTransfer.pricePerGB;
}

export function calculateOnPremiseCost() {
  return (
    RATE_CARD.onPremise.serverCost /
    RATE_CARD.onPremise.lifetimeMonths +
    RATE_CARD.onPremise.monthlyMaintenance
  );
}

export function calculateIaasCost(hourlyPrice) {
  return hourlyPrice * SYSTEM_CONFIG.billingHours;
}

export function calculateReservedCost(hourlyPrice) {
  return calculateIaasCost(hourlyPrice) *
    (1 - RATE_CARD.reservedDiscount);
}

export function calculatePaasCost() {
  return RATE_CARD.paas.pricePerHour *
    SYSTEM_CONFIG.billingHours;
}

export function calculateSaasCost(users) {
  return users * RATE_CARD.saas.pricePerUser;
}