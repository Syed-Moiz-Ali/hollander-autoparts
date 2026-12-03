import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CatalogPage } from "@/components/catalog-page";
import { seo } from "@/lib/catalog";
const schema = z.object({
  q: z.string().optional(),
  make: z.string().optional(),
  model: z.string().optional(),
  year: z.string().optional(),
  category: z.string().optional(),
  sort: z.string().optional(),
  trim: z.string().optional(),
  engine: z.string().optional(),
});
export const Route = createFileRoute("/inventory")({
  validateSearch: schema,
  head: () =>
    seo(
      "All Parts Inventory",
      "Search genuine OEM, recycled and replacement automotive demonstration inventory.",
    ),
  component: Page,
});
function Page() {
  const search = Route.useSearch();
  const initial = {
    q: search.q ?? "",
    make: search.make ?? "",
    model: search.model ?? "",
    year: search.year ?? "",
    category: search.category ?? "",
    sort: search.sort ?? "",
    trim: search.trim ?? "",
    engine: search.engine ?? "",
  };
  return <CatalogPage key={JSON.stringify(search)} title="All Parts Inventory" initial={initial} />;
}
