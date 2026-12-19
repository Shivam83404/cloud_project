
import Link from "next/link";
import {
  Cloud,
  Target,
  Lightbulb,
  Calculator,
  Activity,
  Server,
  Code2,
  GraduationCap,
  ArrowLeft,
  CheckCircle,
  Zap,
} from "lucide-react";

const features = [
  {
    icon: Cloud,
    title: "Cloud Service Advisor",
    description:
      "Recommends suitable cloud service and deployment models based on workload requirements.",
    color: "bg-violet-100 text-violet-600",
  },
  {
    icon: Calculator,
    title: "Monthly Cost Calculator",
    description:
      "Compares estimated monthly costs of IaaS, Reserved IaaS, PaaS and SaaS.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Activity,
    title: "Auto Scaling Simulator",
    description:
      "Simulates workload traffic over 24 hours and estimates the required instances.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Server,
    title: "Cloud Configuration",
    description:
      "Allows users to configure cloud provider, region, instance limits and system preferences.",
    color: "bg-orange-100 text-orange-600",
  },
];

const technologies = [
  "Next.js",
  "React.js",
  "JavaScript",
  "Tailwind CSS",
  "Lucide React",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EDE7FF] via-[#E9E4FF] to-[#E0EDFF] text-slate-900">

      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-violet-600 to-purple-600 p-2 rounded-xl">
              <Cloud className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold">
              Cloud<span className="text-violet-600">Pilot</span>
            </h1>
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-slate-600 hover:text-violet-600 font-medium"
          >
            <ArrowLeft size={18} />
            Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-10 md:py-14">

        {/* Hero */}
        <section className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-violet-100 text-violet-700 px-4 py-2 rounded-full text-sm font-semibold mb-5">
            <Cloud size={17} />
            Cloud Computing Project
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold">
            About <span className="text-violet-600">CloudPilot</span>
          </h2>

          <p className="max-w-3xl mx-auto text-slate-600 text-lg mt-5 leading-relaxed">
            CloudPilot is a cloud workload management and optimization
            platform designed to help users make smarter cloud computing
            decisions through workload analysis, cost estimation and
            auto-scaling simulation.
          </p>
        </section>

        {/* Introduction */}
        <section className="bg-white rounded-3xl shadow-sm p-7 md:p-10 mb-8">
          <div className="flex items-center gap-3 mb-5">
            <Lightbulb className="text-violet-600" size={30} />
            <h3 className="text-2xl font-bold">Project Introduction</h3>
          </div>

          <p className="text-slate-600 leading-8">
            Managing cloud resources efficiently is important for
            organizations because improper resource allocation can lead
            to unnecessary expenses and poor application performance.
            CloudPilot provides a simple dashboard where users can enter
            workload requirements, compare cloud service costs and
            simulate infrastructure scaling.
          </p>
        </section>

        {/* Objectives */}
        <section className="bg-white rounded-3xl shadow-sm p-7 md:p-10 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Target className="text-green-600" size={30} />
            <h3 className="text-2xl font-bold">Project Objectives</h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {[
              "Recommend suitable cloud service models.",
              "Estimate monthly cloud infrastructure costs.",
              "Simulate workload traffic and auto scaling.",
              "Improve cloud resource utilization.",
              "Help users understand cloud deployment choices.",
              "Provide a simple and user-friendly dashboard.",
            ].map((item, index) => (
              <div key={index} className="flex gap-3 items-start">
                <CheckCircle
                  className="text-green-500 shrink-0 mt-1"
                  size={20}
                />
                <p className="text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section className="mb-8">
          <h3 className="text-2xl font-bold mb-6">
            Key Features
          </h3>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="bg-white rounded-2xl p-7 shadow-sm border border-white hover:-translate-y-1 hover:shadow-lg transition duration-300"
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${feature.color}`}>
                    <Icon size={28} />
                  </div>

                  <h4 className="text-xl font-bold mt-5">
                    {feature.title}
                  </h4>

                  <p className="text-slate-500 mt-3 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Technologies */}
        <section className="bg-white rounded-3xl shadow-sm p-7 md:p-10 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Code2 className="text-blue-600" size={30} />
            <h3 className="text-2xl font-bold">Technologies Used</h3>
          </div>

          <div className="flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="bg-violet-50 border border-violet-100 text-violet-700 px-5 py-3 rounded-xl font-semibold"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>

        {/* Academic Information */}
        <section className="bg-gradient-to-r from-violet-700 to-purple-700 text-white rounded-3xl p-8 md:p-10">
          <div className="flex items-center gap-3 mb-5">
            <GraduationCap size={32} />
            <h3 className="text-2xl font-bold">
              Academic Project
            </h3>
          </div>

          <p className="text-violet-100 leading-relaxed">
            Developed as an academic Cloud Computing project at
            ABES Engineering College. The project demonstrates
            cloud service selection, cost estimation and workload
            scaling concepts through an interactive web application.
          </p>

          <div className="flex items-center gap-2 mt-6 text-sm font-semibold">
            <Zap size={18} />
            Smart Cloud Decisions with CloudPilot
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-slate-500 text-sm mt-12">
          CloudPilot © 2026 | ABES Engineering College
        </footer>

      </main>
    </div>
  );
}
