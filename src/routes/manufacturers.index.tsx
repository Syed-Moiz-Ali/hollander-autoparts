import { createFileRoute } from "@tanstack/react-router";
import { ManufacturersPage } from "@/components/discovery-pages";
import { seo } from "@/lib/catalog";
export const Route = createFileRoute("/manufacturers/")({
  head: () =>
    seo(
      "Shop by Manufacturer",
      "Browse automotive parts by manufacturers at Hollander Auto Parts.",
    ),
  component: ManufacturersPage,
});
