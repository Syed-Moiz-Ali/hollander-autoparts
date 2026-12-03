import { createFileRoute } from "@tanstack/react-router";
import { WishlistPage } from "@/components/inquiry-pages";
import { seo } from "@/lib/catalog";
export const Route = createFileRoute("/wishlist")({
  head: () =>
    seo(
      "Your Wishlist",
      "Keep track of selected automotive parts in your Hollander demonstration session.",
    ),
  component: WishlistPage,
});
