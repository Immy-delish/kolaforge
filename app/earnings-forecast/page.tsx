"use client";

import { useState } from "react";

interface ForecastResult {
  monthlyLow: number;
  monthlyHigh: number;
  annualLow: number;
  annualHigh: number;
  insights: string[];
  tips: string[];
}

export default function EarningsForecast() {
  const [skills, setSkills] = useState("");
  const [hourlyRate, setHourlyRate] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState("");
  const [market, setMarket] = useState("global");
  const [result, setResult] = useState<ForecastResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleForecast() {
    if (!skills.trim() || !hourlyRate || !hoursPerWeek) return;
    setLoading(true);
    setResult(null);
    setError("");
    try {
      const res = await fetch("/api/earnings-forecast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skills, hourlyRate, hoursPerWeek, market }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch {
      setError("Failed to connect to the AI service.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-white">
      <div className="mb-8">
        <span className="text-3xl">💰</span>
        <h1 className="mt-2 text-3xl font-bold">Earnings Forecaster</h1>
        <p className="mt-2 text-gray-400">
          Get a realistic income projection based on your skills, rate, and
          target market.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-300">
            Your Skills <span className="text-red-400">*</span>
          </label>
          <textarea
            rows={3}
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="e.g. React, Node.js, UI/UX design, copywriting..."
            className="w-full rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-300">
              Hourly Rate (USD) <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              min="1"
              value={hourlyRate}
              onChange={(e) => setHourlyRate(e.target.value)}
              placeholder="e.g. 50"
              className="w-full rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-300">
              Hours / Week <span className="text-red-400">*</span>
            </label>
            <input
              type="number"
              min="1"
              max="80"
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(e.target.value)}
              placeholder="e.g. 30"
              className="w-full rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white placeholder-gray-600 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-300">
              Target Market
            </label>
            <select
              value={market}
              onChange={(e) => setMarket(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
            >
              <option value="global">Global</option>
              <option value="us">United States</option>
              <option value="europe">Europe</option>
              <option value="africa">Africa</option>
              <option value="asia">Asia</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleForecast}
          disabled={loading || !skills.trim() || !hourlyRate || !hoursPerWeek}
          className="w-full rounded-xl bg-orange-600 py-3 text-sm font-semibold text-white transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Forecasting..." : "Forecast My Earnings"}
        </button>
      </div>

      {error && (
        <p className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-8 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-amber-500/5 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                Monthly Estimate
              </p>
              <p className="mt-2 text-3xl font-bold text-white">
                ${result.monthlyLow.toLocaleString()} –{" "}
                ${result.monthlyHigh.toLocaleString()}
              </p>
            </div>
            <div className="rounded-xl border border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-yellow-500/5 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                Annual Estimate
              </p>
              <p className="mt-2 text-3xl font-bold text-white">
                ${result.annualLow.toLocaleString()} –{" "}
                ${result.annualHigh.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-gray-900 p-5">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-orange-400">
              Market Insights
            </h2>
            <ul className="space-y-2">
              {result.insights.map((insight, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="mt-0.5 text-orange-400">•</span> {insight}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-gray-900 p-5">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-amber-400">
              Tips to Earn More
            </h2>
            <ul className="space-y-2">
              {result.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="mt-0.5 text-amber-400">→</span> {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </main>
  );
}
