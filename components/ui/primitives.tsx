import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div className={cx("mx-auto w-full max-w-6xl px-5 sm:px-8", className)} {...props} />;
}

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cx("py-20 sm:py-28", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cx(
        "text-xs font-semibold uppercase tracking-[0.18em] text-ember",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={cx("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {lead ? <p className="mt-4 text-lg leading-relaxed text-graphite">{lead}</p> : null}
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark";
  className?: string;
};

export function Button({ href, children, variant = "primary", className }: ButtonProps) {
  const styles = {
    primary:
      "bg-amber text-ink shadow-[0_8px_20px_-8px_rgb(255_179_0/0.8)] hover:bg-[#ffc233]",
    secondary: "bg-white text-ink ring-1 ring-line hover:ring-amber",
    dark: "bg-ink text-white hover:bg-black",
  }[variant];
  const cls = cx(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember",
    styles,
    className,
  );
  if (href.startsWith("#") || href.startsWith("/")) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {children}
    </a>
  );
}

export function IconBadge({
  children,
  tone = "sand",
  className,
}: {
  children: ReactNode;
  tone?: "sand" | "amber" | "white";
  className?: string;
}) {
  const bg = { sand: "bg-sand text-ember", amber: "bg-amber text-ink", white: "bg-white text-ember" }[
    tone
  ];
  return (
    <span
      className={cx(
        "inline-flex size-11 shrink-0 items-center justify-center rounded-full [&>svg]:size-5",
        bg,
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cx("rounded-2xl border border-line bg-white shadow-card", className)}
      {...props}
    />
  );
}
