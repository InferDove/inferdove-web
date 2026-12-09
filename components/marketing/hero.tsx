import { ArrowRight, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { demoHref } from "@/lib/site";
import { Button, Container } from "@/components/ui/primitives";

const bars = [38, 52, 46, 61, 57, 72, 66, 80, 76, 94];

function DashboardMock() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="absolute -right-10 -top-10 size-72 rounded-full bg-amber/20 blur-3xl sm:size-96"
      />
      <div className="relative rounded-2xl border border-line bg-white shadow-float">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="ml-3 text-xs text-muted">InferDove · Portfolio overview</span>
        </div>
        <div className="p-5">
          <div className="grid grid-cols-3 gap-3">
            {[
              ["Occupancy", "82.4%", "+3.1"],
              ["ADR", "$214", "+4.6"],
              ["RevPAR", "$176", "+8.0"],
            ].map(([label, value, delta]) => (
              <div key={label} className="rounded-xl bg-sand px-3 py-3">
                <p className="text-[11px] font-medium text-graphite">{label}</p>
                <p className="mt-1 font-display text-lg font-bold text-ink sm:text-xl">{value}</p>
                <p className="text-[11px] font-semibold text-ok">▲ {delta}%</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex items-end justify-between gap-2 px-1" style={{ height: 150 }}>
            {bars.map((h, i) => (
              <span
                key={i}
                className="block w-full origin-bottom animate-grow rounded-t-md"
                style={{
                  height: `${h}%`,
                  animationDelay: `${i * 60}ms`,
                  background: i === bars.length - 1 ? "var(--color-ember)" : "var(--color-amber)",
                }}
              />
            ))}
          </div>
          <div className="mt-2 h-px bg-line" />
          <p className="mt-2 text-[11px] text-muted">Revenue by week · all properties</p>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-3 flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-white shadow-float sm:-left-8">
        <Zap className="size-4 text-amber" /> Sub-second dashboards
      </div>
      <div className="absolute -right-2 -top-5 flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink shadow-card sm:-right-6">
        <ShieldCheck className="size-4 text-ember" /> Tenant-isolated
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-14 sm:pt-20">
      <Container className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div className="animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ember">
            <Sparkles className="size-3.5" /> Built for hotel management groups
          </p>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Hospitality intelligence, <span className="text-ember">without the wait.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-graphite">
            One governed analytics platform for your whole portfolio: dashboards that load
            instantly, data you can trust every morning, and an AI analyst that answers from your
            own numbers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={demoHref}>
              Book a demo <ArrowRight className="size-4" />
            </Button>
            <Button href="#platform" variant="secondary">
              Explore the platform
            </Button>
          </div>
          <p className="mt-8 text-sm text-muted">
            PMS · POS · Payroll · Accounting · Budgets, brought together for every hotel, brand and
            region.
          </p>
        </div>
        <DashboardMock />
      </Container>
    </section>
  );
}
