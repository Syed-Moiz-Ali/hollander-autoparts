import { createFileRoute } from "@tanstack/react-router";
import { CategoriesPage } from "@/components/discovery-pages";
import { seo } from "@/lib/catalog";
export const Route = createFileRoute("/categories/")({
  head: () =>
    seo("Shop by Category", "Browse automotive parts by categories at Hollander Auto Parts."),
  component: CategoriesPage,
});
