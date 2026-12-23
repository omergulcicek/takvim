import type { SVGProps } from "react";

import { cn } from "@/lib/utils";

/**
 * The hero's planner seen from the front: a white page with a few of its stickers. The tiles repeat
 * `stickers.constants.tsx`. `public/favicon.svg` is the same page without the drawings, for 16px tabs.
 */
export function CalendarMark({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} className={cn("size-6", className)} viewBox="0 0 32 32" fill="none">
      <rect x="1.5" y="6" width="29" height="24.6" rx="6" fill="#E5382B" />
      <rect x="1.5" y="4.5" width="29" height="25" rx="6" fill="#CFCAC0" />
      <rect x="1.5" y="3.5" width="29" height="25" rx="6" fill="#FDFCF9" />
      <g transform="translate(4.7 9.9) scale(.275)">
        <rect width="24" height="24" rx="6.7" fill="#3A3F96" />
        <path d="M17.6 14.9A7.3 7.3 0 1 1 11 4.8a6 6 0 0 0 6.6 10.1Z" fill="#FFD56B" />
      </g>
      <circle cx="16" cy="13.2" r="1.4" fill="#2B2523" />
      <g transform="translate(20.7 9.9) scale(.275)">
        <rect width="24" height="24" rx="6.7" fill="#F7AE36" />
        <path d="M19.6 4.4c-7.3.3-12.3 4.3-12.8 11.3 6.8.3 11.9-3.8 12.8-11.3Z" fill="#fff" />
        <path
          d="M4.8 19.2c1.7-4.7 5.1-8.5 9.9-10.8"
          stroke="#7A4300"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
      <circle cx="8" cy="21.2" r="1.4" fill="#2B2523" />
      <g transform="translate(12.7 17.9) scale(.275)">
        <rect width="24" height="24" rx="6.7" fill="#97795B" />
        <path
          d="M5 19V6.8h2.6v2.1h2.8V6.8h3.2v2.1h2.8V6.8H19V19h-4.7v-3a2.3 2.3 0 0 0-4.6 0v3Z"
          fill="#FFF6E6"
        />
      </g>
      <g transform="translate(20.7 17.9) scale(.275)">
        <rect width="24" height="24" rx="6.7" fill="#DC2626" />
        <path
          d="M14.39 14.90A5.6 5.6 0 1 1 14.39 9.10A4.5 4.5 0 1 0 14.39 14.90ZM13.70 12.00L15.57 11.39L15.57 9.43L16.72 11.02L18.58 10.41L17.43 12.00L18.58 13.59L16.72 12.98L15.57 14.57L15.57 12.61Z"
          fill="#fff"
        />
      </g>
      <circle cx="8" cy="6.4" r="1.5" fill="#2B2523" />
      <rect x="7.1" y=".8" width="1.8" height="6" rx=".9" fill="#AEB3BA" />
      <circle cx="16" cy="6.4" r="1.5" fill="#2B2523" />
      <rect x="15.1" y=".8" width="1.8" height="6" rx=".9" fill="#AEB3BA" />
      <circle cx="24" cy="6.4" r="1.5" fill="#2B2523" />
      <rect x="23.1" y=".8" width="1.8" height="6" rx=".9" fill="#AEB3BA" />
    </svg>
  );
}
