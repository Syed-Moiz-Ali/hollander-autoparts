import { createFileRoute, notFound } from "@tanstack/react-router";
import { CatalogPage } from "@/components/catalog-page";
import { seo, categories } from "@/lib/catalog";
export const Route = createFileRoute("/categories/$category")({
  loader: ({ params }) => {
    const c = categories.find((x) => x.slug === params.category);
    if (!c) throw notFound();
    return c;
  },
  head: ({ params }) =>
    seo(
      `${categories.find((x) => x.slug === params.category)?.name ?? "Category"} Parts`,
      "Discover recycled OEM and replacement part examples by automotive system.",
    ),
  component: Page,
});
function Page() {
  const c = Route.useLoaderData();
  return <CatalogPage title={c.name} initial={{ category: c.slug }} />;
}
