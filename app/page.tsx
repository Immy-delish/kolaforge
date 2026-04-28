import Link from "next/link";

const tools = [
  {
    href: "/proposal-writer",
    title: "Proposal Writer",
    description:
      "Paste a job description and get a tailored, professional proposal in seconds.",
    icon: "✍️",
    color: "from-violet-500 to-purple-600",
  },
  {
    href: "/brief-analyzer",
    title: "Brief Analyzer",
    description:
      "Turn a rough client idea into a scoped project with tasks, timeline, and budget estimate.",
    icon: "🔍",
    color: "from-blue-500 to-cyan-600",
  },
  {
    href: "/skill-gap",
    title: "Skill-Gap Identifier",
    description:
      "Compare your profile against a job posting and see exactly what skills you need to land it.",
    icon: "📊",
    color: "from-emerald-500 to-teal-600",
  },
  {
    href: "/earnings-forecast",
    title: "Earnings Forecaster",
    description:
      "Input your skills, rate, and market to get a realistic monthly income projection.",
    icon: "💰",
    color: "from-orange-500 to-amber-600",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Hero */}
      <section className="flex flex-col items-center justify-center px-6 py-24 text-center">
        <span className="mb-4 rounded-full bg-violet-500/10 px-4 py-1.5 text-sm font-medium text-violet-400 ring-1 ring-violet-500/20">
          Kolaborate Build Challenge 2026
        </span>
        <h1 className="mt-4 max-w-3xl text-5xl font-bold tracking-tight text-white sm:text-6xl">
          Your AI-powered{" "}
          <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
            freelance toolkit
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-gray-400">
          KolaForge combines four intelligent tools to help freelancers win more
          work, scope projects accurately, close skill gaps, and forecast their
          earnings — all in one place.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/proposal-writer"
            className="rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-violet-500"
          >
            Get Started
          </Link>
          <a
            href="https://github.com/Immy-delish/kolaforge"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-gray-300 transition hover:border-white/30 hover:text-white"
          >
            View on GitHub
          </a>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="mb-10 text-center text-2xl font-semibold text-gray-200">
          Four tools. One platform.
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group relative overflow-hidden rounded-2xl border border-white/5 bg-gray-900 p-6 transition hover:border-white/10 hover:bg-gray-800"
            >
              <div
                className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${tool.color} text-2xl shadow-lg`}
              >
                {tool.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                {tool.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                {tool.description}
              </p>
              <span className="mt-4 inline-block text-xs font-medium text-violet-400 transition group-hover:text-violet-300">
                Try it →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center text-sm text-gray-600">
        Built for the Kolaborate Build Challenge · KolaForge 2026
      </footer>
    </main>
  );
}
