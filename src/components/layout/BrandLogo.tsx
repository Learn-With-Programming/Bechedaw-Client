import Image from "next/image";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  showWordmark?: boolean;
  inverse?: boolean;
  priority?: boolean;
};

/**
 * Shared Bechedaw brand mark.
 * The image lives in /public/logo.png so Next.js can serve and optimize it.
 */
export function BrandLogo({
  className,
  showWordmark = true,
  inverse = false,
  priority = false,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-white"
      >
        <Image
          src="/logo.png"
          alt="Bechedaw logo"
          fill
          sizes="40px"
          className="object-contain p-1"
          priority={priority}
        />
      </span>
      {showWordmark && (
        <span
          className={cn(
            "font-display text-xl font-bold leading-none",
            inverse ? "text-white" : "text-ink"
          )}
        >
          Bechedaw
        </span>
      )}
    </span>
  );
}
