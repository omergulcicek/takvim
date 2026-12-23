# Takvim web

[takvim.omergulcicek.com](https://takvim.omergulcicek.com) sitesi ve `.ics` adresleri. TanStack Start, React, Tailwind CSS ve Supabase ile yazıldı. Projenin tanıtımı [ana README'de](../README.tr.md).

## Çalıştırma

Node.js 20.9 ya da üstü ve pnpm gerekir.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

`.env.local` içindeki Supabase değerlerini kendi projenden doldur. Site `http://localhost:3000` adresinde açılır.

## Kontrol

```bash
pnpm typecheck
pnpm lint
pnpm knip
pnpm build
```
