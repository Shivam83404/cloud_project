
import {
  calculateInstances,
  calculateStorageCost,
  calculateTransferCost,
  calculateOnPremiseCost,
  calculateIaasCost,
  calculateReservedCost,
  calculatePaasCost,
  calculateSaasCost,
} from "@/lib/calculator";

import { RATE_CARD } from "@/lib/config";

export async function POST(request) {
  try {
    const body = await request.json();

    const {
      users,
      storage,
      dataOut,
      osControl,
      campusData,
      traffic,
    } = body;

    // Validate workload input
    if (
      !Number.isInteger(users) ||
      users < 1 ||
      users > 100000 ||
      !Number.isFinite(storage) ||
      storage < 0 ||
      !Number.isFinite(dataOut) ||
      dataOut < 0 ||
      !Array.isArray(traffic) ||
      traffic.length !== 24 ||
      traffic.some(
        (v) => !Number.isFinite(v) || v < 0
      ) ||
      !["Yes", "No"].includes(osControl) ||
      !["Yes", "No"].includes(campusData)
    ) {
      return Response.json(
        { success: false, error: "Invalid workload data" },
        { status: 400 }
      );
    }

    // Traffic calculations
    const peak = Math.max(...traffic);

    const average =
      traffic.reduce((sum, value) => sum + value, 0) / 24;

    // Storage and data transfer
    const storageCost = calculateStorageCost(storage);
    const transferCost = calculateTransferCost(dataOut);

    // IaaS VM selection: same first-fit logic as frontend
    const sizes = [
      {
        name: "Small",
        capacity: 100,
        price: RATE_CARD.iaas.small,
      },
      {
        name: "Medium",
        capacity: 200,
        price: RATE_CARD.iaas.medium,
      },
      {
        name: "Large",
        capacity: 400,
        price: RATE_CARD.iaas.large,
      },
    ];

    const selectedIaas =
      sizes.find(
        (size) => peak <= size.capacity * 0.70
      ) || sizes[2];

    const iaasInstances = calculateInstances(
      peak,
      selectedIaas.capacity
    );

    const iaasCompute =
      calculateIaasCost(selectedIaas.price) *
      iaasInstances;

    const iaasTotal =
      iaasCompute + storageCost + transferCost;

    // Reserved IaaS: 40% discount on compute
    const reservedCompute =
      calculateReservedCost(selectedIaas.price) *
      iaasInstances;

    const reservedTotal =
      reservedCompute + storageCost + transferCost;

    // PaaS
    const paasInstances = calculateInstances(peak, 150);

    const paasCompute =
      calculatePaasCost() * paasInstances;

    const paasTotal =
      paasCompute + storageCost + transferCost;

    // SaaS: ₹150 per user/month + storage + transfer
    const saasCompute = calculateSaasCost(users);

    const saasTotal =
      saasCompute + storageCost + transferCost;

    // On-premise: Large server capacity, amortisation and maintenance
    const onPremiseInstances = calculateInstances(peak, 400);

    const onPremiseCompute =
      calculateOnPremiseCost() * onPremiseInstances;

    const onPremiseTotal =
      onPremiseCompute + storageCost + transferCost;

    // Recommendation
    let service = "PaaS";
    let deployment = "Public Cloud";

    const reasons = [];

    if (osControl === "Yes") {
      service = "IaaS";
      reasons.push(
        "IaaS is recommended because OS-level control is required."
      );
    } else {
      reasons.push(
        "PaaS is recommended because managed services reduce infrastructure maintenance."
      );
    }

    if (campusData === "Yes") {
      deployment = "Private Cloud";

      reasons.push(
        "Private Cloud is recommended because data must remain on campus."
      );
    } else {
      deployment = "Public Cloud";

      reasons.push(
        "Public Cloud provides flexible scalability when campus-only data storage is not required."
      );
    }

    return Response.json({
      success: true,

      recommendation: {
        service,
        deployment,
        reasons,
      },

      workload: {
        users,
        storage,
        dataOut,
        peak,
        average,
        traffic,
        osControl,
        campusData,
      },

      costBreakdown: {
        onDemandIaas: {
          vmSize: selectedIaas.name,
          instances: iaasInstances,
          compute: iaasCompute,
          storage: storageCost,
          transfer: transferCost,
          total: iaasTotal,
        },

        reservedIaas: {
          vmSize: selectedIaas.name,
          instances: iaasInstances,
          compute: reservedCompute,
          storage: storageCost,
          transfer: transferCost,
          total: reservedTotal,
        },

        paas: {
          instances: paasInstances,
          compute: paasCompute,
          storage: storageCost,
          transfer: transferCost,
          total: paasTotal,
        },

        saas: {
          users,
          pricePerUser: RATE_CARD.saas.pricePerUser,
          compute: saasCompute,
          storage: storageCost,
          transfer: transferCost,
          total: saasTotal,
        },

        onPremise: {
          instances: onPremiseInstances,
          compute: onPremiseCompute,
          storage: storageCost,
          transfer: transferCost,
          total: onPremiseTotal,
        },
      },
    });

  } catch (error) {
    return Response.json(
      {
        success: false,
        error:
          error instanceof SyntaxError
            ? "Invalid JSON request body"
            : error.message || "Internal server error",
      },
      {
        status: error instanceof SyntaxError ? 400 : 500,
      }
    );
  }
}
