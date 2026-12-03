import { createFileRoute, notFound } from "@tanstack/react-router";
import { CatalogPage } from "@/components/catalog-page";
import { seo, models } from "@/lib/catalog";
export const Route = createFileRoute("/vehicles/$make/$model")({
  loader: ({ params }) => {
    if (!models[params.make]?.includes(params.model)) throw notFound();
  },
  head: ({ params }) =>
    seo(
      `${params.make} ${params.model} Parts`,
      "Explore vehicle-specific OEM part examples and verify exact compatibility.",
    ),
  component: Page,
});
function Page() {
  const { make, model } = Route.useParams();
  return <CatalogPage title={`${make} ${model} Parts`} initial={{ make, model }} />;
}
