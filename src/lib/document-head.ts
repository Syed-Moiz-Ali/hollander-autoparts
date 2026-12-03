import { useEffect } from "react";
import { useRouter, useRouterState } from "@tanstack/react-router";

type MetaEntry = {
  charSet?: string;
  name?: string;
  property?: string;
  title?: string;
  content?: string;
};

type HeadResult = { meta?: MetaEntry[] };
type HeadFn = (ctx: Record<string, unknown>) => HeadResult | undefined;

const DEFAULT_META: MetaEntry[] = [
  { title: "Hollander Auto Parts" },
  {
    name: "description",
    content: "Genuine parts. Renewed possibilities. Discover OEM and recycled automotive parts.",
  },
  { property: "og:title", content: "Hollander Auto Parts" },
  { property: "og:description", content: "Explore genuine OEM and recycled automotive parts." },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary_large_image" },
];

/**
 * Applies the active route's `head()` metadata to the document in this
 * client-rendered app. The deepest matched route that declares a title wins,
 * falling back to the site defaults.
 */
export function useDocumentHead() {
  const router = useRouter();
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const routesById = router.routesById as unknown as Record<
      string,
      { options?: { head?: HeadFn } } | undefined
    >;
    const matches = router.state.matches;

    for (let index = matches.length - 1; index >= 0; index--) {
      const match = matches[index];
      if (!match) continue;

      const head = routesById[match.routeId]?.options?.head;
      if (!head) continue;

      const result = head({
        params: match.params,
        loaderData: (match as { loaderData?: unknown }).loaderData,
      });
      if (result?.meta?.some((entry) => entry.title)) {
        applyMeta(result.meta);
        return;
      }
    }

    applyMeta(DEFAULT_META);
  }, [pathname, router]);
}

function applyMeta(entries: MetaEntry[]) {
  const title = entries.find((entry) => entry.title)?.title;
  if (title) document.title = title;

  for (const entry of entries) {
    if (entry.title || entry.charSet) continue;

    const key = entry.name ? "name" : entry.property ? "property" : undefined;
    const value = entry.name ?? entry.property;
    if (!key || !value) continue;

    let element = document.head.querySelector<HTMLMetaElement>(`meta[${key}="${value}"]`);
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(key, value);
      document.head.appendChild(element);
    }
    element.setAttribute("content", entry.content ?? "");
  }
}
