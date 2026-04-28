"use client";

import { useState } from "react";

export default function ProposalWriter() {
  const [jobDescription, setJobDescription] = useState("");
  const [freelancerBio, setFreelancerBio] = useState("");
  const [proposal, setProposal] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    if (!jobDescription.trim()) return;
    setLoading(true);
    setProposal("");
    try {
      const res = await fetch("/api/proposal-writer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription, freelancerBio }),
      });
      const data = await res.json();
      setProposal(data.proposal ?? data.error ?? "Something went wrong.");
    } catch {
      setProposal("Failed to connect to the AI service.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-white">
      <div className="mb-8">
        <span className="text-3xl">✍️</span>
        <h1 className="mt-2 text-3xl font-bold">Proposal Writer</h1>
        <p className="mt-2 text-gray-400">
          Paste a job description and your bio — get a tailored proposal ready
          to send.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-300">
            Job Description <span className="text-red-400">*</span>
          </label>
          <textarea
            rows={6}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the job posting or project description here..."
            className="w-full rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white placeholder-gray-600 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-gray-300">
            Your Bio / Skills (optional)
          </label>
          <textarea
            rows={3}
            value={freelancerBio}
            onChange={(e) => setFreelancerBio(e.target.value)}
            placeholder="Briefly describe your experience and relevant skills..."
            className="w-full rounded-xl border border-white/10 bg-gray-900 px-4 py-3 text-sm text-white placeholder-gray-600 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading || !jobDescription.trim()}
          className="w-full rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Generating proposal..." : "Generate Proposal"}
        </button>
      </div>

      {proposal && (
        <div className="mt-8 rounded-xl border border-white/10 bg-gray-900 p-6">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-400">
            Generated Proposal
          </h2>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-gray-200">
            {proposal}
          </p>
          <button
            onClick={() => navigator.clipboard.writeText(proposal)}
            className="mt-4 rounded-lg border border-white/10 px-4 py-2 text-xs text-gray-400 transition hover:border-white/20 hover:text-white"
          >
            Copy to clipboard
          </button>
        </div>
      )}
    </main>
  );
}
