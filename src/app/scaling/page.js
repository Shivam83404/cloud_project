
"use client";

import { useState } from "react";
import {
  Cloud,
  Activity,
  Server,
  Calculator,
  ArrowLeft,
  TrendingUp,
  CheckCircle,
} from "lucide-react";

export default function AutoScaling() {
  const defaultTraffic = [
    20, 15, 10, 10, 10, 15,
    30, 60, 100, 150, 180, 200,
    180, 160, 140, 120, 100, 80,
    60, 50, 40, 30, 25, 20,
  ];

  const services = {
    small: {
      name: "IaaS Small",
      capacity: 100,
      price: 4,
    },
    medium: {
      name: "IaaS Medium",
      capacity: 200,
      price: 8,
    },
    large: {
      name: "IaaS Large",
      capacity: 400,
      price: 16,
    },
    paas: {
      name: "PaaS",
      capacity: 150,
      price: 6,
    },
  };

  const [service, setService] = useState("small");
  const [traffic, setTraffic] = useState(defaultTraffic.join(","));
  const [result, setResult] = useState(null);

  const TARGET_UTILISATION = 0.70;
  const SCALE_UP_DELAY = 1;

  const handleCalculate = () => {
    const values = traffic.split(",").map((v) => Number(v.trim()));

    if (
      values.length !== 24 ||
      values.some((v) => !Number.isFinite(v) || v < 0)
    ) {
      alert("Please enter exactly 24 valid traffic values.");
      return;
    }

    const selected = services[service];

    const maxCapacity =
      selected.capacity * TARGET_UTILISATION;

    const requiredInstances = values.map((requests) =>
      Math.max(1, Math.ceil(requests / maxCapacity))
    );

    const peakInstances = Math.max(...requiredInstances);

    // Fixed provisioning at peak demand
    const fixedInstanceHours = peakInstances * 24;

    // Ideal autoscaling instance-hours
    const autoInstanceHours = requiredInstances.reduce(
      (sum, count) => sum + count,
      0
    );

    const wastedInstanceHours =
      fixedInstanceHours - autoInstanceHours;

    const wastePercentage =
      fixedInstanceHours > 0
        ? (wastedInstanceHours / fixedInstanceHours) * 100
        : 0;

    // Cost calculation
    const fixedDailyCost =
      fixedInstanceHours * selected.price;

    const autoDailyCost =
      autoInstanceHours * selected.price;

    const dailySavings =
      fixedDailyCost - autoDailyCost;

    const monthlySavings =
      dailySavings * 30;

    // One-hour scale-up delay.
    // PaaS increases capacity by at most one instance per hour.
    const availableInstances = [];

    for (let i = 0; i < requiredInstances.length; i++) {
      const required = requiredInstances[i];

      if (i === 0) {
        availableInstances.push(1);
        continue;
      }

      const previousRequired = requiredInstances[i - 1];
      const previousAvailable = availableInstances[i - 1];

      if (required > previousRequired) {
        if (service === "paas") {
          availableInstances.push(
            Math.min(required, previousAvailable + 1)
          );
        } else {
          availableInstances.push(previousRequired);
        }
      } else if (required > previousAvailable) {
        if (service === "paas") {
          availableInstances.push(
            Math.min(required, previousAvailable + 1)
          );
        } else {
          availableInstances.push(required);
        }
      } else {
        availableInstances.push(required);
      }
    }

    const breachHours = requiredInstances.filter(
      (required, index) =>
        required > availableInstances[index]
    ).length;

    const averageTraffic =
      values.reduce((sum, value) => sum + value, 0) / 24;

    const averageInstances =
      autoInstanceHours / 24;

    setResult({
      values,
      requiredInstances,
      availableInstances,
      peakInstances,
      averageTraffic: averageTraffic.toFixed(1),
      averageInstances: averageInstances.toFixed(1),
      wastePercentage: wastePercentage.toFixed(1),
      fixedDailyCost,
      autoDailyCost,
      dailySavings,
      monthlySavings,
      breachHours,
      serviceName: selected.name,
      capacity: selected.capacity,
      price: selected.price,
    });
  };

  const inputStyle = {
    color: "#111827",
    WebkitTextFillColor: "#111827",
    backgroundColor: "#ffffff",
  };

  const inputClass =
    "w-full bg-white text-slate-900 border border-slate-200 rounded-xl p-3 outline-none focus:ring-4 focus:ring-violet-100 focus:border-violet-500";

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EDE7FF] via-[#E9E4FF] to-[#E0EDFF] text-slate-900">

      <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center shadow-sm">

        <a href="/" className="flex items-center gap-3">

          <div className="bg-gradient-to-r from-violet-600 to-purple-600 p-2 rounded-xl">
            <Cloud className="text-white" size={24} />
          </div>

          <h1 className="text-2xl font-bold">
            Cloud<span className="text-violet-600">Pilot</span>
          </h1>

        </a>

        <a
          href="/"
          className="flex items-center gap-2 text-slate-600 hover:text-violet-600 font-medium"
        >
          <ArrowLeft size={18} />
          Dashboard
        </a>

      </header>

      <main className="max-w-6xl mx-auto p-5 md:p-10">

        <div className="mb-8 flex items-center gap-4">

          <div className="bg-purple-100 p-3 rounded-xl">
            <Activity className="text-purple-600" size={30} />
          </div>

          <div>

            <h2 className="text-3xl font-bold">
              Auto Scaling Simulator
            </h2>

            <p className="text-slate-500 mt-1">
              Compare IaaS and PaaS scaling with hourly workload.
            </p>

          </div>

        </div>

        <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-8">

          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Calculator className="text-violet-600" />
            Scaling Configuration
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>

              <label className="block text-sm font-semibold mb-2">
                Select Cloud Service
              </label>

              <select
                value={service}
                onChange={(e) => {
                  setService(e.target.value);
                  setResult(null);
                }}
                style={inputStyle}
                className={inputClass}
              >

                <option value="small">
                  IaaS Small - 100 req/sec - ₹4/hour
                </option>

                <option value="medium">
                  IaaS Medium - 200 req/sec - ₹8/hour
                </option>

                <option value="large">
                  IaaS Large - 400 req/sec - ₹16/hour
                </option>

                <option value="paas">
                  PaaS - 150 req/sec - ₹6/hour
                </option>

              </select>

              <p className="text-xs text-slate-500 mt-2">
                Select IaaS VM size or PaaS instance.
              </p>

            </div>

            <div>

              <label className="block text-sm font-semibold mb-2">
                Target Utilisation
              </label>

              <input
                type="text"
                value="70%"
                readOnly
                style={inputStyle}
                className={inputClass}
              />

              <p className="text-xs text-slate-500 mt-2">
                Fixed according to hackathon system configuration.
              </p>

            </div>

          </div>

          <div className="mt-7">

            <label className="block text-sm font-semibold mb-2">
              24-Hour Traffic Values (Requests / Second)
            </label>

            <textarea
              rows={4}
              value={traffic}
              onChange={(e) => {
                setTraffic(e.target.value);
                setResult(null);
              }}
              style={inputStyle}
              className={inputClass}
              placeholder="Enter 24 comma-separated values"
            />

            <p className="text-xs text-slate-500 mt-2">
              Enter exactly 24 values separated by commas, one for each hour.
            </p>

          </div>

          <button
            onClick={handleCalculate}
            className="mt-7 bg-gradient-to-r from-violet-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] transition"
          >
            <Activity className="inline mr-2" size={18} />
            Run Auto Scaling Simulation
          </button>

        </section>

        {result && (
          <>

            <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">

              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-2xl shadow-md">

                <Activity size={26} />

                <p className="mt-4 text-blue-100">
                  Peak Traffic
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  {Math.max(...result.values)}
                </h3>

                <p className="text-sm text-blue-100">
                  Requests / Second
                </p>

              </div>

              <div className="bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white p-6 rounded-2xl shadow-md">

                <Server size={26} />

                <p className="mt-4 text-purple-100">
                  Peak Instances
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  {result.peakInstances}
                </h3>

                <p className="text-sm text-purple-100">
                  Required instances
                </p>

              </div>

              <div className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white p-6 rounded-2xl shadow-md">

                <TrendingUp size={26} />

                <p className="mt-4 text-teal-100">
                  Average Traffic
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  {result.averageTraffic}
                </h3>

                <p className="text-sm text-teal-100">
                  Requests / Second
                </p>

              </div>

            </section>

            <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-8">

              <h3 className="text-xl font-bold mb-5">
                Scaling and Cost Results
              </h3>

              <p className="text-sm text-slate-500 mb-5">
                Selected service: {result.serviceName} |
                Capacity: {result.capacity} req/sec |
                Price: ₹{result.price}/hour
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                <div className="bg-violet-50 rounded-xl p-5">
                  <p className="text-sm text-slate-600">
                    Over-provisioning Waste
                  </p>

                  <h3 className="text-2xl font-bold text-violet-700 mt-2">
                    {result.wastePercentage}%
                  </h3>
                </div>

                <div className="bg-blue-50 rounded-xl p-5">
                  <p className="text-sm text-slate-600">
                    Daily Cost - Fixed
                  </p>

                  <h3 className="text-2xl font-bold text-blue-700 mt-2">
                    ₹{result.fixedDailyCost.toFixed(2)}
                  </h3>
                </div>

                <div className="bg-green-50 rounded-xl p-5">
                  <p className="text-sm text-slate-600">
                    Daily Cost - Auto Scaling
                  </p>

                  <h3 className="text-2xl font-bold text-green-700 mt-2">
                    ₹{result.autoDailyCost.toFixed(2)}
                  </h3>
                </div>

                <div className="bg-teal-50 rounded-xl p-5">
                  <p className="text-sm text-slate-600">
                    Daily Money Saved
                  </p>

                  <h3 className="text-2xl font-bold text-teal-700 mt-2">
                    ₹{result.dailySavings.toFixed(2)}
                  </h3>
                </div>

                <div className="bg-indigo-50 rounded-xl p-5">
                  <p className="text-sm text-slate-600">
                    Monthly Money Saved
                  </p>

                  <h3 className="text-2xl font-bold text-indigo-700 mt-2">
                    ₹{result.monthlySavings.toFixed(2)}
                  </h3>
                </div>

                <div className="bg-orange-50 rounded-xl p-5">
                  <p className="text-sm text-slate-600">
                    Potential SLA Breach Hours
                  </p>

                  <h3 className="text-2xl font-bold text-orange-700 mt-2">
                    {result.breachHours}
                  </h3>
                </div>

              </div>

              <p className="text-xs text-slate-500 mt-5">
                Monthly savings assume the same 24-hour traffic pattern
                repeats for 30 days. SLA breach hours estimate demand
                increases affected by the one-hour scale-up delay.
                PaaS scales by at most one instance per hour.
              </p>

            </section>

            <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-8">

              <h3 className="text-2xl font-bold mb-2">
                24-Hour Scaling Analysis
              </h3>

              <p className="text-slate-500 mb-7">
                Required instances compared with fixed peak provisioning.
              </p>

              <div className="w-full overflow-x-auto pb-3">

                <div className="min-w-[720px] flex items-end gap-2 h-64 border-b border-l border-slate-200 px-2">

                  {result.requiredInstances.map((count, index) => {

                    const height = Math.max(
                      4,
                      (count / result.peakInstances) * 100
                    );

                    return (

                      <div
                        key={index}
                        className="flex-1 flex items-end justify-center gap-1 h-full"
                      >

                        <div className="flex flex-col items-center justify-end h-full flex-1">

                          <span className="text-xs font-semibold mb-1">
                            {count}
                          </span>

                          <div
                            className="w-full rounded-t-md bg-violet-500"
                            style={{ height: `${height}%` }}
                            title={`Required: ${count}`}
                          />

                        </div>

                        <div className="flex flex-col items-center justify-end h-full flex-1">

                          <div
                            className="w-full rounded-t-md bg-blue-300"
                            style={{ height: "100%" }}
                            title={`Fixed: ${result.peakInstances}`}
                          />

                        </div>

                      </div>

                    );

                  })}

                </div>

              </div>

              <div className="flex flex-wrap gap-5 mt-5 text-sm">

                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-violet-500"></span>
                  Required instances
                </span>

                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded bg-blue-300"></span>
                  Fixed peak instances
                </span>

              </div>

              <p className="text-xs text-slate-500 mt-3">
                Each pair of bars represents one hour, from 00:00 to 23:00.
              </p>

            </section>

            <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-8">

              <h3 className="text-xl font-bold mb-5">
                Hourly Scaling Details
              </h3>

              <div className="overflow-x-auto">

                <table className="w-full text-sm text-left">

                  <thead>
                    <tr className="bg-violet-50 text-slate-700">
                      <th className="p-3">Hour</th>
                      <th className="p-3">Traffic</th>
                      <th className="p-3">Required</th>
                      <th className="p-3">Available after delay</th>
                      <th className="p-3">SLA Status</th>
                    </tr>
                  </thead>

                  <tbody>

                    {result.values.map((value, index) => {

                      const breach =
                        result.requiredInstances[index] >
                        result.availableInstances[index];

                      return (

                        <tr
                          key={index}
                          className="border-b border-slate-100 hover:bg-violet-50"
                        >

                          <td className="p-3 font-medium">
                            {String(index).padStart(2, "0")}:00
                          </td>

                          <td className="p-3">
                            {value}
                          </td>

                          <td className="p-3 font-bold text-violet-700">
                            {result.requiredInstances[index]}
                          </td>

                          <td className="p-3 font-bold text-blue-700">
                            {result.availableInstances[index]}
                          </td>

                          <td className="p-3">

                            <span className={
                              breach
                                ? "rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-700"
                                : "rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700"
                            }>
                              {breach ? "Potential Breach" : "Within Capacity"}
                            </span>

                          </td>

                        </tr>

                      );

                    })}

                  </tbody>

                </table>

              </div>

            </section>

            <div className="bg-green-50 border border-green-200 rounded-2xl p-6 flex items-start gap-4">

              <CheckCircle className="text-green-600 mt-1" size={28} />

              <div>

                <h3 className="text-lg font-bold text-green-800">
                  Simulation Completed Successfully!
                </h3>

                <p className="text-green-700 mt-2">
                  {result.serviceName} requires a maximum of{" "}
                  <strong>{result.peakInstances} instances</strong>.
                  Estimated monthly savings through ideal auto scaling:{" "}
                  <strong>₹{result.monthlySavings.toFixed(2)}</strong>.
                </p>

              </div>

            </div>

          </>
        )}

        {!result && (

          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">

            <Server className="mx-auto text-violet-500" size={45} />

            <h3 className="text-xl font-bold mt-4">
              Ready to Simulate
            </h3>

            <p className="text-slate-500 mt-2">
              Select IaaS or PaaS, enter your workload and run the simulation.
            </p>

          </div>

        )}

        <footer className="text-center text-slate-500 text-sm mt-10">
          CloudPilot © 2026 | ABES Engineering College
        </footer>

      </main>

    </div>
  );
}
