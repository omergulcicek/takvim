import type { ReactNode } from "react";

type StickerDesign = {
  /** The tile's CSS background. */
  background: string;
  /** Drawn on a 24 × 24 grid. */
  drawing: ReactNode;
};

const fade = (from: string, to: string) => `linear-gradient(160deg, ${from}, ${to})`;
const halves = (from: string, to: string) => `linear-gradient(120deg, ${from} 50%, ${to} 50%)`;

const BALL = (
  <>
    <circle cx="12" cy="12" r="7.8" fill="#fff" />
    <path
      d="m12 8.7 3.15 2.3-1.2 3.7h-3.9L8.85 11Z"
      fill="#1b2a22"
      stroke="#1b2a22"
      strokeLinejoin="round"
    />
    <path
      d="M12 8.7V4.5M15.15 11l4.1-1.3M13.95 14.7l2.6 3.5M10.05 14.7l-2.6 3.5M8.85 11l-4.1-1.3"
      stroke="#1b2a22"
      strokeWidth="1.3"
    />
  </>
);

/** Tiles by category slug, plus `candy` and `tree` for two days with a drawing of their own. */
const STICKERS = {
  "dini-gunler": {
    background: fade("#4a4fb5", "#262a6e"),
    drawing: (
      <>
        <path d="M17.6 14.9A7.3 7.3 0 1 1 11 4.8a6 6 0 0 0 6.6 10.1Z" fill="#ffd56b" />
        <path
          d="m17.2 5.2.75 1.85 1.85.75-1.85.75-.75 1.85-.75-1.85-1.85-.75 1.85-.75Z"
          fill="#fff3cf"
        />
      </>
    ),
  },
  "milli-ve-kulturel-gunler": {
    background: fade("#f0392f", "#c8101a"),
    drawing: (
      <path
        d="M14.39 14.90A5.6 5.6 0 1 1 14.39 9.10A4.5 4.5 0 1 0 14.39 14.90ZM13.70 12.00L15.57 11.39L15.57 9.43L16.72 11.02L18.58 10.41L17.43 12.00L18.58 13.59L16.72 12.98L15.57 14.57L15.57 12.61Z"
        fill="#fff"
      />
    ),
  },
  "tarihi-olaylar": {
    background: fade("#b59a7a", "#7c6249"),
    drawing: (
      <path
        d="M5 19V6.8h2.6v2.1h2.8V6.8h3.2v2.1h2.8V6.8H19V19h-4.7v-3a2.3 2.3 0 0 0-4.6 0v3Z"
        fill="#fff6e6"
      />
    ),
  },
  "turk-edebiyati": {
    background: fade("#ffcb5c", "#f29a1f"),
    drawing: (
      <>
        <path d="M19.6 4.4c-7.3.3-12.3 4.3-12.8 11.3 6.8.3 11.9-3.8 12.8-11.3Z" fill="#fff" />
        <path
          d="M4.8 19.2c1.7-4.7 5.1-8.5 9.9-10.8"
          fill="none"
          stroke="#7a4300"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  "islam-tarihi": {
    background: fade("#2fa39a", "#12645f"),
    drawing: (
      <path
        d="M4 19V8.6L5 6l1 2.6V19ZM18 19V8.6L19 6l1 2.6V19ZM7.4 19v-5.6h9.2V19h-2.9v-1.8a1.7 1.7 0 0 0-3.4 0V19ZM7.8 12.4c0-3 2.7-3.9 4.2-6.6 1.5 2.7 4.2 3.6 4.2 6.6Z"
        fill="#eafff9"
      />
    ),
  },
  "onemli-sahsiyetler": {
    background: fade("#7fb2e5", "#3f73b8"),
    drawing: (
      <path
        d="M12 4.8a3.9 3.9 0 1 1 0 7.8 3.9 3.9 0 0 1 0-7.8ZM4.9 19.4c.4-3.7 3.2-5.6 7.1-5.6s6.7 1.9 7.1 5.6Z"
        fill="#fff"
      />
    ),
  },
  besiktas: { background: halves("#17171a", "#d9d9dd"), drawing: BALL },
  fenerbahce: { background: halves("#ffdf2e", "#14306f"), drawing: BALL },
  galatasaray: { background: halves("#a8192e", "#fdb912"), drawing: BALL },
  trabzonspor: { background: halves("#7d1f3f", "#58aee0"), drawing: BALL },
  "milli-takimlar": { background: fade("#45c07a", "#1d8a50"), drawing: BALL },
  "sampiyonlar-ligi": {
    background: fade("#3446b8", "#101850"),
    drawing: (
      <path
        d="m12 4.4 2.35 4.9 5.35.7-3.95 3.7 1 5.3L12 16.4 7.25 19l1-5.3L4.3 10l5.35-.7Z"
        fill="#fff"
      />
    ),
  },
  "premier-lig": { background: fade("#8a4fc4", "#451a78"), drawing: BALL },
  "la-liga": { background: fade("#ff8a5c", "#e0402f"), drawing: BALL },
  "serie-a": { background: fade("#45b4e8", "#1769b5"), drawing: BALL },
  candy: {
    background: fade("#ff8fb1", "#ee4f83"),
    drawing: (
      <g transform="rotate(-35 12 12)">
        <path d="M7.5 12 2.8 8.3v7.4ZM16.5 12l4.7-3.7v7.4Z" fill="#ffe3ec" />
        <circle cx="12" cy="12" r="5" fill="#fff" />
        <path
          d="M9.7 7.6c1.9 2.7 1.9 6.1 0 8.8M13.9 7.4c1.9 2.9 1.9 6.3 0 9.2"
          fill="none"
          stroke="#ee4f83"
          strokeWidth="1.5"
        />
      </g>
    ),
  },
  tree: {
    background: fade("#c5e8a4", "#86c565"),
    drawing: (
      <>
        <rect x="11" y="16" width="2" height="4.2" rx="0.6" fill="#7b4b2a" />
        <path d="m12 3.6 4.2 5.6H7.8Z" fill="#2f8f4e" />
        <path d="m12 6.8 5.2 6.2H6.8Z" fill="#27804a" />
        <path d="m12 10.4 6.2 6.8H5.8Z" fill="#1f6e3f" />
      </>
    ),
  },
  other: {
    background: fade("#a3a3a8", "#66666c"),
    drawing: <circle cx="12" cy="12" r="4" fill="#fff" />,
  },
} satisfies Record<string, StickerDesign>;

export type StickerName = keyof typeof STICKERS;

export function isStickerName(value: string): value is StickerName {
  return Object.hasOwn(STICKERS, value);
}

export function getStickerDesign(name: StickerName): StickerDesign {
  return STICKERS[name];
}
