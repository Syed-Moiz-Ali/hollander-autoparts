import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "@/components/info-pages";
import { seo } from "@/lib/catalog";
export const Route = createFileRoute("/terms")({
  head: () =>
    seo(
      "Terms & Conditions",
      "Terms & Conditions for the Hollander Auto Parts demonstration marketplace.",
    ),
  component: Page,
});
function Page() {
  return <InfoPage kind="terms" />;
}
