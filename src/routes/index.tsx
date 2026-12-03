import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Truck,
  ScanLine,
  Recycle,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PartsFinder } from "@/components/parts-finder";
import { ProductCard } from "@/components/product-card";
import { categories, products, seo } from "@/lib/catalog";
export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Genuine Parts. Renewed Possibilities.",
      "Discover genuine OEM, recycled and replacement automotive parts. Find the right part by vehicle, manufacturer or OEM number.",
    ),
  component: Home,
});
function Home() {
  return (
    <main>
      <section className="hero">
        <img
          className="hero-photo"
          src="/images/silver-porsche.jpg"
          alt="Silver Porsche 911 in an industrial automotive setting"
          fetchPriority="high"
        />
        <div className="container-wide hero-content">
          <div className="eyebrow">Genuine parts. Renewed possibilities.</div>
          <h1>
            ENGINEERED FOR
            <br />
            THE ROAD <span>AHEAD.</span>
          </h1>
          <p className="hero-copy">
            Original engineering. Uncompromising potential.
            <br />
            Discover genuine OEM parts for whatever comes next.
          </p>
          <div className="flex gap-3 mt-8">
            <Button asChild variant="automotive">
              <a href="#parts-finder">
                Find Your Parts
                <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="hero">
              <Link to="/inventory">
                Explore Inventory
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
        <div className="container-wide hero-bottom">
          <span>PRECISION IN EVERY PART. PURPOSE IN EVERY MILE.</span>
          <div className="hero-counter">
            <span className="text-carbon-foreground">OEM</span>
            <span>/ RECYCLED</span>
          </div>
        </div>
      </section>
      <PartsFinder />
      <div className="trust-strip">
        <div className="container-wide trust-items">
          {[
            {
              icon: ShieldCheck,
              title: "Genuine OEM Selection",
              sub: "Original manufacturer engineering",
            },
            {
              icon: ScanLine,
              title: "Fitment Comes First",
              sub: "Confirm compatibility before ordering",
            },
            { icon: Truck, title: "Delivery, Considered", sub: "Parcel and freight inquiries" },
            {
              icon: Recycle,
              title: "A Smarter Second Life",
              sub: "Keep quality components in use",
            },
          ].map(({ icon: Icon, title, sub }) => (
            <div className="trust-item" key={title}>
              <Icon />
              <div>
                <strong>{title}</strong>
                <span>{sub}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <section className="section">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Built for your next move</div>
              <h2>Every part. A possibility.</h2>
              <p>Find the components that keep your world moving.</p>
            </div>
            <Link to="/categories" className="text-link">
              All Categories
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="category-grid">
            {categories.slice(0, 4).map((c, i) => (
              <Link
                className="category-tile"
                key={c.slug}
                to="/categories/$category"
                params={{ category: c.slug }}
              >
                <img src={c.image} alt={c.name} loading="lazy" />
                <div className="category-text">
                  <div className="text-[9px] text-titanium mb-3">0{i + 1} / COMPONENTS</div>
                  <h3>{c.short}</h3>
                  <p>Explore Parts</p>
                  <ArrowUpRight className="category-arrow size-5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section inventory-section">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Selected for the road ahead</div>
              <h2>Featured inventory.</h2>
              <p>A closer look at original automotive engineering.</p>
            </div>
            <Link to="/inventory" className="text-link">
              Explore All Parts
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="product-grid">
            {products.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <p className="demo-note mt-5">
            Demonstration listings · Illustrative Unsplash photography · Confirm exact fitment,
            availability and terms before purchase.
          </p>
        </div>
      </section>
      <section className="makes-band">
        <div className="container-wide">
          <div className="flex justify-between items-center">
            <div>
              <div className="eyebrow">Your vehicle. Your starting point.</div>
              <h2 className="text-2xl mt-3">Made for your make.</h2>
            </div>
            <Link to="/manufacturers" className="text-link">
              All Manufacturers
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="makes-grid">
            {["BMW", "Mercedes-Benz", "Audi", "Porsche", "Toyota", "Volkswagen"].map((m) => (
              <Link key={m} className="make-link" to="/manufacturers/$make" params={{ make: m }}>
                {m === "Mercedes-Benz" ? (
                  <span className="text-lg">Mercedes-Benz</span>
                ) : m === "Volkswagen" ? (
                  <span className="text-lg">Volkswagen</span>
                ) : (
                  m
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="editorial">
        <img
          src="/images/automotive-workshop.jpg"
          alt="Close-up of precision engine components and drive belts"
          loading="lazy"
        />
        <div className="editorial-copy">
          <div className="eyebrow">Original quality. Lasting purpose.</div>
          <h2>
            Great engineering
            <br />
            deserves a second life.
          </h2>
          <p>
            OEM components were designed for your vehicle from the beginning. Choosing a genuine
            recycled part keeps that original engineering on the road—and valuable materials out of
            the waste stream.
          </p>
          <Button asChild variant="hero">
            <Link to="/about">
              The Hollander Approach
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <div className="eyebrow">From discovery to delivery</div>
              <h2>Your next chapter. In three steps.</h2>
            </div>
          </div>
          <div className="process-grid">
            {[
              {
                title: "Find your fit.",
                text: "Start with your make, model and year, or search by an OEM part number.",
              },
              {
                title: "Know your part.",
                text: "Review specifications and ask for exact compatibility, condition and inspection details.",
              },
              {
                title: "Make your next move.",
                text: "Build an inquiry and confirm availability, delivery costs and terms with a specialist.",
              },
            ].map((s, i) => (
              <div key={s.title}>
                <div className="process-number">
                  0{i + 1}
                  <ArrowUpRight className="float-right size-6 mt-3" />
                </div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section inventory-section">
        <div className="container-wide">
          <div className="section-heading">
            <div>
              <div className="eyebrow">Fresh perspectives</div>
              <h2>New in the collection.</h2>
            </div>
            <Link to="/inventory" search={{ sort: "newest" }} className="text-link">
              View New Arrivals
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="product-grid">
            {products.slice(4, 8).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container-wide max-w-4xl">
          <div className="section-heading">
            <div>
              <div className="eyebrow">A little clarity goes a long way</div>
              <h2>Good questions. Straight answers.</h2>
            </div>
            <Link to="/faq" className="text-link">
              All FAQs
              <ChevronRight className="size-4" />
            </Link>
          </div>
          {[
            {
              q: "How do I know a part fits my vehicle?",
              a: "Compare the OEM number, model, year and engine specification. Exact interchange and fitment must be confirmed before ordering; a make and model match alone is not a guarantee.",
            },
            {
              q: "What is a recycled OEM part?",
              a: "An original manufacturer component recovered from another vehicle for reuse. Condition and inspection details should be reviewed individually.",
            },
            {
              q: "Can you help me find a hard-to-find part?",
              a: "Create a part inquiry with your vehicle details and the part or OEM number. This demonstration site lets you preview that request without sending it to a supplier.",
            },
          ].map((x) => (
            <details className="faq-item" key={x.q}>
              <summary>{x.q}</summary>
              <p className="text-xs text-muted-foreground leading-7">{x.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
