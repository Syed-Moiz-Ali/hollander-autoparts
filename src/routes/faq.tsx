import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-pages";
import { seo } from "@/lib/catalog";
export const Route = createFileRoute("/faq")({
  head: () =>
    seo(
      "Frequently Asked Questions",
      "Frequently Asked Questions for the Hollander Auto Parts demonstration marketplace.",
    ),
  component: Page,
});
function Page() {
  return <InfoPage kind="faq" />;
}
