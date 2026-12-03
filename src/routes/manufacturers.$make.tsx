import { createFileRoute } from "@tanstack/react-router";
import { ManufacturersPage } from "@/components/discovery-pages";
import { seo, makes } from "@/lib/catalog";
import { notFound } from "@tanstack/react-router";
export const Route = createFileRoute("/manufacturers/$make")({
  loader: ({ params }) => {
    if (!makes.includes(params.make)) throw notFound();
    return params.make;
  },
  head: ({ params }) =>
    seo(`${params.make} Parts`, `Browse models and OEM part examples for ${params.make}.`),
  component: Page,
});
function Page() {
  const make = Route.useLoaderData();
  return <ManufacturersPage make={make} />;
}
