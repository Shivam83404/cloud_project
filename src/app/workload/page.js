
"use client";

import { useState } from "react";

const templates = {
  "College ERP": [20,15,10,10,10,15,30,60,100,150,180,200,180,160,140,120,100,80,60,50,40,30,25,20],
  "Food Delivery": [30,20,15,10,10,15,25,40,60,80,100,120,140,160,200,250,300,350,400,380,300,200,100,50],
  "Custom": Array(24).fill(100),
};

const formatINR = (amount) =>
  amount === undefined || amount === null
    ? "—"
    : "₹" + Number(amount).toLocaleString("en-IN", {
        maximumFractionDigits: 2,
      });

export default function WorkloadPage() {
  const [users, setUsers] = useState(800);
  const [type, setType] = useState("College ERP");
  const [storage, setStorage] = useState(100);
  const [dataOut, setDataOut] = useState(50);
  const [osControl, setOsControl] = useState("No");
  const [campusData, setCampusData] = useState("No");
  const [traffic, setTraffic] = useState(
    templates["College ERP"].join(",")
  );

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Save Scenario States
  const [scenarioName, setScenarioName] = useState("My Cloud Scenario");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState(false);

  function handleTemplate(value) {
    setType(value);
    setTraffic(templates[value].join(","));
    setResult(null);
    setError("");
    setSaveMessage("");
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const values = traffic.split(",").map(v => Number(v.trim()));

    if (
      !Number.isInteger(Number(users)) ||
      Number(users) < 1 ||
      Number(users) > 100000 ||
      !Number.isFinite(Number(storage)) ||
      Number(storage) < 0 ||
      !Number.isFinite(Number(dataOut)) ||
      Number(dataOut) < 0 ||
      values.length !== 24 ||
      values.some(v => !Number.isFinite(v) || v < 0)
    ) {
      setError("Please enter valid values and exactly 24 traffic values.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);
    setSaveMessage("");

    try {
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          users: Number(users),
          storage: Number(storage),
          dataOut: Number(dataOut),
          osControl,
          campusData,
          traffic: values,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "API request failed");
      }

      setResult({
        service: data.recommendation.service,
        deployment: data.recommendation.deployment,
        reasons: data.recommendation.reasons,
        peak: data.workload.peak,
        average: data.workload.average,
        costBreakdown: data.costBreakdown,
      });
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Save Scenario Function
  async function handleSaveScenario() {
    if (!result) {
      setSaveError(true);
      setSaveMessage("Please generate a recommendation first.");
      return;
    }

    if (!scenarioName.trim()) {
      setSaveError(true);
      setSaveMessage("Please enter a scenario name.");
      return;
    }

    setSaving(true);
    setSaveMessage("");
    setSaveError(false);

    try {
      const values = traffic.split(",").map(v => Number(v.trim()));

      const response = await fetch("/api/scenarios", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: scenarioName.trim(),
          workload: {
            users: Number(users),
            type,
            storage: Number(storage),
            dataOut: Number(dataOut),
            osControl,
            campusData,
            traffic: values,
          },
          result,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Unable to save scenario.");
      }

      setSaveError(false);
      setSaveMessage("Scenario saved successfully!");
    } catch (err) {
      setSaveError(true);
      setSaveMessage(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-violet-200 bg-white px-4 py-3 !text-slate-900 font-medium outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  const costLabels = {
    onDemandIaas: "On-demand IaaS",
    reservedIaas: "Reserved IaaS",
    paas: "PaaS",
    saas: "SaaS",
    onPremise: "On-premise",
  };

  return (
    <main
      className="min-h-screen w-full text-slate-800"
      style={{ background: "transparent" }}
    >
      {/* Navbar */}
      <header className="sticky top-0 z-20 border-b border-violet-200 bg-white/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <a href="/" className="flex items-center gap-3 text-xl font-bold">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
              ☁
            </span>
            <span>
              Cloud<span className="text-indigo-600">Pilot</span>
            </span>
          </a>

          <div className="flex items-center gap-3">
            <span className="hidden text-sm font-medium text-slate-500 sm:block">
              Workload Management
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700">
              U
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-7 px-5 py-8 md:px-8 lg:grid-cols-[245px_1fr]">

        {/* Sidebar */}
        <aside className="h-fit rounded-2xl bg-[#171b35] p-5 text-white shadow-xl lg:sticky lg:top-24">
          <p className="mb-5 text-xs font-bold uppercase tracking-widest text-slate-400">
            Main Menu
          </p>

          <nav className="space-y-2">
            <a
              href="/"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <span>▦</span> Dashboard
            </a>

            <a
              href="/workload"
              className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-3 font-semibold text-white shadow-lg"
            >
              <span>◈</span> Workload
            </a>

            <a
              href="/#about"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              <span>◎</span> About Project
            </a>
          </nav>

          <div className="mt-10 rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="mb-2 text-2xl">🚀</div>
            <p className="font-semibold">Cloud Optimization</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Find the right cloud model for your workload.
            </p>
          </div>
        </aside>

        {/* Main Content */}
        <section className="min-w-0">

          {/* Heading */}
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold text-indigo-700">
              CLOUD MANAGEMENT / WORKLOAD
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Workload Configuration
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
              Configure your application workload and get an intelligent
              cloud service and deployment recommendation.
            </p>
          </div>

          {/* Info Cards */}
          <div className="mb-7 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-500 p-5 text-white shadow-lg shadow-indigo-300/50">
              <p className="text-sm text-indigo-100">Active Users</p>
              <h2 className="mt-2 text-3xl font-bold">{users || 0}</h2>
              <p className="mt-2 text-xs text-indigo-100">Configured users</p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-purple-600 to-fuchsia-500 p-5 text-white shadow-lg shadow-purple-300/50">
              <p className="text-sm text-purple-100">Storage Required</p>
              <h2 className="mt-2 text-3xl font-bold">{storage || 0} GB</h2>
              <p className="mt-2 text-xs text-purple-100">Application storage</p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-cyan-600 to-teal-500 p-5 text-white shadow-lg shadow-cyan-300/50">
              <p className="text-sm text-cyan-100">Data Transfer</p>
              <h2 className="mt-2 text-3xl font-bold">{dataOut || 0} GB</h2>
              <p className="mt-2 text-xs text-cyan-100">Outgoing data</p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Basic Details */}
            <div className="rounded-2xl border border-white/80 bg-white p-5 shadow-lg shadow-violet-200/40 md:p-8">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-xl text-indigo-600">
                  ◈
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Basic Workload Details
                  </h2>
                  <p className="text-sm text-slate-500">
                    Configure your application requirements
                  </p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Number of Users</label>
                  <input
                    type="number"
                    min="1"
                    max="100000"
                    value={users}
                    onChange={e => setUsers(e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Workload Type</label>
                  <select
                    value={type}
                    onChange={e => handleTemplate(e.target.value)}
                    className={inputClass}
                  >
                    {Object.keys(templates).map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Storage Required (GB)</label>
                  <input
                    type="number"
                    min="0"
                    value={storage}
                    onChange={e => setStorage(e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Data Transfer Out (GB)</label>
                  <input
                    type="number"
                    min="0"
                    value={dataOut}
                    onChange={e => setDataOut(e.target.value)}
                    className={inputClass}
                    required
                  />
                </div>
              </div>
            </div>

            {/* Infrastructure */}
            <div className="rounded-2xl border border-white/80 bg-white p-5 shadow-lg shadow-violet-200/40 md:p-8">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-xl text-purple-600">
                  ⚙
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Infrastructure Requirements
                  </h2>
                  <p className="text-sm text-slate-500">
                    Select your infrastructure preferences
                  </p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>
                    OS-level control required?
                  </label>
                  <select
                    value={osControl}
                    onChange={e => setOsControl(e.target.value)}
                    className={inputClass}
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>
                    Must data stay on campus?
                  </label>
                  <select
                    value={campusData}
                    onChange={e => setCampusData(e.target.value)}
                    className={inputClass}
                  >
                    <option value="No">No</option>
                    <option value="Yes">Yes</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Traffic Curve */}
            <div className="rounded-2xl border border-white/80 bg-white p-5 shadow-lg shadow-violet-200/40 md:p-8">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-100 text-xl text-cyan-600">
                  ↗
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    24-Hour Traffic Curve
                  </h2>
                  <p className="text-sm text-slate-500">
                    Configure hourly application traffic
                  </p>
                </div>
              </div>

              <label className={labelClass}>
                24 Traffic Values (Requests / Second)
              </label>

              <textarea
                value={traffic}
                onChange={e => setTraffic(e.target.value)}
                rows={5}
                className={`${inputClass} resize-y font-mono text-sm leading-6`}
                placeholder="Enter 24 comma-separated values..."
                required
              />

              <p className="mt-3 text-xs text-slate-500">
                Enter exactly 24 comma-separated values representing hours
                00:00 to 23:00.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-4 font-bold text-white shadow-lg shadow-indigo-300/50 transition hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Generating Recommendation..."
                : "Generate Cloud Recommendation →"}
            </button>
          </form>

          {/* Results */}
          {result && (
            <section className="mt-8 rounded-2xl border border-white/80 bg-white p-5 shadow-lg shadow-violet-200/40 md:p-8">

              <div className="mb-7">
                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                  ✓ Analysis Complete
                </span>

                <h2 className="mt-4 text-2xl font-extrabold text-slate-900">
                  Your Cloud Recommendation
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Recommendation generated by the backend API.
                </p>
              </div>

              {/* Save Scenario */}
              <div className="mb-7 rounded-xl border border-indigo-200 bg-indigo-50 p-5">
                <h3 className="text-lg font-bold text-slate-900">
                  Save Your Scenario
                </h3>

                <p className="mt-1 text-sm text-slate-600">
                  Save your workload and cost comparison in the cloud database.
                </p>

           <input
  type="text"
  value={scenarioName}
  onChange={e => setScenarioName(e.target.value)}
  placeholder="Enter scenario name"
  maxLength={100}
  style={{
    color: "#111827",
    backgroundColor: "#ffffff",
    caretColor: "#4f46e5",
    WebkitTextFillColor: "#111827",
  }}
  className="mt-4 w-full rounded-xl border-2 border-indigo-300 bg-white px-4 py-3 font-semibold outline-none placeholder:text-gray-400 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
/>
                <button
                  type="button"
                  onClick={handleSaveScenario}
                  disabled={saving}
                  className="mt-4 w-full rounded-xl bg-indigo-600 px-5 py-3 font-bold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? "Saving Scenario..." : "Save Scenario"}
                </button>

                {saveMessage && (
                  <p
                    className={`mt-3 text-sm font-semibold ${
                      saveError ? "text-red-600" : "text-green-700"
                    }`}
                  >
                    {saveMessage}
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-gradient-to-br from-indigo-50 to-blue-100 p-6">
                  <p className="text-sm font-semibold text-indigo-600">
                    Service Model
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold text-indigo-700">
                    {result.service}
                  </h3>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-green-50 to-emerald-100 p-6">
                  <p className="text-sm font-semibold text-green-700">
                    Deployment Model
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold text-green-700">
                    {result.deployment}
                  </h3>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-orange-50 to-amber-100 p-6">
                  <p className="text-sm font-semibold text-orange-700">
                    Peak Traffic
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold text-orange-700">
                    {result.peak} <span className="text-base">req/s</span>
                  </h3>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-purple-50 to-fuchsia-100 p-6">
                  <p className="text-sm font-semibold text-purple-700">
                    Average Traffic
                  </p>
                  <h3 className="mt-3 text-3xl font-extrabold text-purple-700">
                    {result.average} <span className="text-base">req/s</span>
                  </h3>
                </div>
              </div>

              {/* Reasons */}
              <div className="mt-7 rounded-xl border border-violet-100 bg-violet-50 p-6">
                <h3 className="mb-4 font-bold text-slate-900">
                  Why this recommendation?
                </h3>

                {result.reasons.map((reason, i) => (
                  <div
                    key={i}
                    className="mb-3 flex items-start gap-3 text-sm text-slate-600"
                  >
                    <span className="text-green-600">✓</span>
                    {reason}
                  </div>
                ))}
              </div>

              {/* Cost Comparison */}
              {result.costBreakdown && (
                <div className="mt-7">
                  <h3 className="mb-4 text-xl font-bold text-slate-900">
                    Monthly Cost Comparison
                  </h3>

                  <div className="overflow-x-auto rounded-xl border border-violet-100">
                    <table className="w-full min-w-[650px] text-left text-sm">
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
                        {Object.entries(result.costBreakdown).map(
                          ([key, cost]) => (
                            <tr
                              key={key}
                              className="border-t border-violet-100"
                            >
                              <td className="p-3 font-semibold text-slate-800">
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
                          )
                        )}
                      </tbody>
                    </table>
                  </div>

                  <p className="mt-3 text-xs text-slate-500">
                    Estimated monthly costs based on the configured ABES
                    Cloud rate card.
                  </p>
                </div>
              )}
            </section>
          )}

          <footer className="py-8 text-center text-xs text-slate-600">
            CloudPilot · Smart Workload Management System
          </footer>
        </section>
      </div>
    </main>
  );
}
