import Link from "next/link";
import { auth } from "@clerk/nextjs/server";

const messages = [
  {
    role: "You",
    content: "I want to move into a product strategy role, but my resume still reads too operational.",
  },
  {
    role: "EvoAura",
    content:
      "Lead with decision impact. Your strongest thread is turning ambiguous launches into repeatable playbooks.",
  },
  {
    role: "You",
    content: "What should I work on first this week?",
  },
  {
    role: "EvoAura",
    content:
      "Rewrite two project bullets around market context, tradeoffs, and measurable outcomes. Then rehearse one story for influence without authority.",
  },
];

const focusItems = [
  "Refine role-fit summary",
  "Practice launch tradeoff story",
  "Send 3 targeted outreach notes",
];

const matches = [
  { role: "Product Strategy Lead", fit: "94%", signal: "Strong narrative fit" },
  { role: "Growth Product Manager", fit: "88%", signal: "Needs metrics polish" },
  { role: "Founder Associate", fit: "81%", signal: "High pace match" },
];

export default async function DashboardPage() {
  await auth.protect();

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="aurora-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 md:px-8">
        <Link href="/" className="text-lg font-semibold tracking-[0.18em] text-ink">
          EVOAURA
        </Link>
        <nav className="flex items-center gap-3 text-sm font-semibold text-ink/70">
          <a href="#plan" className="hidden transition-colors hover:text-ink sm:inline">
            Plan
          </a>
          <a href="#coach" className="hidden transition-colors hover:text-ink sm:inline">
            Coach
          </a>
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-full border border-ink/20 bg-white/70 px-4 text-ink backdrop-blur transition-colors hover:bg-white"
          >
            Back
          </Link>
        </nav>
      </header>

      <main className="relative z-10 mx-auto grid w-full max-w-7xl gap-5 px-5 pb-8 md:px-8 lg:grid-cols-[15rem_1fr_20rem]">
        <aside className="rounded-3xl border border-white/70 bg-white/72 p-4 shadow-[0_25px_60px_-42px_rgba(20,20,20,.45)] backdrop-blur-xl lg:min-h-[calc(100vh-8rem)]">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
            Workspace
          </p>
          <div className="mt-5 space-y-2 text-sm font-semibold text-ink/72">
            <a className="flex rounded-2xl bg-ink px-4 py-3 text-white" href="#coach">
              Aura Coach
            </a>
            <a className="flex rounded-2xl px-4 py-3 transition-colors hover:bg-white/75" href="#plan">
              Weekly Plan
            </a>
            <a className="flex rounded-2xl px-4 py-3 transition-colors hover:bg-white/75" href="#matches">
              Role Matches
            </a>
          </div>

          <div className="mt-8 border-t border-ink/10 pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">
              Today
            </p>
            <p className="mt-2 font-display text-3xl text-ink">68%</p>
            <p className="mt-1 text-sm leading-6 text-ink/65">Momentum score</p>
          </div>
        </aside>

        <section
          id="coach"
          className="flex min-h-[42rem] flex-col overflow-hidden rounded-3xl border border-white/75 bg-white/78 shadow-[0_30px_80px_-44px_rgba(20,20,20,.5)] backdrop-blur-xl"
        >
          <div className="border-b border-ink/10 px-5 py-4 md:px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
              Live coaching thread
            </p>
            <h1 className="mt-2 font-display text-3xl leading-tight text-ink md:text-4xl">
              Career clarity dashboard
            </h1>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6 md:px-6" aria-label="Coaching messages">
            <div className="mx-auto flex max-w-3xl flex-col gap-4">
              {messages.map((message, index) => (
                <article
                  key={`${message.role}-${index}`}
                  className={`max-w-[85%] rounded-3xl px-5 py-4 shadow-[0_18px_42px_-32px_rgba(20,20,20,.55)] ${
                    message.role === "You"
                      ? "ml-auto bg-ink text-white"
                      : "border border-ink/10 bg-[#eef8f5] text-ink"
                  }`}
                >
                  <p
                    className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                      message.role === "You" ? "text-white/55" : "text-ink/50"
                    }`}
                  >
                    {message.role}
                  </p>
                  <p className="mt-2 text-sm leading-7">{message.content}</p>
                </article>
              ))}
            </div>
          </div>

          <form className="border-t border-ink/10 bg-white/65 p-4 md:p-5">
            <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row">
              <label className="sr-only" htmlFor="career-prompt">
                Ask EvoAura
              </label>
              <input
                id="career-prompt"
                type="text"
                placeholder="Ask about your next move..."
                className="h-12 min-w-0 flex-1 rounded-full border border-ink/15 bg-white px-5 text-sm text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-ink/40"
              />
              <button
                type="button"
                className="h-12 rounded-full bg-ink px-6 text-sm font-semibold tracking-wide text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-black"
              >
                Send
              </button>
            </div>
          </form>
        </section>

        <aside className="grid gap-5 lg:content-start">
          <section
            id="plan"
            className="rounded-3xl border border-white/70 bg-white/72 p-5 shadow-[0_25px_60px_-42px_rgba(20,20,20,.45)] backdrop-blur-xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
              Weekly Plan
            </p>
            <div className="mt-4 space-y-3">
              {focusItems.map((item, index) => (
                <label
                  key={item}
                  className="flex items-start gap-3 border-t border-ink/10 py-3 text-sm leading-6 text-ink/75 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <input
                    type="checkbox"
                    defaultChecked={index === 0}
                    className="mt-1 h-4 w-4 accent-ink"
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </section>

          <section
            id="matches"
            className="rounded-3xl border border-white/70 bg-white/72 p-5 shadow-[0_25px_60px_-42px_rgba(20,20,20,.45)] backdrop-blur-xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">
              Role Matches
            </p>
            <div className="mt-4 space-y-3">
              {matches.map((match) => (
                <article key={match.role} className="border-t border-ink/10 py-4 first:border-t-0 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-sm font-semibold leading-6 text-ink">{match.role}</h2>
                    <span className="rounded-full bg-[#d7efe8] px-3 py-1 text-xs font-semibold text-ink">
                      {match.fit}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-ink/58">{match.signal}</p>
                </article>
              ))}
            </div>
          </section>
        </aside>
      </main>
    </div>
  );
}
