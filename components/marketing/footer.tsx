import Link from "next/link";
import { demoHref, nav, site } from "@/lib/site";
import { Container } from "@/components/ui/primitives";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-graphite">{site.description}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Product</p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-graphite hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-ink">Get in touch</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={demoHref} className="text-graphite hover:text-ink">
                Book a demo
              </a>
            </li>
            <li>
              <a href={`mailto:${site.contactEmail}`} className="text-graphite hover:text-ink">
                {site.contactEmail}
              </a>
            </li>
          </ul>
        </div>
      </Container>
      <Container className="flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:justify-between">
        <p>© 2026 InferDove. All rights reserved.</p>
        <p>Hospitality intelligence for hotel management groups.</p>
      </Container>
    </footer>
  );
}
