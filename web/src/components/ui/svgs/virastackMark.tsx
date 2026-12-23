import type { SVGProps } from "react";

/** The ViraStack icon without its blurred shadow, which is lost at this size. */
export function VirastackMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="12 12 96 96" fill="none" strokeWidth="5" strokeLinejoin="round">
      <path d="M98 34L77.47 20L47 98L73 98Z" fill="#0b7d72" stroke="#0b7d72" />
      <path d="M22 34L42.53 20L73 98L47 98Z" fill="#00baa6" stroke="#00baa6" />
    </svg>
  );
}
