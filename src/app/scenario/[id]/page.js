
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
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

function ScenarioDetailsContent() {
  const params = useParams();
  const id = params.id;

  const [scenario, setScenario] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [shareUrl, setShareUrl] = useState("");

  useEffect(() => {
    async function fetchScenario() {
      try {
        const response = await fetch("/api/scenarios");
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.error || "Unable to load scenario.");
        }

        const selectedScenario = (data.scenarios || []).find(
          (item) => item.id === id
        );

        if (!selectedScenario) {
          throw new Error("Scenario not found.");
        }

        setScenario(selectedScenario);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchScenario();
    }

    if (typeof window !== "undefined") {
      setShareUrl(window.location.href);
    }
  }, [id]);

  const result = scenario?.result || {};
  const workload = scenario?.workload || {};
  const costs = result.costBreakdown || {};

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">

      <header className="border-b border-violet-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-xl font-bold">
            Cloud<span className="text-indigo-600">Wise</span>
          </Link>

          <Link
            href="/scenarios"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700"
          >
            All Scenarios
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-5 py-10">

        <div className="mb-8">
          <p className="text-sm font-semibold text-indigo-600">
            CLOUD MANAGEMENT / SCENARIO DETAILS
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
            Scenario Details
          </h1>

          <p className="mt-2 text-slate-600">
            View your saved cloud workload and recommendation.
          </p>
        </div>

        {loading && (
          <div className="rounded-2xl bg-white p-10 text-center shadow">
            <p className="font-semibold text-indigo-600">
              Loading scenario...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <h2 className="text-xl font-bold text-red-700">
              Scenario Not Found
            </h2>

            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>

            <Link
              href="/scenarios"
              className="mt-5 inline-block rounded-xl bg-indigo-600 px-6 py-3 font-bold text-white"
            >
              Back to Scenarios
            </Link>
          </div>
        )}

        {!loading && !error && scenario && (
          <div className="space-y-6">

            <section className="rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-7 text-white shadow-lg">
              <p className="text-sm text-indigo-100">
                Saved Scenario
              </p>

              <h2 className="mt-2 text-3xl font-extrabold">
                {scenario.name}
              </h2>

              <p className="mt-3 break-all text-xs text-indigo-100">
                Scenario ID: {scenario.id}
              </p>

              <p className="mt-2 text-xs text-indigo-100">
                Created:{" "}
                {new Date(scenario.created_at).toLocaleString("en-IN")}
              </p>
            </section>

            <section className="rounded-2xl border border-violet-100 bg-white p-6 shadow-lg">
              <h2 className="mb-5 text-xl font-bold text-slate-900">
                Cloud Recommendation
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-indigo-50 p-5">
                  <p className="text-sm font-semibold text-indigo-600">
                    Service Model
                  </p>

                  <h3 className="mt-2 text-2xl font-extrabold text-indigo-800">
                    {result.service || "—"}
                  </h3>
                </div>

                <div className="rounded-xl bg-green-50 p-5">
                  <p className="text-sm font-semibold text-green-700">
                    Deployment Model
                  </p>

                  <h3 className="mt-2 text-2xl font-extrabold text-green-800">
                    {result.deployment || "—"}
                  </h3>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-orange-50 p-5">
                  <p className="text-sm font-semibold text-orange-700">
                    Peak Traffic
                  </p>

                  <p className="mt-2 text-2xl font-extrabold text-orange-800">
                    {result.peak ?? "—"} req/s
                  </p>
                </div>

                <div className="rounded-xl bg-purple-50 p-5">
                  <p className="text-sm font-semibold text-purple-700">
                    Average Traffic
                  </p>

                  <p className="mt-2 text-2xl font-extrabold text-purple-800">
                    {result.average ?? "—"} req/s
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-violet-100 bg-white p-6 shadow-lg">
              <h2 className="mb-5 text-xl font-bold text-slate-900">
                Workload Configuration
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  ["Number of Users", workload.users],
                  ["Workload Type", workload.type],
                  [
                    "Storage Required",
                    workload.storage != null
                      ? workload.storage + " GB"
                      : "—",
                  ],
                  [
                    "Data Transfer Out",
                    workload.dataOut != null
                      ? workload.dataOut + " GB"
                      : "—",
                  ],
                  ["OS-level Control", workload.osControl],
                  ["Campus Data Required", workload.campusData],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl bg-slate-50 p-4"
                  >
                    <p className="text-sm text-slate-500">{label}</p>
                    <p className="mt-1 font-bold text-slate-900">
                      {value ?? "—"}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {result.reasons?.length > 0 && (
              <section className="rounded-2xl border border-violet-100 bg-white p-6 shadow-lg">
                <h2 className="mb-5 text-xl font-bold text-slate-900">
                  Why This Recommendation?
                </h2>

                <div className="space-y-3">
                  {result.reasons.map((reason, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 text-sm text-slate-600"
                    >
                      <span className="font-bold text-green-600">✓</span>
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="rounded-2xl border border-violet-100 bg-white p-6 shadow-lg">
              <h2 className="mb-5 text-xl font-bold text-slate-900">
                Monthly Cost Comparison
              </h2>

              <div className="overflow-x-auto rounded-xl border border-violet-100">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead className="bg-indigo-50 text-slate-700">
                    <tr>
                      <th className="p-3">Service Model</th>
                      <th className="p-3">Compute</th>
                      <th className="p-3">Storage</th>
                      <th className="p-3">Transfer</th>
                      <th className="p-3">Total</th>
                    </tr>
                  </thead>

                  <tbody>
                    {Object.entries(costs).map(([key, cost]) => (
                      <tr
                        key={key}
                        className="border-t border-violet-100"
                      >
                        <td className="p-3 font-semibold">
                          {costLabels[key] || key}
                        </td>

                        <td className="p-3">
                          {formatINR(cost.compute)}
                        </td>

                        <td className="p-3">
                          {formatINR(cost.storage)}
                        </td>

                        <td className="p-3">
                          {formatINR(cost.transfer)}
                        </td>

                        <td className="p-3 font-bold text-indigo-700">
                          {formatINR(cost.total)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6">
              <h2 className="text-lg font-bold text-slate-900">
                Share This Scenario
              </h2>

              <p className="mt-2 break-all text-sm text-indigo-700">
                {shareUrl}
              </p>

              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(shareUrl);
                    alert("Scenario link copied!");
                  } catch {
                    alert("Unable to copy the link. Please copy it manually.");
                  }
                }}
                className="mt-4 rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white hover:bg-indigo-700"
              >
                Copy Shareable Link
              </button>
            </section>

          </div>
        )}
      </div>

      <footer className="py-8 text-center text-xs text-slate-500">
        CloudWise · Smart Cloud Cost & Service Model Advisor
      </footer>
    </main>
  );
}

export default function ScenarioDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-50">
          <p className="font-semibold text-indigo-600">
            Loading scenario page...
          </p>
        </div>
      }
    >
      <ScenarioDetailsContent />
    </Suspense>
  );
}