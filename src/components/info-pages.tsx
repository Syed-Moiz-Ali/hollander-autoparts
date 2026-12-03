import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageIntro } from "./catalog-page";
export const faqItems = [
  {
    q: "What are recycled OEM parts?",
    a: "OEM means original equipment manufacturer. Recycled OEM parts are original vehicle components recovered for reuse, rather than newly manufactured replacements. Each part’s condition and suitability need individual assessment.",
  },
  {
    q: "How can I confirm compatibility?",
    a: "Match the original OEM number and provide your VIN, vehicle year, model, trim and engine specification. Exact interchange must be verified by a supplier before ordering.",
  },
  {
    q: "What do condition grades mean?",
    a: "In this demonstration, Grade A is a higher-condition example and Grade B may show more wear. These labels are not proof of inspection. Actual photographs and written condition reports are essential.",
  },
  {
    q: "Is the inventory real and available to purchase?",
    a: "No. All listings are clearly identified demonstration inventory. Prices, OEM numbers, donor mileage and grades are sample data; availability has not been verified. No payments or live orders are accepted.",
  },
  {
    q: "Are warranties included?",
    a: "No warranty is promised on demonstration listings. For a real order, ask the supplier for written coverage, duration, exclusions and claim procedures before paying.",
  },
  {
    q: "How are shipping costs calculated?",
    a: "Real shipping quotes depend on part weight, size, destination and delivery access. Engines and transmissions may require palletized freight. Shipping and tax are not included in demonstration prices.",
  },
  {
    q: "Can I request a part that is not listed?",
    a: "Yes. The request form creates a downloadable inquiry draft with your vehicle and part details. Nothing is sent to a supplier in this demo.",
  },
  {
    q: "How long are my saved parts kept?",
    a: "The wishlist and inquiry cart remain available while you navigate during this browsing session. Reloading the website resets this demonstration state.",
  },
];
const policies: Record<
  string,
  { title: string; intro: string; sections: { title: string; text: string }[] }
> = {
  "shipping-returns": {
    title: "Shipping & Returns",
    intro: "Know the journey before your part starts its own.",
    sections: [
      {
        title: "Demonstration status",
        text: "This website does not dispatch products or accept live purchases. Shipping and return terms shown here are guidance for questions to ask, not binding supplier promises.",
      },
      {
        title: "Parcel and freight delivery",
        text: "For a live order, confirm the shipping method, destination, liftgate or commercial access requirements, packaging, transit estimate and the full shipping price in writing.",
      },
      {
        title: "Receiving your part",
        text: "Check packaging and the component on arrival. Photograph visible damage and report it promptly under the carrier and supplier’s actual procedures. Retain packaging until the issue is resolved.",
      },
      {
        title: "Before making a return",
        text: "Confirm the return window, authorization process, eligibility, shipping responsibility and any restocking charges before ordering. No return window or free return is promised on this demo.",
      },
    ],
  },
  warranty: {
    title: "Warranty Information",
    intro: "Confidence begins with clearly defined coverage.",
    sections: [
      {
        title: "No demo warranty",
        text: "Sample listings do not carry a verified warranty. Condition grades, photographs and mileage are illustrative and do not constitute a certification or guarantee.",
      },
      {
        title: "Get written coverage",
        text: "Ask the seller which components are covered, how long coverage lasts, what installation requirements apply, and whether labor, fluids, transport or consequential damage are excluded.",
      },
      {
        title: "Fitment and installation",
        text: "Use a qualified technician and verify part numbers, interchange and fitment before installation. Keep invoices and any test results required by the seller’s actual policy.",
      },
      {
        title: "Claims and assistance",
        text: "For a real purchase, the supplier’s written terms determine the claim process. Obtain their contact details and evidence requirements before payment.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    intro: "A transparent overview of this demonstration experience.",
    sections: [
      {
        title: "Scope",
        text: "This is a prototype privacy notice, not a finalized legal policy for a live marketplace. A production service requires a reviewed notice identifying its actual operator and applicable jurisdictions.",
      },
      {
        title: "Information entered into forms",
        text: "Inquiry details entered here are used in the browser to prepare a downloadable text draft. This implementation does not transmit that draft to a supplier. Avoid entering sensitive information into a demonstration.",
      },
      {
        title: "Wishlist and inquiry cart",
        text: "Saved parts and cart selections are held in temporary browsing-session memory. They are not stored as a customer account and reset when the page reloads.",
      },
      {
        title: "Hosting and third-party resources",
        text: "Website hosting may process technical access information under its own policies. Fonts are provided by Google Fonts; photos are sourced from Unsplash and served through this website’s media hosting.",
      },
      {
        title: "Production policy requirements",
        text: "Before launch, document retention, analytics, payment processors, customer rights, cookies, security practices and the operator’s privacy contact. These details are not established in this demo.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "Clear expectations for a demonstration marketplace.",
    sections: [
      {
        title: "Demonstration only",
        text: "This website is a design and functionality demonstration. Listings, prices, part numbers, condition grades and donor information are examples. Nothing here is an offer of verified stock or a binding sale.",
      },
      {
        title: "No live orders or payments",
        text: "Adding parts to an inquiry cart or preparing a request does not create a purchase contract, reserve stock, collect payment or send an inquiry to a supplier.",
      },
      {
        title: "Compatibility and technical information",
        text: "Vehicle matches are illustrative and must not be relied on for installation. Verify OEM and interchange numbers, VIN, engine and trim with a qualified supplier.",
      },
      {
        title: "Trademarks and photography",
        text: "Vehicle manufacturer names belong to their respective owners and are used for descriptive identification only. No sponsorship or manufacturer affiliation is implied. Photography is sourced from Unsplash.",
      },
      {
        title: "Before production launch",
        text: "A live marketplace requires reviewed terms covering its actual operator, sales process, jurisdiction, payments, delivery, warranties, returns and dispute resolution. These demo terms do not replace legal advice.",
      },
    ],
  },
};
export function InfoPage({ kind }: { kind: string }) {
  if (kind === "about")
    return (
      <>
        <PageIntro
          title="Original Engineering. Renewed Purpose."
          description="A more considered approach to automotive parts. For the road ahead—and the resources behind it."
        />
        <section className="editorial">
          <img src="/images/automotive-workshop.jpg" alt="Precision automotive engine components" />
          <div className="editorial-copy">
            <div className="eyebrow">The Hollander approach</div>
            <h2>
              The part still
              <br />
              has a story to tell.
            </h2>
            <p>
              Great components don’t lose their purpose when a vehicle reaches the end of its
              journey. Reuse keeps original engineering in circulation and helps reduce the demand
              for newly produced materials.
            </p>
            <Button asChild variant="hero">
              <Link to="/inventory">
                Explore the Collection
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </section>
        <div className="container-wide prose-content">
          <h2>Clarity over claims.</h2>
          <p>
            A trustworthy parts purchase starts with accurate fitment, honest condition information
            and clear terms. Request actual photos, test documentation, OEM references and supplier
            warranties before ordering.
          </p>
          <h2>A responsible second life.</h2>
          <p>
            Reusing suitable automotive components can reduce waste and preserve embodied materials.
            We make no quantified environmental or certification claims for these sample products.
          </p>
          <h2>About this marketplace.</h2>
          <p>
            Hollander Auto Parts is presented here as a demonstration marketplace. This experience
            does not establish business history, supplier verification, certifications or
            manufacturer affiliation. Inventory is illustrative, not live stock.
          </p>
        </div>
      </>
    );
  if (kind === "faq")
    return (
      <>
        <PageIntro
          title="Questions, Answered."
          description="Straightforward information for a more confident next step."
        />
        <main className="container-wide prose-content">
          {faqItems.map((x) => (
            <details className="faq-item" key={x.q}>
              <summary>{x.q}</summary>
              <p>{x.a}</p>
            </details>
          ))}
        </main>
      </>
    );
  const p = policies[kind];
  if (!p) return null;
  return (
    <>
      <PageIntro title={p.title} description={p.intro} />
      <main className="container-wide prose-content">
        <p className="demo-note">
          Demonstration guidance · Requires business and legal review before launch
        </p>
        {p.sections.map((s) => (
          <section key={s.title}>
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </section>
        ))}
      </main>
    </>
  );
}
