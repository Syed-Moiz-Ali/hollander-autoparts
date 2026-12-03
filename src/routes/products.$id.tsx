import { createFileRoute, notFound } from "@tanstack/react-router";
import { ProductDetail } from "@/components/product-detail";
import { products, seo } from "@/lib/catalog";
export const Route = createFileRoute("/products/$id")({
  loader: ({ params }) => {
    const p = products.find((x) => x.id === params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) =>
    seo(
      loaderData?.name ?? "Part Unavailable",
      loaderData
        ? `${loaderData.make} ${loaderData.name}. View sample OEM specifications and prepare a part inquiry.`
        : "This automotive part is unavailable.",
    ),
  component: Page,
});
function Page() {
  return <ProductDetail product={Route.useLoaderData()} />;
}
