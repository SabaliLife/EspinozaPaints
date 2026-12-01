import Header from "@/components/Header";
import QuoteForm from "@/components/QuoteForm";
import { site, services } from "@/lib/site";

const marqueeItems = [
  "Interior Painting", "Exterior Painting", "Cabinet Refinishing", "Drywall Repair",
  "Texture & Popcorn Removal", "Built-Ins & Light Remodel", "Free Estimates", "Family Owned",
];

const whyUs = [
  {
    n: "01",
    title: "Family-Owned, Not a Crew-for-Hire",
    body: "You deal directly with the Espinoza family — the same people doing the work. We treat every home like it's our own.",
  },
  {
    n: "02",
    title: "A Clear Quote, No Surprises",
    body: "We walk the job, talk through your vision, and give you a written quote up front. The number we quote is the number you pay.",
  },
  {
    n: "03",
    title: "Clean Lines, Clean Site",
    body: "Proper prep, careful masking, and a full clean-up at the end. You get a finished space, not a mess to deal with.",
  },
  {
    n: "04",
    title: "We Show Up & Communicate",
    body: "We arrive when we say we will and keep you in the loop start to finish. No silence, no chasing us down.",
  },
];

const steps = [
  { n: "01", title: "Reach Out", body: "Call us or fill out the form. We respond within one business day to set up a visit." },
  { n: "02", title: "Free On-Site Estimate", body: "We look at the space, talk colors and scope, and send you a clear written quote." },
  { n: "03", title: "We Get to Work", body: "Prep, paint, patch, and protect your home. Tidy job site every single day." },
  { n: "04", title: "Final Walkthrough", body: "We walk it together. You're not done until you're happy with the finish." },
];

const galleryTiles = [
  { emoji: "🎨", label: "Interior Repaint" },
  { emoji: "🏠", label: "Exterior / Stucco" },
  { emoji: "🚪", label: "Cabinet Refinish" },
  { emoji: "🧱", label: "Drywall Patch" },
  { emoji: "🪜", label: "Ceiling / Texture" },
  { emoji: "🔨", label: "Built-In Center" },
  { emoji: "🖌️", label: "Accent Wall" },
  { emoji: "📸", label: "Before & After" },
];

export default function Page() {
  return (
    <main id="top">
      <Header />

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-ink text-cream">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #d2693f 0, transparent 40%), radial-gradient(circle at 80% 0%, #ffffff 0, transparent 35%)",
          }}
        />
        <div className="container-x relative grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
          <div className="rise-in">
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-cream/80">
              Family-Owned · {site.city}, {site.state}
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              Paint &amp; drywall,
              <span className="block text-clay">done the right way.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-cream/80">
              Residential interior &amp; exterior painting, cabinet refinishing, drywall, and light
              remodeling across {site.serviceArea}. Honest quotes, careful work, and a finish
              you&apos;ll be proud of.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#quote"
                className="rounded-full bg-clay px-7 py-3.5 text-center text-base font-bold text-white shadow-lg shadow-clay/20 transition hover:bg-clayDark"
              >
                Get a Free Quote
              </a>
              <a
                href={`tel:${site.phoneHref}`}
                className="rounded-full border border-cream/25 px-7 py-3.5 text-center text-base font-bold text-cream transition hover:bg-cream/10"
              >
                Call {site.phoneDisplay}
              </a>
            </div>
            <p className="mt-5 text-sm text-cream/55">
              {site.serviceArea} · Free estimates · Locally owned
            </p>
          </div>

          {/* hero card */}
          <div className="rise-in rounded-3xl border border-cream/15 bg-white/[0.04] p-6 backdrop-blur sm:p-8">
            <h2 className="text-lg font-bold text-cream">What we handle</h2>
            <ul className="mt-4 grid gap-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.id} className="flex items-start gap-3">
                  <span className="text-xl">{s.emoji}</span>
                  <div>
                    <p className="font-semibold text-cream">{s.title}</p>
                  </div>
                </li>
              ))}
            </ul>
            <a href="#services" className="mt-5 inline-block text-sm font-bold text-clay hover:underline">
              See all services →
            </a>
          </div>
        </div>

        {/* marquee */}
        <div className="border-t border-cream/10 bg-ink/60 py-3">
          <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span key={i} className="text-sm font-semibold uppercase tracking-wide text-cream/55">
                {item} <span className="text-clay">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ──────────────────────────────────────────── */}
      <section className="bg-sand">
        <div className="container-x grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
          {[
            { big: "Free", small: "On-site estimates" },
            { big: "1 Day", small: "Response time" },
            { big: "6", small: "Services offered" },
            { big: "100%", small: "Workmanship pride" },
          ].map((s) => (
            <div key={s.small} className="text-center">
              <p className="text-3xl font-extrabold text-ink sm:text-4xl">{s.big}</p>
              <p className="mt-1 text-sm font-medium text-ink/60">{s.small}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ───────────────────────────────────────── */}
      <section id="services" className="scroll-mt-20 py-20">
        <div className="container-x">
          <span className="eyebrow">What We Do</span>
          <h2 className="mt-2 max-w-2xl text-3xl font-extrabold text-ink sm:text-4xl">
            Every coat, patch &amp; finish your home needs.
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div
                key={s.id}
                className="group rounded-2xl border border-ink/10 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-clay/40 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">{s.emoji}</span>
                  <span className="text-xs font-bold tracking-widest text-ink/30">{s.code}</span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{s.short}</p>
                <a
                  href="#quote"
                  className="mt-4 inline-block text-sm font-bold text-clay opacity-0 transition group-hover:opacity-100"
                >
                  Get a quote →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY US ─────────────────────────────────────────── */}
      <section id="why" className="scroll-mt-20 bg-ink py-20 text-cream">
        <div className="container-x">
          <span className="eyebrow">Why Homeowners Choose Us</span>
          <h2 className="mt-2 max-w-2xl text-3xl font-extrabold sm:text-4xl">
            Honest work. Fair price. Done right.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {whyUs.map((w) => (
              <div key={w.n} className="rounded-2xl border border-cream/10 bg-white/[0.03] p-6">
                <span className="text-2xl font-extrabold text-clay">{w.n}</span>
                <h3 className="mt-2 text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-cream/70">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ────────────────────────────────────────── */}
      <section id="process" className="scroll-mt-20 py-20">
        <div className="container-x">
          <span className="eyebrow">How It Works</span>
          <h2 className="mt-2 max-w-2xl text-3xl font-extrabold text-ink sm:text-4xl">
            From first call to final coat.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.n} className="relative rounded-2xl border border-ink/10 bg-white p-6 shadow-sm">
                <span className="text-3xl font-extrabold text-clay/30">{s.n}</span>
                <h3 className="mt-1 text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ────────────────────────────────────────── */}
      <section id="gallery" className="scroll-mt-20 bg-sand py-20">
        <div className="container-x">
          <span className="eyebrow">Our Work</span>
          <h2 className="mt-2 max-w-2xl text-3xl font-extrabold text-ink sm:text-4xl">
            See the difference a careful finish makes.
          </h2>
          <p className="mt-3 max-w-xl text-ink/65">
            Drop your project photos in here — before &amp; afters sell better than anything. Replace
            these tiles with real job pictures as you complete them.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {galleryTiles.map((t, i) => (
              <div
                key={i}
                className="grid aspect-square place-items-center rounded-xl border border-dashed border-ink/20 bg-white text-center"
              >
                <div>
                  <div className="text-3xl">{t.emoji}</div>
                  <p className="mt-2 text-xs font-semibold text-ink/45">{t.label}</p>
                  <p className="text-[10px] text-ink/30">Drop photo here</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT / QUOTE ────────────────────────────────── */}
      <section id="quote" className="scroll-mt-20 py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <span className="eyebrow">Get Started</span>
            <h2 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
              Tell us about your project.
            </h2>
            <p className="mt-4 text-lg text-ink/70">
              Whether it&apos;s a single room, the whole house, tired cabinets, or a wall that needs
              patching — fill out the form and we&apos;ll get back to you within one business day with
              next steps and a free estimate.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`tel:${site.phoneHref}`}
                className="flex items-center gap-4 rounded-xl border border-ink/10 bg-white p-4 shadow-sm transition hover:border-clay/40"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-clay/15 text-xl">📞</span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink/50">Call or text</span>
                  <span className="block text-lg font-bold text-ink">{site.phoneDisplay}</span>
                </span>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-4 rounded-xl border border-ink/10 bg-white p-4 shadow-sm transition hover:border-clay/40"
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-clay/15 text-xl">✉️</span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink/50">Email</span>
                  <span className="block text-lg font-bold text-ink">{site.email}</span>
                </span>
              </a>
              <div className="flex items-center gap-4 rounded-xl border border-ink/10 bg-white p-4 shadow-sm">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-clay/15 text-xl">📍</span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wide text-ink/50">Serving</span>
                  <span className="block text-base font-bold text-ink">{site.serviceArea}</span>
                </span>
              </div>
            </div>
          </div>

          <QuoteForm />
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────── */}
      <footer className="bg-ink text-cream">
        <div className="container-x grid gap-8 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-extrabold">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-cream text-ink">E</span>
              <span>
                <span className="block text-[15px]">Espinoza</span>
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-clay">
                  Drywall &amp; Painting
                </span>
              </span>
            </div>
            <p className="mt-4 text-sm text-cream/60">
              Family-owned residential painting &amp; drywall serving {site.serviceArea}.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide text-cream/80">Services</h4>
            <ul className="mt-3 space-y-2 text-sm text-cream/60">
              {services.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-clay">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide text-cream/80">Areas Served</h4>
            <ul className="mt-3 space-y-2 text-sm text-cream/60">
              {site.areas.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wide text-cream/80">Get in Touch</h4>
            <ul className="mt-3 space-y-2 text-sm text-cream/60">
              <li><a href={`tel:${site.phoneHref}`} className="hover:text-clay">{site.phoneDisplay}</a></li>
              <li><a href={`mailto:${site.email}`} className="hover:text-clay">{site.email}</a></li>
              <li><a href="#quote" className="hover:text-clay">Get a Free Quote</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-cream/10">
          <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/50 sm:flex-row">
            <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
            <p>{site.city}, {site.state} · Family Owned &amp; Operated</p>
          </div>
        </div>
      </footer>

      {/* ── STICKY MOBILE CALL BAR ─────────────────────────── */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2 border-t border-ink/10 bg-cream/95 p-3 backdrop-blur md:hidden">
        <a
          href={`tel:${site.phoneHref}`}
          className="flex-1 rounded-full border border-ink/20 px-4 py-3 text-center text-sm font-bold text-ink"
        >
          📞 Call Now
        </a>
        <a
          href="#quote"
          className="flex-1 rounded-full bg-clay px-4 py-3 text-center text-sm font-bold text-white"
        >
          Free Quote
        </a>
      </div>
      <div className="h-16 md:hidden" aria-hidden />
    </main>
  );
}
