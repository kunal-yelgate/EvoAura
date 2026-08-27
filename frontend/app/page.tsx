import Link from "next/link";
import { SignInButton, SignUpButton, Show, UserButton } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="aurora-bg pointer-events-none absolute inset-0" aria-hidden="true" />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-8 md:px-10">
        <div className="text-xl font-semibold tracking-[0.18em] text-ink md:text-2xl">
          EVOAURA
        </div>
        <nav className="flex items-center gap-5 text-sm font-medium tracking-wide text-ink/80">
          <a href="#features" className="hidden hover:text-ink transition-colors md:block">
            Features
          </a>
          <a href="#workflow" className="hidden hover:text-ink transition-colors md:block">
            Workflow
          </a>
          <a href="#contact" className="hidden hover:text-ink transition-colors md:block">
            Contact
          </a>

          <Show when="signed-out">
            <div className="flex items-center gap-3">
              <SignInButton mode="modal">
                <button className="rounded-full border border-ink/20 bg-white/60 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-ink transition-all hover:bg-white">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button className="rounded-full bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-black">
                  Sign Up
                </button>
              </SignUpButton>
            </div>
          </Show>

          <Show when="signed-in">
            <div className="flex items-center gap-4">
              <Link
                href="/dashboard"
                className="rounded-full bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all hover:bg-black"
              >
                Dashboard
              </Link>
              <UserButton />
            </div>
          </Show>
        </nav>
      </header>

      <main className="mx-auto grid w-full max-w-6xl gap-14 px-6 pb-20 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <section className="stagger-enter">
          <p className="inline-flex items-center rounded-full border border-white/60 bg-white/65 px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-ink/70 shadow-[0_10px_30px_-20px_rgba(0,0,0,.35)] backdrop-blur">
            Intelligent Career Companion
          </p>
          <h1 className="mt-7 max-w-xl text-balance font-display text-5xl leading-[1.03] text-ink sm:text-6xl lg:text-7xl">
            Design your next move with clarity and momentum.
          </h1>
          <p className="mt-6 max-w-lg text-pretty text-lg leading-8 text-ink/78">
            EvoAura blends AI coaching, role-fit analysis, and progress rituals into
            one calm dashboard. Less overwhelm, more intentional action.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/dashboard"
              className="inline-flex h-12 items-center justify-center rounded-full bg-ink px-7 text-sm font-semibold tracking-wide text-white transition-transform duration-300 hover:-translate-y-0.5 hover:bg-black"
            >
              Start Your Journey
            </Link>
            <Link
              href="/dashboard#coach"
              className="inline-flex h-12 items-center justify-center rounded-full border border-ink/25 bg-white/70 px-7 text-sm font-semibold tracking-wide text-ink backdrop-blur transition-colors hover:bg-white"
            >
              View Demo
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-4 text-center sm:max-w-lg">
            <div className="rounded-2xl border border-white/65 bg-white/68 px-4 py-5 shadow-[0_25px_50px_-35px_rgba(0,0,0,.45)] backdrop-blur">
              <p className="font-display text-2xl text-ink">92%</p>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-ink/65">Goal clarity</p>
            </div>
            <div className="rounded-2xl border border-white/65 bg-white/68 px-4 py-5 shadow-[0_25px_50px_-35px_rgba(0,0,0,.45)] backdrop-blur">
              <p className="font-display text-2xl text-ink">3.8x</p>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-ink/65">Faster prep</p>
            </div>
            <div className="rounded-2xl border border-white/65 bg-white/68 px-4 py-5 shadow-[0_25px_50px_-35px_rgba(0,0,0,.45)] backdrop-blur">
              <p className="font-display text-2xl text-ink">24/7</p>
              <p className="mt-1 text-xs uppercase tracking-[0.12em] text-ink/65">AI support</p>
            </div>
          </div>
        </section>

        <section className="stagger-enter grid gap-5" id="features">
          <article className="tilt-card rounded-[2rem] border border-white/70 bg-white/72 p-6 shadow-[0_30px_80px_-42px_rgba(20,20,20,.45)] backdrop-blur-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/55">Aura Scan</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-ink">Know where you shine first</h2>
            <p className="mt-4 text-sm leading-7 text-ink/75">
              Upload your profile and instantly reveal strengths, blind spots, and
              high-fit opportunities mapped to real market signals.
            </p>
          </article>

          <div className="grid gap-5 sm:grid-cols-2">
            <article className="tilt-card rounded-3xl border border-white/70 bg-white/72 p-5 shadow-[0_30px_80px_-45px_rgba(20,20,20,.45)] backdrop-blur-xl">
              <h3 className="font-display text-2xl text-ink">Interview Studio</h3>
              <p className="mt-2 text-sm leading-7 text-ink/73">
                Simulate high-stakes rounds with instant feedback on structure,
                confidence, and storytelling.
              </p>
            </article>
            <article className="tilt-card rounded-3xl border border-white/70 bg-white/72 p-5 shadow-[0_30px_80px_-45px_rgba(20,20,20,.45)] backdrop-blur-xl">
              <h3 className="font-display text-2xl text-ink">Focus Rituals</h3>
              <p className="mt-2 text-sm leading-7 text-ink/73">
                Build daily momentum through bite-sized, adaptive tasks that meet you
                exactly where you are.
              </p>
            </article>
          </div>

          <article id="workflow" className="rounded-3xl border border-ink/15 bg-ink px-6 py-7 text-white shadow-[0_30px_80px_-46px_rgba(20,20,20,.8)]">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">Your 3-step flow</p>
            <ol className="mt-4 space-y-3 text-sm leading-7 text-white/88">
              <li>1. Diagnose your current trajectory with Aura Scan.</li>
              <li>2. Practice and sharpen with personalized interview loops.</li>
              <li>3. Track wins weekly and evolve your plan with AI guidance.</li>
            </ol>
          </article>
        </section>
      </main>

      <footer id="contact" className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-6 pb-10 text-sm text-ink/65 md:flex-row md:px-10">
        <p>Crafted for builders who want purposeful growth.</p>
        <a className="font-medium text-ink hover:text-black" href="mailto:hello@evoaura.app">
          hello@evoaura.app
        </a>
      </footer>
    </div>
  );
}
