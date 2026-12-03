import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { InquiryForm } from "@/components/inquiry-pages";
import { seo } from "@/lib/catalog";
export const Route = createFileRoute("/request-part")({
  validateSearch: z.object({ part: z.string().optional() }),
  head: () =>
    seo(
      "Request a Part",
      "Prepare a demonstration automotive parts inquiry with Hollander Auto Parts.",
    ),
  component: Page,
});
function Page() {
  const { part } = Route.useSearch();
  return <InquiryForm kind="part" initialPart={part ?? ""} />;
}
