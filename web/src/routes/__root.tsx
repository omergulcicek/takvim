import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";

import bricolageCss from "@fontsource-variable/bricolage-grotesque/index.css?url";
import interCss from "@fontsource-variable/inter/index.css?url";
import { NuqsAdapter } from "nuqs/adapters/tanstack-router";

import { seoHeadMeta } from "@/config/seo.config";

import appCss from "@/styles/tailwind.css?url";

import { Providers } from "@/providers";
import TanStackQueryDevtools from "@/providers/devtools";

import { SiteLayout } from "@/components/layout/SiteLayout";
import { DefaultCatchBoundary } from "@/components/shared/DefaultCatchBoundary";
import { NotFound } from "@/components/shared/NotFound";

interface RouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0f0d0c" },
      ...seoHeadMeta(),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: interCss },
      { rel: "stylesheet", href: bricolageCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <NuqsAdapter>
      <Providers>
        <SiteLayout>
          <Outlet />
        </SiteLayout>
      </Providers>
    </NuqsAdapter>
  );
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className="dark h-full" style={{ colorScheme: "dark" }}>
      <head>
        <HeadContent />
      </head>
      <body
        className="flex min-h-full flex-col font-sans [overflow-wrap:anywhere] antialiased"
        suppressHydrationWarning
      >
        {children}
        {import.meta.env.DEV ? (
          <TanStackDevtools
            config={{ position: "bottom-right" }}
            plugins={[
              {
                name: "TanStack Router",
                render: <TanStackRouterDevtoolsPanel />,
              },
              TanStackQueryDevtools,
            ]}
          />
        ) : null}
        <Scripts />
      </body>
    </html>
  );
}
