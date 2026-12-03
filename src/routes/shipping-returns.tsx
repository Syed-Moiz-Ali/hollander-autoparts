import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-pages";
import { seo } from "@/lib/catalog";
export const Route = createFileRoute("/shipping-returns")({
  head: () =>
    seo(
      "Shipping & Returns",
      "Shipping & Returns for the Hollander Auto Parts demonstration marketplace.",
    ),
  component: Page,
});
function Page() {
  return <InfoPage kind="shipping-returns" />;
}
