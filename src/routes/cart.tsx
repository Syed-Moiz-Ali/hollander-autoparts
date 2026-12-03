import { createFileRoute } from "@tanstack/react-router";
import { CartPage } from "@/components/inquiry-pages";
import { seo } from "@/lib/catalog";
export const Route = createFileRoute("/cart")({
  head: () =>
    seo(
      "Your Inquiry Cart",
      "Keep track of selected automotive parts in your Hollander demonstration session.",
    ),
  component: CartPage,
});
