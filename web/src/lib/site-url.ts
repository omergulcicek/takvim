export const DEFAULT_SITE_URL = "https://takvim.omergulcicek.com";

export function getSiteUrl(): string {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return DEFAULT_SITE_URL;
}

export function getSiteHostname(): string {
  return new URL(getSiteUrl()).hostname;
}

export function toAbsoluteUrl(path: string, origin: string = getSiteUrl()): string {
  return `${origin}${path.startsWith("/") ? path : `/${path}`}`;
}

export function toWebcalUrl(httpsUrl: string): string {
  return httpsUrl.replace(/^https?:\/\//i, "webcal://");
}
