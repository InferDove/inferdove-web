import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Building2,
  CalendarClock,
  Cloud,
  CloudCog,
  Coins,
  DatabaseZap,
  Eye,
  Gauge,
  Globe,
  Headset,
  HeartPulse,
  KeyRound,
  LayoutDashboard,
  Lock,
  Mail,
  MapPin,
  PlugZap,
  Scale,
  ScanSearch,
  Server,
  ShieldCheck,
  Sigma,
  Sparkles,
} from "lucide-react";
import { demoHref, site } from "@/lib/site";
import {
  Button,
  Card,
  Container,
  IconBadge,
  Section,
  SectionHeading,
  cx,
} from "@/components/ui/primitives";

/* ------------------------------------------------------------------ */
/* Problem                                                             */
/* ------------------------------------------------------------------ */

const problems = [
  {
    icon: <DatabaseZap />,
    title: "Legacy cubes that can't keep up",
    body: "Overnight refreshes, frozen dashboards and reports that slow down every time you add a hotel.",
  },
  {
    icon: <Coins />,
    title: "Licensing that punishes growth",
    body: "Per-core and per-seat pricing means every new property and every new user erodes your margin.",
  },
  {
    icon: <Bot />,
    title: "Locked out of AI",
    body: "Older stacks can't safely connect to modern AI, so teams are stuck exporting spreadsheets.",
  },
];

export function Problem() {
  return (
    <Section className="bg-white">
      <SectionHeading
        eyebrow="The problem"
        title="Portfolio reporting shouldn't be the slowest part of your morning"
        lead="Most hotel groups run analytics on technology built for a single property and a different decade."
      />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {problems.map((p) => (
          <div key={p.title} className="rounded-2xl bg-cream p-6 ring-1 ring-line">
            <IconBadge tone="white">{p.icon}</IconBadge>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">{p.title}</h3>
            <p className="mt-2 leading-relaxed text-graphite">{p.body}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Platform                                                            */
/* ------------------------------------------------------------------ */

const features = [
  {
    icon: <Gauge />,
    title: "Fast at portfolio scale",
    body: "Hotel, brand, region and group views that respond in a blink, even across years of history.",
  },
  {
    icon: <HeartPulse />,
    title: "Data Health built in",
    body: "See whether every feed arrived, passed its checks and reconciled, without opening a ticket.",
  },
  {
    icon: <Sigma />,
    title: "One definition per metric",
    body: "Occupancy, ADR, RevPAR and GOPPAR are calculated the same way on every screen and in every export.",
  },
  {
    icon: <LayoutDashboard />,
    title: "Self-service reports",
    body: "Build, save and share your own reports and dashboards, with no SQL and no waiting on IT.",
  },
  {
    icon: <Sparkles />,
    title: "AI analyst",
    body: "Ask questions in plain English and get answers with the evidence behind them.",
  },
  {
    icon: <Globe />,
    title: "Your cloud, your region",
    body: "Run with us or in your own cloud, with data kept in the region your policies require.",
  },
];

export function Platform() {
  return (
    <Section id="platform">
      <SectionHeading
        eyebrow="The platform"
        title="Everything your portfolio needs, in one governed place"
        lead="InferDove connects to the systems your hotels already use and turns them into numbers everyone can agree on."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => (
          <Card key={f.title} className="p-6 transition hover:-translate-y-0.5 hover:shadow-float">
            <IconBadge>{f.icon}</IconBadge>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">{f.title}</h3>
            <p className="mt-2 leading-relaxed text-graphite">{f.body}</p>
          </Card>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl bg-sand px-6 py-5 text-sm text-graphite">
        <span className="inline-flex items-center gap-2 font-semibold text-ink">
          <PlugZap className="size-4 text-ember" /> Connects to
        </span>
        {["Property management", "Point of sale", "Night-audit reports", "Payroll", "Accounting", "Budgets & forecasts"].map(
          (s) => (
            <span key={s}>{s}</span>
          ),
        )}
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Data Health spotlight                                               */
/* ------------------------------------------------------------------ */

type Status = "Succeeded" | "Warnings" | "Failed" | "Running";
const statusStyle: Record<Status, string> = {
  Succeeded: "bg-[#e8f5e9] text-ok",
  Warnings: "bg-[#fff3e0] text-warn",
  Failed: "bg-[#ffebee] text-fail",
  Running: "bg-[#eeeeee] text-graphite",
};
const feeds: Array<[string, string, string, Status]> = [
  ["Harbor View", "PMS", "08 Dec", "Succeeded"],
  ["Marina Suites", "PMS", "08 Dec", "Warnings"],
  ["Palm Grove Resort", "Night audit", "07 Dec", "Failed"],
  ["City Centre Inn", "POS", "08 Dec", "Succeeded"],
  ["Desert Rose", "Payroll", "08 Dec", "Running"],
];

function DataHealthMock() {
  return (
    <Card className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <span className="text-sm font-semibold text-ink">Data Health</span>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted">
          <span className="size-2 animate-pulse-dot rounded-full bg-ok" /> Live
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3 p-5">
        {[
          ["Feeds on time", "46 / 48"],
          ["Checks passed", "98.7%"],
          ["Latest business date", "08 Dec"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-sand px-3 py-3">
            <p className="text-[11px] text-graphite">{k}</p>
            <p className="mt-1 font-display text-lg font-bold text-ink">{v}</p>
          </div>
        ))}
      </div>
      <div className="px-5 pb-5">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="text-[11px] uppercase tracking-wider text-muted">
              <th className="pb-2 font-semibold">Hotel</th>
              <th className="pb-2 font-semibold">Source</th>
              <th className="hidden pb-2 font-semibold sm:table-cell">Business date</th>
              <th className="pb-2 text-right font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {feeds.map(([hotel, src, date, status]) => (
              <tr key={hotel} className="border-t border-line">
                <td className="py-2.5 font-medium text-ink">{hotel}</td>
                <td className="py-2.5 text-graphite">{src}</td>
                <td className="hidden py-2.5 text-graphite sm:table-cell">{date}</td>
                <td className="py-2.5 text-right">
                  <span
                    className={cx(
                      "inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold",
                      statusStyle[status],
                    )}
                  >
                    {status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

export function DataHealth() {
  const points = [
    { icon: <CalendarClock />, title: "Freshness at a glance", body: "Know which hotels are current before the morning meeting starts." },
    { icon: <Scale />, title: "Checks you can see", body: "Quality checks and reconciliations show up in plain language." },
    { icon: <ScanSearch />, title: "Clear reasons", body: "When a feed fails, you see what happened and what to do next." },
  ];
  return (
    <Section id="data-health" className="bg-white">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Data Health"
            title="Trust the numbers before you share them"
            lead="Every feed, every hotel, every day. Data Health is part of the product, not a separate tool your team has to learn."
          />
          <ul className="mt-8 space-y-5">
            {points.map((p) => (
              <li key={p.title} className="flex gap-4">
                <IconBadge>{p.icon}</IconBadge>
                <div>
                  <p className="font-semibold text-ink">{p.title}</p>
                  <p className="mt-1 text-graphite">{p.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <DataHealthMock />
          <p className="mt-3 text-xs text-muted">Illustrative example.</p>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* AI analyst spotlight                                                */
/* ------------------------------------------------------------------ */

const aiBars: Array<[string, number]> = [
  ["Harbor View", -9.1],
  ["Marina Suites", -7.4],
  ["Palm Grove", -2.0],
  ["City Centre", 1.2],
];

function AiMock() {
  const max = 10;
  return (
    <Card className="p-5">
      <div className="flex items-center gap-2.5">
        <IconBadge tone="amber" className="size-9 [&>svg]:size-4">
          <Sparkles />
        </IconBadge>
        <span className="text-sm font-semibold text-ink">InferDove AI analyst</span>
      </div>
      <div className="mt-5 flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-md bg-ink px-4 py-3 text-sm text-white">
          Why did revenue dip last month across our coastal hotels?
        </p>
      </div>
      <div className="mt-4 rounded-2xl rounded-bl-md bg-sand p-4">
        <p className="text-sm leading-relaxed text-graphite">
          <span className="font-semibold text-ink">Total revenue fell 6.2% month over month.</span>{" "}
          Rooms drove most of it: rates held, but occupancy dropped at two properties.
        </p>
        <div className="mt-4 space-y-2">
          {aiBars.map(([name, v]) => (
            <div key={name} className="grid grid-cols-[96px_1fr] items-center gap-3 text-xs">
              <span className="text-graphite">{name}</span>
              <div className="relative h-5">
                <span className="absolute inset-y-0 left-1/2 w-px bg-line" />
                <span
                  className="absolute inset-y-0.5 rounded"
                  style={{
                    width: `${(Math.abs(v) / max) * 50}%`,
                    left: v < 0 ? `${50 - (Math.abs(v) / max) * 50}%` : "50%",
                    background:
                      v < -5 ? "var(--color-ember)" : v < 0 ? "var(--color-amber)" : "var(--color-ok)",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Metric: Total revenue", "Nov vs Oct", "Data as of 08 Dec"].map((c) => (
            <span
              key={c}
              className="rounded-full border border-line bg-white px-3 py-1 text-[11px] font-medium text-ember"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function AiAnalyst() {
  const points = [
    "Answers come from your governed metrics, not guesses",
    "Each answer shows the metric, period, filters and data freshness",
    "Your data stays scoped to your group",
    "Use our managed AI, or bring your own model provider key",
  ];
  return (
    <Section id="ai-analyst">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <AiMock />
          <p className="mt-3 text-xs text-muted">Illustrative example.</p>
        </div>
        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="AI analyst"
            title="Ask your portfolio anything. Get answers you can defend."
            lead="An AI analyst that works from the same certified numbers as your dashboards, so leadership, revenue and operations all see one version of the truth."
          />
          <ul className="mt-8 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-graphite">
                <BadgeCheck className="mt-0.5 size-5 shrink-0 text-ok" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Security                                                            */
/* ------------------------------------------------------------------ */

const guards = [
  { icon: <Building2 />, title: "Isolated by design", body: "Each management group's data lives in its own isolated environment." },
  { icon: <KeyRound />, title: "Access checked on every request", body: "Users see only the hotels, brands and regions they're entitled to." },
  { icon: <MapPin />, title: "Data residency", body: "Processing and storage stay in the region your contracts require." },
  { icon: <Lock />, title: "Credentials kept safe", body: "System credentials are held in a managed secrets vault and never exposed." },
  { icon: <ShieldCheck />, title: "Least privilege", body: "Every service gets only the access it needs, and nothing more." },
  { icon: <Eye />, title: "Audited", body: "Permission changes and sensitive activity are logged and reviewable." },
];

export function Security() {
  return (
    <section id="security" className="bg-ink py-20 text-white sm:py-28">
      <Container>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber">Security</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Your data, walled off from everyone else&apos;s
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            Multi-tenant efficiency with single-tenant peace of mind. Isolation is built into the
            platform, not bolted on afterwards.
          </p>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {guards.map((g) => (
            <div key={g.title} className="bg-ink p-6">
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-amber [&>svg]:size-5">
                {g.icon}
              </span>
              <h3 className="mt-4 font-semibold">{g.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-white/65">{g.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* How we work: Forward Deployed Engineer                              */
/* ------------------------------------------------------------------ */

const steps = [
  { n: "01", title: "Discover", body: "We learn your portfolio, your systems and the reports your teams rely on today." },
  { n: "02", title: "Connect", body: "We connect your hotel systems, including the legacy ones nobody else wants to touch." },
  { n: "03", title: "Validate", body: "We reconcile against the numbers you already trust before anything goes live." },
  { n: "04", title: "Go live & grow", body: "Your engineer stays with you as you add hotels, sources and new questions." },
];

export function HowWeWork() {
  return (
    <Section id="how-we-work" className="bg-white">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            eyebrow="How we work"
            title="A Forward Deployed Engineer on your account"
            lead="You don't get a ticket queue. You get a dedicated engineer who knows hotel data and owns your onboarding, migration and custom pipelines from kickoff to go-live, and beyond."
          />
          <div className="mt-8 flex items-center gap-4 rounded-2xl bg-sand p-5">
            <IconBadge tone="white">
              <Headset />
            </IconBadge>
            <p className="text-sm leading-relaxed text-graphite">
              <span className="font-semibold text-ink">Hands-on, not hands-off.</span> Legacy
              extractions, custom feeds and edge cases are part of the service.
            </p>
          </div>
        </div>
        <ol className="relative space-y-4">
          {steps.map((s) => (
            <li key={s.n} className="flex gap-5 rounded-2xl border border-line bg-cream p-6">
              <span className="font-display text-2xl font-extrabold text-amber">{s.n}</span>
              <div>
                <h3 className="font-display text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed text-graphite">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Deployment options                                                  */
/* ------------------------------------------------------------------ */

export function Deployment() {
  const options = [
    {
      icon: <CloudCog />,
      title: "Hybrid",
      sub: "Runs in your cloud",
      points: ["Simple per-hotel licensing", "You keep custody of infrastructure and data", "Continuous updates from us"],
    },
    {
      icon: <Server />,
      title: "Fully managed",
      sub: "Hosted and run by us",
      points: ["Zero DevOps on your side", "Monitored and SLA-backed", "Regional hosting for residency"],
      featured: true,
    },
  ];
  return (
    <Section>
      <SectionHeading
        align="center"
        eyebrow="Deployment"
        title="Two ways to run InferDove"
        lead="Pricing is predictable and scales with your portfolio, not your headcount. We'll walk you through it on an intro call."
      />
      <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
        {options.map((o) => (
          <Card
            key={o.title}
            className={cx("p-7", o.featured && "ring-2 ring-amber")}
          >
            <div className="flex items-center gap-4">
              <IconBadge tone={o.featured ? "amber" : "sand"}>{o.icon}</IconBadge>
              <div>
                <h3 className="font-display text-xl font-bold text-ink">{o.title}</h3>
                <p className="text-sm text-muted">{o.sub}</p>
              </div>
            </div>
            <ul className="mt-6 space-y-3">
              {o.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-graphite">
                  <BadgeCheck className="mt-0.5 size-5 shrink-0 text-ok" /> {p}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
      <p className="mx-auto mt-6 flex max-w-4xl items-center justify-center gap-2 text-sm text-muted">
        <Cloud className="size-4" /> Available on Google Cloud and AWS.
      </p>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* CTA                                                                 */
/* ------------------------------------------------------------------ */

export function Cta() {
  return (
    <section id="contact" className="pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-white sm:px-14">
          <div aria-hidden className="absolute -right-20 -top-24 size-80 rounded-full bg-amber/25 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
                See InferDove on your own portfolio
              </h2>
              <p className="mt-4 max-w-xl text-lg text-white/70">
                Book a 30-minute intro. We&apos;ll show you the platform, talk through your systems
                and map out what a pilot would look like.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <Button href={demoHref}>
                Book a demo <ArrowRight className="size-4" />
              </Button>
              <Button
                href={`mailto:${site.contactEmail}`}
                variant="secondary"
                className="bg-white/10 text-white ring-white/20 hover:ring-amber"
              >
                <Mail className="size-4" /> Email us
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
