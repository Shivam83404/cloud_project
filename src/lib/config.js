export const SYSTEM_CONFIG = {
  targetUtilisation: 0.70,
  minimumInstances: 1,
  scaleUpDelay: 1,
  billingHours: 720,
};

export const RATE_CARD = {
  iaas: {
    small: 4,
    medium: 8,
    large: 16,
  },

  reservedDiscount: 0.40,

  paas: {
    pricePerHour: 6,
  },

  saas: {
    pricePerUser: 150,
  },

  storage: {
    pricePerGB: 2,
  },

  dataTransfer: {
    pricePerGB: 5,
  },

  onPremise: {
    serverCost: 240000,
    lifetimeMonths: 36,
    monthlyMaintenance: 3000,
  },
};