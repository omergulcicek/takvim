import type { SVGProps } from "react";

export function GitscoutMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} viewBox="0 0 64 64">
      <rect width="64" height="64" rx="14" fill="#edc04a" />
      <path
        transform="translate(8 8) scale(8)"
        fill="#0a0a0a"
        fillRule="evenodd"
        d="M4 0h1v2h1v3H5v1H4V5H2v1H1V5H0V2h1V1h3zM1 3v1h1V3zM4 3v1h1V3z"
      />
    </svg>
  );
}
