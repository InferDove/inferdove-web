import Link from "next/link";
import { Logo } from "@/components/marketing/logo";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
      <Logo />
      <h1 className="font-display text-3xl font-bold text-ink">Page not found</h1>
      <p className="text-graphite">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="rounded-full bg-amber px-5 py-3 text-sm font-semibold text-ink">
        Back to home
      </Link>
    </main>
  );
}
