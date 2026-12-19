
"use client";

import { useState } from "react";
import {
  Cloud,
  Server,
  Calculator,
  Users,
  HardDrive,
  CheckCircle,
  ArrowLeft,
  Zap,
  Activity,
  Download,
} from "lucide-react";

export default function CostCalculator() {
  const defaultTraffic = [
    20, 15, 10, 10, 10, 15,
    30, 60, 100, 150, 180, 200,
    180, 160, 140, 120, 100, 80,
    60, 50, 40, 30, 25, 20,
  ];

  const [users, setUsers] = useState("800");
  const [storage, setStorage] = useState("100");
  const [dataTransfer, setDataTransfer] = useState("50");
  const [traffic, setTraffic] = useState(defaultTraffic.join(","));
  const [calculated, setCalculated] = useState(false);
  const [costs, setCosts] = useState([]);

  const TARGET_UTILISATION = 0.70;
  const BILLING_HOURS = 720;

  const formatPrice = (amount) =>
    "₹" + amount.toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  const calculateCosts = () => {
    const userCount = Number(users);
    const storageGB = Number(storage);
    const transferGB = Number(dataTransfer);

    const values = traffic.split(",").map((v) => Number(v.trim()));

    if (
      users.trim() === "" ||
      storage.trim() === "" ||
      dataTransfer.trim() === "" ||
      !Number.isFinite(userCount) ||
      !Number.isFinite(storageGB) ||
      !Number.isFinite(transferGB) ||
      userCount < 1 ||
      storageGB < 0 ||
      transferGB < 0 ||
      values.length !== 24 ||
      values.some((v) => !Number.isFinite(v) || v < 0)
    ) {
      alert("Enter valid users, storage, transfer and exactly 24 traffic values.");
      return;
    }

    const peakTraffic = Math.max(...values);

    const getInstances = (capacity) =>
      Math.max(
        1,
        Math.ceil(peakTraffic / (capacity * TARGET_UTILISATION))
      );

    const storageCost = storageGB * 2;
    const transferCost = transferGB * 5;

    const iaasOptions = [
      { name: "IaaS Small", capacity: 100, price: 4 },
      { name: "IaaS Medium", capacity: 200, price: 8 },
      { name: "IaaS Large", capacity: 400, price: 16 },
    ];

    const suitableIaas =
      iaasOptions.find(
        (option) =>
          peakTraffic <= option.capacity * TARGET_UTILISATION
      ) || iaasOptions[2];

    const iaasInstances = getInstances(suitableIaas.capacity);

    const iaasCompute =
      iaasInstances * suitableIaas.price * BILLING_HOURS;

    const reservedCompute = iaasCompute * 0.60;

    const paasInstances = getInstances(150);
    const paasCompute = paasInstances * 6 * BILLING_HOURS;

    const saasCompute = userCount * 150;

    const onPremiseInstances = getInstances(400);
    const onPremiseCompute =
      onPremiseInstances * (240000 / 36 + 3000);

    const results = [
      {
        name: "On-demand IaaS",
        description: `${suitableIaas.name} - ${suitableIaas.capacity} req/sec per instance`,
        compute: iaasCompute,
        storage: storageCost,
        transfer: transferCost,
        instances: iaasInstances,
        icon: Server,
      },
      {
        name: "Reserved IaaS",
        description: `${suitableIaas.name} - 40% reserved discount`,
        compute: reservedCompute,
        storage: storageCost,
        transfer: transferCost,
        instances: iaasInstances,
        icon: Server,
      },
      {
        name: "PaaS",
        description: "Platform as a Service - 150 req/sec per instance",
        compute: paasCompute,
        storage: storageCost,
        transfer: transferCost,
        instances: paasInstances,
        icon: Cloud,
      },
      {
        name: "SaaS",
        description: "Software as a Service - ₹150 per user/month",
        compute: saasCompute,
        storage: storageCost,
        transfer: transferCost,
        instances: null,
        icon: Zap,
      },
      {
        name: "On-Premise",
        description: "Large server - 36-month amortisation + maintenance",
        compute: onPremiseCompute,
        storage: storageCost,
        transfer: transferCost,
        instances: onPremiseInstances,
        icon: HardDrive,
      },
    ].map((item) => ({
      ...item,
      cost: item.compute + item.storage + item.transfer,
    }));

    setCosts(results);
    setCalculated(true);
  };

  const lowestCost = costs.length
    ? Math.min(...costs.map((item) => item.cost))
    : 0;

  const highestCost = costs.length
    ? Math.max(...costs.map((item) => item.cost))
    : 1;

  // 36-month cumulative break-even calculations
  const breakEvenData = costs.length
    ? Array.from({ length: 36 }, (_, index) => {
        const month = index + 1;

        const getCost = (name) =>
          costs.find((item) => item.name === name)?.cost || 0;

        const onPremise = costs.find(
          (item) => item.name === "On-Premise"
        );

        return {
          month,
          onPremise:
            240000 +
            month * (
              3000 +
              (onPremise?.storage || 0) +
              (onPremise?.transfer || 0)
            ),
          iaas: month * getCost("On-demand IaaS"),
          reserved: month * getCost("Reserved IaaS"),
          paas: month * getCost("PaaS"),
        };
      })
    : [];

  const chartMaximum = breakEvenData.length
    ? Math.max(
        ...breakEvenData.map((d) =>
          Math.max(d.onPremise, d.iaas, d.reserved, d.paas)
        )
      )
    : 1;

  const inputStyle = {
    color: "#111827",
    WebkitTextFillColor: "#111827",
    backgroundColor: "#ffffff",
  };

  const inputClass =
    "w-full bg-white text-slate-900 border border-slate-200 rounded-xl p-3 outline-none focus:ring-4 focus:ring-violet-100 focus:border-violet-500";

  const downloadPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EDE7FF] via-[#E9E4FF] to-[#E0EDFF] text-slate-900">

      <style jsx global>{`
        @media print {
          body {
            background: white !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          header,
          .no-print,
          footer {
            display: none !important;
          }

          main {
            max-width: 100% !important;
            padding: 10px !important;
          }

          section {
            box-shadow: none !important;
            break-inside: avoid;
            margin-bottom: 15px !important;
          }

          .print-full-width {
            width: 100% !important;
          }
        }
      `}</style>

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

        <div className="mb-8 flex flex-wrap justify-between items-center gap-4">

          <div className="flex items-center gap-3">
            <div className="bg-violet-100 p-3 rounded-xl">
              <Calculator className="text-violet-600" size={28} />
            </div>

            <div>
              <h2 className="text-3xl font-bold">
                Monthly Cost Calculator
              </h2>
              <p className="text-slate-500 mt-1">
                Compare all five cloud service and infrastructure models.
              </p>
            </div>
          </div>

          {calculated && (
            <button
              onClick={downloadPDF}
              className="no-print flex items-center gap-2 bg-violet-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-violet-700"
            >
              <Download size={18} />
              Download PDF
            </button>
          )}

        </div>

        <section className="no-print bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-8">

          <h3 className="text-xl font-bold mb-6">
            <Users className="inline mr-2 text-violet-600" />
            Workload Requirements
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div>
              <label className="font-semibold text-sm block mb-2">
                Number of Users
              </label>
              <input
                type="number"
                min="1"
                value={users}
                onChange={(e) => {
                  setUsers(e.target.value);
                  setCalculated(false);
                }}
                style={inputStyle}
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-semibold text-sm block mb-2">
                Storage Required (GB)
              </label>
              <input
                type="number"
                min="0"
                value={storage}
                onChange={(e) => {
                  setStorage(e.target.value);
                  setCalculated(false);
                }}
                style={inputStyle}
                className={inputClass}
              />
            </div>

            <div>
              <label className="font-semibold text-sm block mb-2">
                Data Transfer Out (GB)
              </label>
              <input
                type="number"
                min="0"
                value={dataTransfer}
                onChange={(e) => {
                  setDataTransfer(e.target.value);
                  setCalculated(false);
                }}
                style={inputStyle}
                className={inputClass}
              />
            </div>

          </div>

          <div className="mt-6">
            <label className="font-semibold text-sm block mb-2">
              <Activity className="inline mr-2 text-violet-600" size={18} />
              24-Hour Traffic (Requests / Second)
            </label>

            <textarea
              rows={4}
              value={traffic}
              onChange={(e) => {
                setTraffic(e.target.value);
                setCalculated(false);
              }}
              style={inputStyle}
              className={inputClass}
              placeholder="Enter exactly 24 comma-separated values"
            />

            <p className="text-xs text-slate-500 mt-2">
              Enter exactly 24 hourly traffic values.
            </p>
          </div>

          <button
            onClick={calculateCosts}
            className="mt-7 bg-gradient-to-r from-violet-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition"
          >
            <Calculator className="inline mr-2" size={18} />
            Calculate Monthly Cost
          </button>

        </section>

        {calculated && (
          <>

            <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-8">

              <div className="flex flex-wrap justify-between items-center gap-3 mb-7">
                <div>
                  <h3 className="text-2xl font-bold">
                    Cloud Cost Comparison
                  </h3>
                  <p className="text-slate-500 mt-1">
                    Monthly cost breakdown for all five models.
                  </p>
                </div>

                <span className="bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-semibold">
                  INR / Month
                </span>
              </div>

              <div className="bg-green-50 border border-green-200 p-5 rounded-xl mb-7 flex items-center gap-4">
                <CheckCircle className="text-green-600" size={30} />
                <div>
                  <p className="text-green-700 font-semibold">
                    Most Economical Option
                  </p>
                  <h4 className="text-xl font-bold text-green-800">
                    {costs.find((item) => item.cost === lowestCost)?.name}
                    {" - "}
                    {formatPrice(lowestCost)}
                  </h4>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {costs.map((item) => {
                  const Icon = item.icon;
                  const isBest = item.cost === lowestCost;

                  return (
                    <div
                      key={item.name}
                      className={`border rounded-2xl p-5 ${
                        isBest
                          ? "border-green-400 bg-green-50"
                          : "border-slate-200 bg-white"
                      }`}
                    >

                      <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-3">
                          <div className="bg-violet-100 p-3 rounded-xl">
                            <Icon className="text-violet-600" size={23} />
                          </div>

                          <div>
                            <h4 className="font-bold text-lg">
                              {item.name}
                            </h4>
                            <p className="text-slate-500 text-xs">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        {isBest && (
                          <span className="text-green-700 text-xs font-bold bg-green-100 px-3 py-1 rounded-full">
                            BEST VALUE
                          </span>
                        )}
                      </div>

                      <h3 className="text-3xl font-bold">
                        {formatPrice(item.cost)}
                      </h3>

                      <p className="text-slate-500 text-sm mt-1">
                        Estimated monthly cost
                      </p>

                      <div className="mt-5 space-y-2 text-sm">

                        <div className="flex justify-between">
                          <span className="text-slate-600">Compute</span>
                          <strong>{formatPrice(item.compute)}</strong>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-slate-600">Storage</span>
                          <strong>{formatPrice(item.storage)}</strong>
                        </div>

                        <div className="flex justify-between">
                          <span className="text-slate-600">Data Transfer</span>
                          <strong>{formatPrice(item.transfer)}</strong>
                        </div>

                        {item.instances !== null && (
                          <div className="flex justify-between">
                            <span className="text-slate-600">
                              Required Instances
                            </span>
                            <strong>{item.instances}</strong>
                          </div>
                        )}

                      </div>

                      <div className="w-full bg-slate-100 h-2 rounded-full mt-5 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-violet-500 to-blue-500 h-2 rounded-full"
                          style={{
                            width: `${(item.cost / highestCost) * 100}%`,
                          }}
                        />
                      </div>

                    </div>
                  );
                })}

              </div>

            </section>

            <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-8">

              <h3 className="text-xl font-bold mb-5">
                Detailed Cost Comparison
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">

                  <thead>
                    <tr className="bg-violet-50 text-slate-700">
                      <th className="p-3">Service Model</th>
                      <th className="p-3">Compute</th>
                      <th className="p-3">Storage</th>
                      <th className="p-3">Transfer</th>
                      <th className="p-3">Total</th>
                    </tr>
                  </thead>

                  <tbody>
                    {costs.map((item) => (
                      <tr key={item.name} className="border-b border-slate-100">
                        <td className="p-3 font-semibold">{item.name}</td>
                        <td className="p-3">{formatPrice(item.compute)}</td>
                        <td className="p-3">{formatPrice(item.storage)}</td>
                        <td className="p-3">{formatPrice(item.transfer)}</td>
                        <td className="p-3 font-bold text-violet-700">
                          {formatPrice(item.cost)}
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>

            </section>

            {/* Break-Even Analysis */}
            <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-8">

              <h3 className="text-2xl font-bold">
                Break-Even Analysis
              </h3>

              <p className="text-slate-500 mt-2 mb-6">
                Compare cumulative infrastructure costs over 36 months.
              </p>

              <div className="overflow-x-auto">
                <svg
                  viewBox="0 0 800 390"
                  className="w-full min-w-[600px]"
                  role="img"
                  aria-label="36 month cumulative cost comparison chart"
                >

                  {[0, 1, 2, 3, 4].map((i) => (
                    <g key={i}>
                      <line
                        x1="75"
                        y1={320 - i * 65}
                        x2="760"
                        y2={320 - i * 65}
                        stroke="#e2e8f0"
                        strokeDasharray="5 5"
                      />
                      <text
                        x="65"
                        y={325 - i * 65}
                        textAnchor="end"
                        fontSize="11"
                        fill="#64748b"
                      >
                        {Math.round((chartMaximum * i) / 4 / 1000)}k
                      </text>
                    </g>
                  ))}

                  {[0, 6, 12, 18, 24, 30, 36].map((month) => (
                    <text
                      key={month}
                      x={75 + (month / 36) * 685}
                      y="345"
                      textAnchor="middle"
                      fontSize="11"
                      fill="#64748b"
                    >
                      {month}
                    </text>
                  ))}

                  {[
                    { key: "iaas", color: "#2563eb" },
                    { key: "reserved", color: "#16a34a" },
                    { key: "paas", color: "#9333ea" },
                    { key: "onPremise", color: "#ea580c" },
                  ].map((line) => {
                    const points = breakEvenData.map((d, i) => {
                      const x = 75 + ((i + 1) / 36) * 685;
                      const y =
                        320 - (d[line.key] / (chartMaximum || 1)) * 260;

                      return `${x},${y}`;
                    }).join(" ");

                    return (
                      <polyline
                        key={line.key}
                        points={points}
                        fill="none"
                        stroke={line.color}
                        strokeWidth="3"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      />
                    );
                  })}

                  <text
                    x="400"
                    y="380"
                    textAnchor="middle"
                    fontSize="13"
                    fill="#475569"
                  >
                    Months
                  </text>

                  <text
                    x="15"
                    y="190"
                    transform="rotate(-90 15 190)"
                    textAnchor="middle"
                    fontSize="13"
                    fill="#475569"
                  >
                    Cumulative Cost (₹)
                  </text>

                </svg>
              </div>

              <div className="flex flex-wrap gap-5 text-sm mt-4">

                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-blue-600" />
                  On-demand IaaS
                </span>

                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-green-600" />
                  Reserved IaaS
                </span>

                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-purple-600" />
                  PaaS
                </span>

                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-orange-600" />
                  On-Premise
                </span>

              </div>

              <div className="mt-6 bg-violet-50 border border-violet-100 rounded-xl p-4">

                <h4 className="font-bold text-violet-900">
                  Break-Even Insight
                </h4>

                <p className="text-sm text-violet-800 mt-2">
                  The chart compares the initial on-premise server
                  purchase and its monthly maintenance with recurring
                  cloud costs over 36 months.
                </p>

                <p className="text-sm text-violet-800 mt-2">
                  When the orange line falls below a cloud model's
                  line, on-premise becomes less expensive than that
                  cloud model over the remaining comparison period.
                </p>

              </div>

            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

              <div className="bg-blue-50 p-5 rounded-xl">
                <p className="text-blue-700 text-sm font-medium">
                  Lowest Monthly Cost
                </p>
                <h3 className="text-2xl font-bold text-blue-900 mt-2">
                  {formatPrice(lowestCost)}
                </h3>
              </div>

              <div className="bg-purple-50 p-5 rounded-xl">
                <p className="text-purple-700 text-sm font-medium">
                  Highest Monthly Cost
                </p>
                <h3 className="text-2xl font-bold text-purple-900 mt-2">
                  {formatPrice(highestCost)}
                </h3>
              </div>

            </section>

          </>
        )}

        {!calculated && (
          <div className="bg-white rounded-2xl shadow-sm p-8 text-center">
            <Server className="mx-auto text-violet-500" size={45} />
            <h3 className="text-xl font-bold mt-4">
              Ready to Compare Cloud Costs
            </h3>
            <p className="text-slate-500 mt-2">
              Enter workload details and calculate all five service models.
            </p>
          </div>
        )}

        <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
          <strong>Pricing basis:</strong> ABES hackathon rate card.
          IaaS and PaaS use 720 billing hours/month. Reserved IaaS
          receives a 40% compute discount. Storage and data transfer
          are added separately to every model. On-premise server
          purchase is amortised over 36 months with monthly maintenance.
        </div>

        <footer className="text-center text-slate-500 text-sm mt-10">
          CloudPilot © 2026 | ABES Engineering College
        </footer>

      </main>
    </div>
  );
}
