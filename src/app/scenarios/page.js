
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const formatINR = (amount) => {
  if (amount === undefined || amount === null) return "—";

  return "₹" + Number(amount).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  });
};

const costLabels = {
  onDemandIaas: "On-demand IaaS",
  reservedIaas: "Reserved IaaS",
  paas: "PaaS",
  saas: "SaaS",
  onPremise: "On-premise",
};

function getMinimumCost(scenario) {
  const costs = scenario?.result?.costBreakdown || {};

  const values = Object.values(costs)
    .map((cost) => Number(cost?.total))
    .filter(Number.isFinite);

  return values.length ? Math.min(...values) : null;
}

export default function ScenariosPage() {
  const [scenarios, setScenarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [firstId, setFirstId] = useState("");
  const [secondId, setSecondId] = useState("");
  const [showComparison, setShowComparison] = useState(false);

  useEffect(() => {
    async function fetchScenarios() {
      try {
        const response = await fetch("/api/scenarios");
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.error || "Unable to load scenarios.");
        }

        setScenarios(data.scenarios || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    fetchScenarios();
  }, []);

  const firstScenario = scenarios.find(
    (scenario) => scenario.id === firstId
  );

  const secondScenario = scenarios.find(
    (scenario) => scenario.id === secondId
  );

  const handleCompare = () => {
    if (!firstId || !secondId) {
      alert("Please select both scenarios.");
      return;
    }

    if (firstId === secondId) {
      alert("Please select two different scenarios.");
      return;
    }

    setShowComparison(true);
  };

  const firstMinimum = getMinimumCost(firstScenario);
  const secondMinimum = getMinimumCost(secondScenario);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">

      <header className="border-b border-violet-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">

          <Link href="/" className="text-xl font-bold">
            Cloud<span className="text-indigo-600">Pilot</span>
          </Link>

          <Link
            href="/workload"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700"
          >
            + New Scenario
          </Link>

        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-10">

        <div className="mb-8">

          <p className="text-sm font-semibold text-indigo-600">
            CLOUD MANAGEMENT / SCENARIOS
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
            Saved Scenarios
          </h1>

          <p className="mt-2 text-slate-600">
            View, manage and compare your saved cloud workload scenarios.
          </p>

        </div>

        <div className="mb-6 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white shadow-lg">

          <p className="text-sm text-indigo-100">
            Total Saved Scenarios
          </p>

          <h2 className="mt-2 text-4xl font-extrabold">
            {scenarios.length}
          </h2>

        </div>

        {loading && (
          <div className="rounded-2xl bg-white p-10 text-center shadow">
            <p className="font-semibold text-indigo-600">
              Loading saved scenarios...
            </p>
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && scenarios.length === 0 && (
          <div className="rounded-2xl border border-dashed border-indigo-200 bg-white p-12 text-center">

            <div className="text-5xl">☁</div>

            <h2 className="mt-4 text-xl font-bold text-slate-900">
              No Saved Scenarios Yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Generate a cloud recommendation and save it to see it here.
            </p>

            <Link
              href="/workload"
              className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white hover:bg-indigo-700"
            >
              Create Your First Scenario
            </Link>

          </div>
        )}

        {!loading && !error && scenarios.length > 0 && (
          <>

            {/* COMPARE SCENARIOS */}

            <section className="mb-10 rounded-2xl border border-indigo-100 bg-white p-6 shadow-lg">

              <div className="mb-5">

                <p className="text-sm font-bold text-indigo-600">
                  CLOUD ANALYSIS
                </p>

                <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                  Compare Scenarios
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Select two saved scenarios to compare their workload,
                  recommendations and monthly costs.
                </p>

              </div>

              <div className="grid gap-5 md:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    First Scenario
                  </label>

                  <select
                    value={firstId}
                    onChange={(e) => {
                      setFirstId(e.target.value);
                      setShowComparison(false);
                    }}
                    className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-800 outline-none focus:border-indigo-500"
                  >
                    <option value="">Select first scenario</option>

                    {scenarios.map((scenario) => (
                      <option key={scenario.id} value={scenario.id}>
                        {scenario.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold text-slate-700">
                    Second Scenario
                  </label>

                  <select
                    value={secondId}
                    onChange={(e) => {
                      setSecondId(e.target.value);
                      setShowComparison(false);
                    }}
                    className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-800 outline-none focus:border-indigo-500"
                  >
                    <option value="">Select second scenario</option>

                    {scenarios.map((scenario) => (
                      <option key={scenario.id} value={scenario.id}>
                        {scenario.name}
                      </option>
                    ))}
                  </select>
                </div>

              </div>

              <button
                onClick={handleCompare}
                className="mt-5 rounded-xl bg-indigo-600 px-7 py-3 font-bold text-white shadow-md hover:bg-indigo-700"
              >
                Compare Selected Scenarios
              </button>

              {showComparison && firstScenario && secondScenario && (

                <div className="mt-8 border-t border-slate-200 pt-7">

                  <h3 className="mb-5 text-xl font-extrabold text-slate-900">
                    Scenario Comparison Report
                  </h3>

                  {/* GENERAL COMPARISON */}

                  <div className="overflow-x-auto">

                    <table className="w-full min-w-[550px] text-left text-sm">

                      <thead>
                        <tr className="bg-indigo-50 text-indigo-800">
                          <th className="rounded-l-xl p-4">Details</th>
                          <th className="p-4">{firstScenario.name}</th>
                          <th className="rounded-r-xl p-4">{secondScenario.name}</th>
                        </tr>
                      </thead>

                      <tbody>

                        {[
                          {
                            label: "Users",
                            first: firstScenario.workload?.users,
                            second: secondScenario.workload?.users,
                          },
                          {
                            label: "Storage (GB)",
                            first: firstScenario.workload?.storage,
                            second: secondScenario.workload?.storage,
                          },
                          {
                            label: "Data Out (GB)",
                            first: firstScenario.workload?.dataOut,
                            second: secondScenario.workload?.dataOut,
                          },
                          {
                            label: "Peak Traffic (req/s)",
                            first: firstScenario.result?.peak,
                            second: secondScenario.result?.peak,
                          },
                          {
                            label: "Service Model",
                            first: firstScenario.result?.service,
                            second: secondScenario.result?.service,
                          },
                          {
                            label: "Deployment Model",
                            first: firstScenario.result?.deployment,
                            second: secondScenario.result?.deployment,
                          },
                        ].map((item) => (
                          <tr key={item.label} className="border-b border-slate-100">

                            <td className="p-4 font-semibold text-slate-600">
                              {item.label}
                            </td>

                            <td className="p-4 font-bold text-slate-800">
                              {item.first ?? "—"}
                            </td>

                            <td className="p-4 font-bold text-slate-800">
                              {item.second ?? "—"}
                            </td>

                          </tr>
                        ))}

                      </tbody>

                    </table>

                  </div>

                  {/* COST COMPARISON */}

                  <h3 className="mb-4 mt-8 text-xl font-extrabold text-slate-900">
                    Monthly Cost Comparison
                  </h3>

                  <div className="overflow-x-auto">

                    <table className="w-full min-w-[550px] text-left text-sm">

                      <thead>
                        <tr className="bg-slate-100 text-slate-700">
                          <th className="rounded-l-xl p-4">Cloud Model</th>
                          <th className="p-4">{firstScenario.name}</th>
                          <th className="rounded-r-xl p-4">{secondScenario.name}</th>
                        </tr>
                      </thead>

                      <tbody>

                        {Object.entries(costLabels).map(([key, label]) => {

                          const firstCost =
                            firstScenario.result?.costBreakdown?.[key]?.total;

                          const secondCost =
                            secondScenario.result?.costBreakdown?.[key]?.total;

                          return (
                            <tr key={key} className="border-b border-slate-100">

                              <td className="p-4 font-semibold text-slate-600">
                                {label}
                              </td>

                              <td className="p-4 font-bold text-slate-800">
                                {formatINR(firstCost)}
                              </td>

                              <td className="p-4 font-bold text-slate-800">
                                {formatINR(secondCost)}
                              </td>

                            </tr>
                          );
                        })}

                      </tbody>

                    </table>

                  </div>

                  {/* LOWEST COST */}

                  <div className="mt-6 grid gap-4 md:grid-cols-2">

                    <div className="rounded-xl bg-indigo-50 p-5">

                      <p className="text-sm font-semibold text-indigo-600">
                        {firstScenario.name} - Lowest Cost
                      </p>

                      <p className="mt-2 text-2xl font-extrabold text-indigo-800">
                        {formatINR(firstMinimum)}
                      </p>

                    </div>

                    <div className="rounded-xl bg-green-50 p-5">

                      <p className="text-sm font-semibold text-green-700">
                        {secondScenario.name} - Lowest Cost
                      </p>

                      <p className="mt-2 text-2xl font-extrabold text-green-800">
                        {formatINR(secondMinimum)}
                      </p>

                    </div>

                  </div>

                  {firstMinimum !== null && secondMinimum !== null && (

                    <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-5">

                      <p className="font-bold text-green-800">
                        Cost Analysis
                      </p>

                      {firstMinimum < secondMinimum ? (

                        <p className="mt-2 text-sm text-green-700">
                          {firstScenario.name} has the lower minimum estimated
                          monthly cost by {formatINR(secondMinimum - firstMinimum)}.
                        </p>

                      ) : firstMinimum > secondMinimum ? (

                        <p className="mt-2 text-sm text-green-700">
                          {secondScenario.name} has the lower minimum estimated
                          monthly cost by {formatINR(firstMinimum - secondMinimum)}.
                        </p>

                      ) : (

                        <p className="mt-2 text-sm text-green-700">
                          Both scenarios have the same minimum estimated monthly cost.
                        </p>

                      )}

                    </div>

                  )}

                </div>

              )}

            </section>

            {/* SAVED SCENARIO CARDS */}

            <h2 className="mb-5 text-2xl font-extrabold text-slate-900">
              All Saved Scenarios
            </h2>

            <div className="grid gap-6 md:grid-cols-2">

              {scenarios.map((scenario) => {

                const result = scenario.result || {};
                const costs = result.costBreakdown || {};
                const minimumCost = getMinimumCost(scenario);

                return (

                  <div
                    key={scenario.id}
                    className="rounded-2xl border border-violet-100 bg-white p-6 shadow-lg shadow-violet-100/50"
                  >

                    <div className="flex items-start justify-between gap-3">

                      <div>

                        <h2 className="text-xl font-bold text-slate-900">
                          {scenario.name}
                        </h2>

                        <p className="mt-1 text-xs text-slate-400">
                          Created:{" "}
                          {new Date(scenario.created_at).toLocaleString("en-IN")}
                        </p>

                      </div>

                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                        Saved
                      </span>

                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3">

                      <div className="rounded-xl bg-indigo-50 p-4">

                        <p className="text-xs font-semibold text-indigo-600">
                          Service Model
                        </p>

                        <p className="mt-2 text-lg font-extrabold text-indigo-800">
                          {result.service || "—"}
                        </p>

                      </div>

                      <div className="rounded-xl bg-green-50 p-4">

                        <p className="text-xs font-semibold text-green-700">
                          Deployment Model
                        </p>

                        <p className="mt-2 text-lg font-extrabold text-green-800">
                          {result.deployment || "—"}
                        </p>

                      </div>

                    </div>

                    <div className="mt-4 rounded-xl bg-slate-50 p-4">

                      <p className="text-sm font-semibold text-slate-600">
                        Workload Details
                      </p>

                      <div className="mt-3 grid grid-cols-2 gap-3 text-sm">

                        <p>
                          Users: <strong>{scenario.workload?.users ?? "—"}</strong>
                        </p>

                        <p>
                          Storage: <strong>{scenario.workload?.storage ?? "—"} GB</strong>
                        </p>

                        <p>
                          Data Out: <strong>{scenario.workload?.dataOut ?? "—"} GB</strong>
                        </p>

                        <p>
                          Peak Traffic: <strong>{result.peak ?? "—"} req/s</strong>
                        </p>

                      </div>

                    </div>

                    <div className="mt-4 rounded-xl border border-indigo-100 p-4">

                      <p className="text-sm font-semibold text-slate-600">
                        Lowest Estimated Monthly Cost
                      </p>

                      <p className="mt-2 text-2xl font-extrabold text-indigo-700">
                        {formatINR(minimumCost)}
                      </p>

                    </div>

                    <div className="mt-5">

                      <p className="mb-3 text-sm font-bold text-slate-800">
                        Cost Comparison
                      </p>

                      <div className="space-y-2">

                        {Object.entries(costs).map(([key, cost]) => (

                          <div
                            key={key}
                            className="flex justify-between gap-3 text-sm"
                          >

                            <span className="text-slate-600">
                              {costLabels[key] || key}
                            </span>

                            <strong className="text-slate-800">
                              {formatINR(cost.total)}
                            </strong>

                          </div>

                        ))}

                      </div>

                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-4">

                      <p className="break-all text-xs text-slate-400">
                        Scenario ID: {scenario.id}
                      </p>

                      <Link
                        href={`/scenario/${scenario.id}`}
                        className="mt-4 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
                      >
                        View Scenario Details →
                      </Link>

                    </div>

                  </div>

                );
              })}

            </div>

          </>
        )}

      </div>

    </main>
  );
}
