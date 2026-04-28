"use client";

import { useState } from "react";

interface SkillGapResult {
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  recommendations: string[];
}

export default function SkillGap() {
  const [profile, setProfile] = useState("");
  const [jobPosting, setJobPosting] = useState("");
  const [result, setResult] = useState<SkillGapResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (!profile.trim() || !jobPosting.trim()) return;
    setLoading(true);
    setResult(null);
    setError("");
    try {
      const res = await fetch("/api/skill-gap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, jobPosting }),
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
        <span className="text-3xl">📊</span>
        <h1 className="mt-2 text-3xl font-bold">Skill-Gap Identifier</h1>
        <p className="mt-2 text-gray-400">
          Compare your profile against a job posting and see exactly what you
          need to land it.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-300">
            Your Profile / CV Summary <span className="text-red-400">*</span>
          </label>
          <textarea
            rows={5}
            value={profile}
            onChange={(e) => setProfile(e.target.value)}
            placeholder="List your skills, experience, and tools you know..."
            className="w-full rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white placeholder-gray-600 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-300">
            Job Posting <span className="text-red-400">*</span>
          </label>
          <textarea
            rows={5}
            value={jobPosting}
            onChange={(e) => setJobPosting(e.target.value)}
            placeholder="Paste the job description or requirements here..."
            className="w-full rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white placeholder-gray-600 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={loading || !profile.trim() || !jobPosting.trim()}
          className="w-full rounded-xl bg-emerald-600 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Identify Skill Gaps"}
        </button>
      </div>

      {error && (
        <p className="mt-6 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {error}
        </p>
      )}

      {result && (
        <div className="mt-8 space-y-4">
          {/* Match Score */}
          <div className="rounded-xl border border-white/10 bg-gray-900 p-5">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Match Score
            </h2>
            <div className="flex items-center gap-4">
              <div className="relative h-4 flex-1 overflow-hidden rounded-full bg-gray-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-700"
                  style={{ width: `${result.matchScore}%` }}
                />
              </div>
              <span className="text-2xl font-bold text-white">
                {result.matchScore}%
              </span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-gray-900 p-5">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Skills You Have ✓
              </h2>
              <ul className="space-y-1.5">
                {result.matchedSkills.map((skill, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <span className="text-emerald-400">✓</span> {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-white/10 bg-gray-900 p-5">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-red-400">
                Skills You Need ✗
              </h2>
              <ul className="space-y-1.5">
                {result.missingSkills.map((skill, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                    <span className="text-red-400">✗</span> {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-gray-900 p-5">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-amber-400">
              Recommendations
            </h2>
            <ul className="space-y-2">
              {result.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                  <span className="mt-0.5 text-amber-400">→</span> {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </main>
  );
}
