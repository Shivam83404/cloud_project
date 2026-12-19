
"use client";

import {
  Cloud,
  LayoutDashboard,
  Calculator,
  Activity,
  Settings,
  Server,
  Wallet,
  Users,
  Zap,
  BookOpen,
} from "lucide-react";

const stats = [
  {
    title: "Monthly Cloud Cost",
    value: "₹12,450",
    detail: "Estimated monthly spending",
    icon: Wallet,
  },
  {
    title: "Active Instances",
    value: "08",
    detail: "Simulated VM instances",
    icon: Server,
  },
  {
    title: "Total Users",
    value: "800",
    detail: "Expected workload",
    icon: Users,
  },
  {
    title: "Cloud Efficiency",
    value: "70%",
    detail: "Target utilisation",
    icon: Activity,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 p-6 hidden md:block">

        <div className="flex items-center gap-3 mb-12">
          <Cloud className="text-blue-400" size={32} />
          <h1 className="text-2xl font-bold">CloudWise</h1>
        </div>

        <nav className="space-y-3">

          <a
            href="/"
            className="flex gap-3 items-center bg-blue-600 p-3 rounded-xl"
          >
            <LayoutDashboard size={20} />
            Dashboard
          </a>

          <a
            href="/workload"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <Cloud size={20} />
            Cloud Advisor
          </a>

          <a
            href="/cost"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <Calculator size={20} />
            Cost Calculator
          </a>

          <a
            href="/scaling"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <Activity size={20} />
            Auto Scaling
          </a>

          <a
            href="/settings"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <Settings size={20} />
            Settings
          </a>

          <a
            href="/about"
            className="flex gap-3 items-center p-3 text-slate-300 hover:bg-slate-800 rounded-xl transition"
          >
            <BookOpen size={20} />
            About Project
          </a>

        </nav>

        <div className="mt-16 bg-slate-800 p-4 rounded-xl">
          <Zap className="text-yellow-400 mb-2" />
          <p className="font-semibold">Cloud Intelligence</p>
          <p className="text-sm text-slate-400 mt-2">
            Make smarter cloud decisions.
          </p>
        </div>

      </aside>

      {/* Main Dashboard */}
      <main className="flex-1 p-6 md:p-10">

        {/* Header */}
        <header className="flex justify-between items-center mb-10">

          <div>
            <p className="text-slate-400 text-sm">
              ABES Cloud Computing Project
            </p>

            <h2 className="text-3xl font-bold mt-2">
              Cloud Dashboard
            </h2>

            <p className="text-slate-400 mt-2">
              Manage and analyse your cloud workload.
            </p>
          </div>

          <div className="bg-slate-800 px-4 py-3 rounded-xl text-sm">
            <span className="text-green-400">●</span> System Online
          </div>

        </header>

        {/* Statistics Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-slate-900 border border-slate-800 p-6 rounded-2xl"
              >

                <div className="flex justify-between items-center">
                  <p className="text-slate-400">{item.title}</p>
                  <Icon className="text-blue-400" />
                </div>

                <h3 className="text-3xl font-bold mt-5">
                  {item.value}
                </h3>

                <p className="text-slate-500 text-sm mt-2">
                  {item.detail}
                </p>

              </div>
            );
          })}

        </section>

        {/* Dashboard Features */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

          {/* Cloud Advisor */}
          <a
            href="/workload"
            className="block bg-slate-900 border border-slate-800 p-7 rounded-2xl hover:border-blue-500 hover:-translate-y-1 transition duration-300"
          >
            <Cloud className="text-blue-400 mb-4" size={35} />

            <h3 className="text-xl font-bold">
              Cloud Service Advisor
            </h3>

            <p className="text-slate-400 mt-3">
              Find the best cloud service and deployment model
              according to your workload.
            </p>

            <p className="text-blue-400 mt-5 font-medium">
              IaaS · PaaS · SaaS
            </p>
          </a>

          {/* Cost Calculator */}
          <a
            href="/cost"
            className="block bg-slate-900 border border-slate-800 p-7 rounded-2xl hover:border-green-500 hover:-translate-y-1 transition duration-300"
          >
            <Wallet className="text-green-400 mb-4" size={35} />

            <h3 className="text-xl font-bold">
              Monthly Cost Calculator
            </h3>

            <p className="text-slate-400 mt-3">
              Compare IaaS, reserved IaaS, PaaS, SaaS
              and on-premise costs.
            </p>

            <p className="text-green-400 mt-5 font-medium">
              ABES Cloud Rate Card
            </p>
          </a>

          {/* Auto Scaling */}
          <a
            href="/scaling"
            className="block bg-slate-900 border border-slate-800 p-7 rounded-2xl hover:border-purple-500 hover:-translate-y-1 transition duration-300"
          >
            <Activity className="text-purple-400 mb-4" size={35} />

            <h3 className="text-xl font-bold">
              Auto Scaling Simulator
            </h3>

            <p className="text-slate-400 mt-3">
              Simulate workload changes over 24 hours
              and calculate required instances.
            </p>

            <p className="text-purple-400 mt-5 font-medium">
              24 Hour Simulation
            </p>
          </a>

          {/* Settings */}
          <a
            href="/settings"
            className="block bg-slate-900 border border-slate-800 p-7 rounded-2xl hover:border-orange-500 hover:-translate-y-1 transition duration-300"
          >
            <Settings className="text-orange-400 mb-4" size={35} />

            <h3 className="text-xl font-bold">
              Cloud Configuration
            </h3>

            <p className="text-slate-400 mt-3">
              Configure workload settings and cloud
              system parameters.
            </p>

            <p className="text-orange-400 mt-5 font-medium">
              70% Target Utilisation
            </p>
          </a>

          {/* About Project */}
          <a
            href="/about"
            className="block bg-slate-900 border border-slate-800 p-7 rounded-2xl hover:border-pink-500 hover:-translate-y-1 transition duration-300"
          >
            <BookOpen className="text-pink-400 mb-4" size={35} />

            <h3 className="text-xl font-bold">
              About CloudPilot
            </h3>

            <p className="text-slate-400 mt-3">
              Explore project introduction, objectives,
              key features and technologies used.
            </p>

            <p className="text-pink-400 mt-5 font-medium">
              Project Overview
            </p>
          </a>

        </section>

        {/* Footer */}
        <footer className="text-center text-slate-500 mt-12 text-sm">
          CloudWise © 2026 | ABES Engineering College
        </footer>

      </main>
    </div>
  );
}
