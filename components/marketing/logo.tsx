import Image from "next/image";
import { cx } from "@/components/ui/primitives";

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      <Image src="/brand/mark.png" alt="" width={34} height={34} priority />
      <span
        className={cx(
          "font-display text-xl font-bold tracking-tight",
          inverted ? "text-white" : "text-ink",
        )}
      >
        Infer<span className={inverted ? "text-amber" : "text-ember"}>Dove</span>
      </span>
    </span>
  );
}
