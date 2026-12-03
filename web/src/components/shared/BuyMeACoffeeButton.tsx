import { siteConfig } from "@/config/site.config";

import { cn } from "@/lib/utils";

import { buttonVariants } from "@/components/ui/button";
import { Bmc } from "@/components/ui/svgs/bmc";

type BuyMeACoffeeButtonProps = {
  size?: "sm" | "default";
  className?: string;
};

/**
 * Buy Me a Coffee'nin resmî sarısı ve logosu. Marka rengi temanın dışında
 * kalır; gitscout'taki düğmeyle aynı görünür.
 */
export function BuyMeACoffeeButton({ size = "default", className }: BuyMeACoffeeButtonProps) {
  return (
    <a
      href={siteConfig.links.buyMeACoffee}
      target="_blank"
      rel="noreferrer"
      className={cn(
        buttonVariants({ size }),
        "bg-[#ffdd00] text-[#0d0c22] hover:bg-[#ffdd00]/90 active:scale-[0.98]",
        className,
      )}
    >
      <Bmc aria-hidden className="h-4 w-auto" />
      Bana kahve ısmarla
      <span className="sr-only"> (yeni sekmede açılır)</span>
    </a>
  );
}
