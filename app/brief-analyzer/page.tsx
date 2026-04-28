"use client";

import { useState } from "react";

interface BriefResult {
  summary: string;
  tasks: string[];
  timeline: string;
  budgetRange: string;
  risks: string[];
}

export default function BriefAnalyzer() {
  const [brief, setBrief] = useState("");
  const [result, setResult] = useState<BriefResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (!brief.trim()) return;
    setLoading(true);
    setResult(null);
    setError("");
    try {
      const res = await fetch("/api/brief-analyzer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief }),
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
        <span className="text-3xl">🔍</span>
        <h1 className="mt-2 text-3xl font-bold">Brief Analyzer</h1>
        <p className="mt-2 text-gray-400">
          Turn a rough client idea into a scoped project with tasks, timeline,
          and budget estimate.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-300">
            Project Brief <span className="text-red-400">*</span>
          </label>
          <textarea
            rows={6}
            value={brief}
            onChange={(e) => setBrief(e.target.value)}
            placeholder="Describe the project idea in your own words — as rough as you like..."
            className="w-full rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white placeholder-gray-600 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading || !brief.trim()}
          className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Analyzing brief..." : "Analyze Brief"}
        </button>
      </div>

      {error && (
        <p className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-8 space-y-4">
          <Card title="Summary" color="blue">
            <p className="text-sm leading-relaxed text-gray-300">
              {result.summary}
            </p>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card title="Estimated Timeline" color="blue">
              <p className="text-sm text-gray-300">{result.timeline}</p>
            </Card>
            <Card title="Budget Range" color="blue">
              <p className="text-sm text-gray-300">{result.budgetRange}</p>
            </Card>
          </div>

          <Card title="Suggested Tasks" color="blue">
            <ul className="space-y-1.5">
              {result.tasks.map((task, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="mt-0.5 text-blue-400">•</span>
                  {task}
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Potential Risks" color="blue">
            <ul className="space-y-1.5">
              {result.risks.map((risk, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="mt-0.5 text-amber-400">⚠</span>
                  {risk}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </main>
  );
}

function Card({
  title,
  color,
  children,
}: {
  title: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-gray-900 p-5">
      <h2
        className={`mb-3 text-xs font-semibold uppercase tracking-wider text-${color}-400`}
      >
        {title}
      </h2>
      {children}
    </div>
  );
}
