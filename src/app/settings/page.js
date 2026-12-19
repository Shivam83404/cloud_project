
"use client";

import { useEffect, useState } from "react";
import {
  Cloud, Settings, ArrowLeft, Server, MapPin,
  Bell, Zap, Save, RotateCcw, CheckCircle,
} from "lucide-react";

const defaultSettings = {
  provider: "AWS",
  region: "Asia Pacific (Mumbai)",
  utilization: "70",
  minInstances: "1",
  maxInstances: "10",
  autoScaling: true,
  notifications: true,
};

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-100";

const visibleStyle = {
  color: "#111827",
  WebkitTextFillColor: "#111827",
  backgroundColor: "#ffffff",
  opacity: 1,
};

export default function SettingsPage() {
  const [settings, setSettings] = useState(defaultSettings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cloudpilot-settings");

      if (stored) {
        const parsed = JSON.parse(stored);

        setSettings({
          ...defaultSettings,
          ...parsed,
          provider: parsed.provider || defaultSettings.provider,
          region: parsed.region || defaultSettings.region,
          minInstances: parsed.minInstances || defaultSettings.minInstances,
          maxInstances: parsed.maxInstances || defaultSettings.maxInstances,
          utilization: parsed.utilization || defaultSettings.utilization,
        });
      }
    } catch {
      localStorage.removeItem("cloudpilot-settings");
    }
  }, []);

  const updateSetting = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
    setSaved(false);
  };

  const handleSave = () => {
    const min = Number(settings.minInstances);
    const max = Number(settings.maxInstances);
    const utilization = Number(settings.utilization);

    if (
      !Number.isInteger(min) ||
      !Number.isInteger(max) ||
      min < 1 ||
      max < min ||
      max > 100 ||
      !Number.isFinite(utilization) ||
      utilization < 1 ||
      utilization > 100
    ) {
      alert("Please enter valid configuration values.");
      return;
    }

    localStorage.setItem(
      "cloudpilot-settings",
      JSON.stringify(settings)
    );

    setSaved(true);
  };

  const handleReset = () => {
    setSettings(defaultSettings);
    localStorage.removeItem("cloudpilot-settings");
    setSaved(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EDE7FF] via-[#E9E4FF] to-[#E0EDFF] text-slate-900">

      {/* Navbar */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center shadow-sm">
        <a href="/" className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-violet-600 to-purple-600 p-2 rounded-xl">
            <Cloud className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold">
            Cloud<span className="text-violet-600">Pilot</span>
          </h1>
        </a>

        <a href="/" className="flex items-center gap-2 text-slate-600 hover:text-violet-600 font-medium">
          <ArrowLeft size={18} />
          Dashboard
        </a>
      </header>

      <main className="max-w-5xl mx-auto p-5 md:p-10">

        {/* Heading */}
        <div className="flex items-center gap-4 mb-8">
          <div className="bg-orange-100 p-3 rounded-xl">
            <Settings className="text-orange-600" size={30} />
          </div>
          <div>
            <h2 className="text-3xl font-bold">Cloud Configuration</h2>
            <p className="text-slate-500 mt-1">
              Manage your cloud system preferences and settings.
            </p>
          </div>
        </div>

        {/* Cloud Provider */}
        <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Cloud className="text-violet-600" size={25} />
            <div>
              <h3 className="text-xl font-bold">Cloud Provider Settings</h3>
              <p className="text-sm text-slate-500">
                Select your preferred cloud provider and region.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block font-semibold text-sm mb-2">
                Cloud Provider
              </label>
              <select
                value={settings.provider}
                onChange={(e) => updateSetting("provider", e.target.value)}
                className={inputClass}
                style={visibleStyle}
              >
                <option value="AWS">Amazon Web Services (AWS)</option>
                <option value="Azure">Microsoft Azure</option>
                <option value="Google Cloud">Google Cloud Platform</option>
                <option value="IBM Cloud">IBM Cloud</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-sm mb-2">
                Cloud Region
              </label>
              <select
                value={settings.region}
                onChange={(e) => updateSetting("region", e.target.value)}
                className={inputClass}
                style={visibleStyle}
              >
                <option>Asia Pacific (Mumbai)</option>
                <option>Asia Pacific (Singapore)</option>
                <option>US East (N. Virginia)</option>
                <option>Europe (Frankfurt)</option>
                <option>Asia Pacific (Tokyo)</option>
              </select>
            </div>
          </div>
        </section>

        {/* Infrastructure */}
        <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Server className="text-purple-600" size={25} />
            <div>
              <h3 className="text-xl font-bold">Infrastructure Settings</h3>
              <p className="text-sm text-slate-500">
                Configure instance limits and utilisation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block font-semibold text-sm mb-2">
                Minimum Instances
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={settings.minInstances}
                onChange={(e) =>
                  updateSetting("minInstances", e.target.value.replace(/\D/g, ""))
                }
                className={inputClass}
                style={visibleStyle}
                placeholder="Enter minimum instances"
              />
            </div>

            <div>
              <label className="block font-semibold text-sm mb-2">
                Maximum Instances
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={settings.maxInstances}
                onChange={(e) =>
                  updateSetting("maxInstances", e.target.value.replace(/\D/g, ""))
                }
                className={inputClass}
                style={visibleStyle}
                placeholder="Enter maximum instances"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-semibold text-sm mb-3">
                Target Utilisation: {settings.utilization}%
              </label>

              <input
                type="range"
                min="10"
                max="100"
                step="5"
                value={settings.utilization}
                onChange={(e) => updateSetting("utilization", e.target.value)}
                className="w-full accent-violet-600"
              />

              <div className="flex justify-between text-xs text-slate-500 mt-2">
                <span>10%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        </section>

        {/* Preferences */}
        <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="text-orange-500" size={25} />
            <div>
              <h3 className="text-xl font-bold">System Preferences</h3>
              <p className="text-sm text-slate-500">
                Control automation and notifications.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 py-4 border-b border-slate-100">
            <div className="flex gap-3 items-center">
              <div className="bg-purple-100 p-3 rounded-xl">
                <Zap className="text-purple-600" size={22} />
              </div>
              <div>
                <p className="font-semibold">Enable Auto Scaling</p>
                <p className="text-sm text-slate-500">
                  Automatically adjust simulated instances.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => updateSetting("autoScaling", !settings.autoScaling)}
              className={`w-14 h-7 rounded-full p-1 transition ${
                settings.autoScaling ? "bg-violet-600" : "bg-slate-300"
              }`}
            >
              <span className={`block w-5 h-5 bg-white rounded-full transition ${
                settings.autoScaling ? "translate-x-7" : ""
              }`} />
            </button>
          </div>

          <div className="flex items-center justify-between gap-4 py-4">
            <div className="flex gap-3 items-center">
              <div className="bg-blue-100 p-3 rounded-xl">
                <Bell className="text-blue-600" size={22} />
              </div>
              <div>
                <p className="font-semibold">Email Notifications</p>
                <p className="text-sm text-slate-500">
                  Receive alerts about cloud workload changes.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => updateSetting("notifications", !settings.notifications)}
              className={`w-14 h-7 rounded-full p-1 transition ${
                settings.notifications ? "bg-violet-600" : "bg-slate-300"
              }`}
            >
              <span className={`block w-5 h-5 bg-white rounded-full transition ${
                settings.notifications ? "translate-x-7" : ""
              }`} />
            </button>
          </div>
        </section>

        {/* Summary */}
        <section className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <MapPin className="text-green-600" size={24} />
            <h3 className="text-xl font-bold">Current Configuration Summary</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-violet-50 p-4 rounded-xl">
              <p className="text-sm text-slate-500">Provider</p>
              <p className="font-bold mt-1 text-slate-900">{settings.provider}</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl">
              <p className="text-sm text-slate-500">Region</p>
              <p className="font-bold mt-1 text-sm text-slate-900">{settings.region}</p>
            </div>

            <div className="bg-purple-50 p-4 rounded-xl">
              <p className="text-sm text-slate-500">Utilisation</p>
              <p className="font-bold mt-1 text-slate-900">{settings.utilization}%</p>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleSave}
            className="bg-gradient-to-r from-violet-600 to-purple-600 text-white px-7 py-3 rounded-xl font-semibold hover:shadow-lg transition"
          >
            <Save className="inline mr-2" size={18} />
            Save Settings
          </button>

          <button
            onClick={handleReset}
            className="bg-white border border-slate-200 text-slate-700 px-7 py-3 rounded-xl font-semibold hover:bg-slate-50 transition"
          >
            <RotateCcw className="inline mr-2" size={18} />
            Reset Settings
          </button>
        </div>

        {saved && (
          <div className="mt-5 flex items-center gap-3 bg-green-50 border border-green-200 text-green-800 p-4 rounded-xl">
            <CheckCircle size={22} />
            <span className="font-medium">Settings saved successfully!</span>
          </div>
        )}

        <footer className="text-center text-slate-500 text-sm mt-12">
          CloudPilot © 2026 | ABES Engineering College
        </footer>

      </main>
    </div>
  );
}
