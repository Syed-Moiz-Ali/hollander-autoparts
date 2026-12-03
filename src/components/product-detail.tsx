import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Heart,
  ShoppingBag,
  ArrowUpRight,
  ZoomIn,
  ShieldCheck,
  Truck,
  Check,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { products, money, type Product } from "@/lib/catalog";
import { useMarketplace } from "./marketplace-context";
import { ProductCard } from "./product-card";
export function ProductDetail({ product: p }: { product: Product }) {
  const { addCart, wishlist, toggleWish } = useMarketplace();
  const [zoom, setZoom] = useState(false);
  const [tab, setTab] = useState("specs");
  return (
    <main className="container-wide">
      <div className="breadcrumb pt-7">
        <Link to="/">Home</Link>
        <ArrowRight className="size-3" />
        <Link to="/inventory">Inventory</Link>
        <ArrowRight className="size-3" />
        {p.name}
      </div>
      <div className="detail-layout">
        <div>
          <div className="relative">
            <img
              className="detail-photo"
              src={p.image}
              alt={`${p.name} illustrative automotive photograph`}
              onClick={() => setZoom(true)}
            />
            <Button
              variant="secondary"
              size="icon"
              className="absolute bottom-4 right-4"
              onClick={() => setZoom(true)}
              aria-label="Zoom product photograph"
            >
              <ZoomIn />
            </Button>
          </div>
          <p className="demo-note mt-4">
            Illustrative Unsplash photograph, not a photograph of this exact part. Request actual
            part photos before ordering.
          </p>
        </div>
        <div className="detail-copy">
          <div className="eyebrow">{p.make} / Reimagined potential</div>
          <h1>{p.name}</h1>
          <div className="flex justify-between items-center">
            <span className="detail-price">{money(p.price)}</span>
            <span className="text-xs text-muted-foreground">USD · Demonstration price</span>
          </div>
          <p className="text-xs leading-7 text-muted-foreground mt-6">
            A sample {p.condition.toLowerCase()} component for the {p.year} {p.make} {p.model}.
            Exact compatibility, inspection history and availability must be confirmed by a
            supplier.
          </p>
          <div className="spec-table">
            <div className="flex justify-between border-b py-4 text-xs">
              <span className="text-muted-foreground">OEM part number</span>
              <span>{p.oem}</span>
            </div>
            <div className="flex justify-between border-b py-4 text-xs">
              <span className="text-muted-foreground">Condition</span>
              <span>
                {p.condition} · Sample Grade {p.grade}
              </span>
            </div>
            <div className="flex justify-between border-b py-4 text-xs">
              <span className="text-muted-foreground">Availability</span>
              <span>Unconfirmed · Demo listing</span>
            </div>
          </div>
          <div className="flex gap-3 mt-7">
            <Button variant="automotive" className="flex-1" onClick={() => addCart(p)}>
              <ShoppingBag />
              Add to Inquiry Cart
              <ArrowUpRight />
            </Button>
            <Button
              variant="outline"
              className="h-12 w-12"
              aria-label="Save product to wishlist"
              onClick={() => toggleWish(p.id)}
            >
              <Heart className={wishlist.includes(p.id) ? "fill-current" : ""} />
            </Button>
          </div>
          <Button asChild variant="outline" className="w-full mt-3 h-11">
            <Link to="/request-part" search={{ part: p.name }}>
              Request More Information
              <ArrowRight />
            </Link>
          </Button>
          <div className="flex gap-6 text-[10px] text-muted-foreground mt-6">
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-4" />
              Warranty to be confirmed
            </span>
            <span className="flex items-center gap-2">
              <Truck className="size-4" />
              Shipping quoted separately
            </span>
          </div>
        </div>
      </div>
      <div
        className="border-b grid grid-cols-2 sm:flex sm:gap-6"
        role="tablist"
        aria-label="Part information"
      >
        {["specs", "compatibility", "inspection", "delivery"].map((t) => (
          <Button
            key={t}
            variant="ghost"
            role="tab"
            aria-selected={tab === t}
            className={`rounded-none capitalize text-xs py-5 h-auto ${tab === t ? "border-b-2 border-foreground" : ""}`}
            onClick={() => setTab(t)}
          >
            {t === "specs" ? "Specifications" : t === "delivery" ? "Shipping & Warranty" : t}
          </Button>
        ))}
      </div>
      <div className="py-8 max-w-4xl">
        {tab === "specs" ? (
          <table className="spec-table">
            <tbody>
              {[
                ["Manufacturer", p.make],
                ["OEM number", p.oem],
                ["Interchange number", "Requires supplier verification"],
                ["Part type", p.condition],
                ["Sample quality grade", p.grade],
                [
                  "Sample donor mileage",
                  p.mileage ? `${p.mileage.toLocaleString()} mi` : "Not applicable / not provided",
                ],
              ].map(([k, v]) => (
                <tr key={k}>
                  <td>{k}</td>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : tab === "compatibility" ? (
          <>
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Make</th>
                  <th>Model</th>
                  <th>Year</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{p.make}</td>
                  <td>{p.model}</td>
                  <td>{p.year}</td>
                  <td>Example only · Verify fitment</td>
                </tr>
              </tbody>
            </table>
            <p className="demo-note mt-5">
              Provide VIN, engine, trim and the original OEM number for exact matching. No automatic
              interchange guarantee is provided.
            </p>
          </>
        ) : tab === "inspection" ? (
          <div className="prose-content py-0">
            <h2>Know the condition before you commit.</h2>
            <p>
              Grade A represents a higher-condition example; Grade B may show more wear. These are
              demonstration grades, not completed inspections. Request actual photographs, test
              results, donor mileage and any known defects from the supplier.
            </p>
          </div>
        ) : (
          <div className="prose-content py-0">
            <h2>Clear terms. No surprises.</h2>
            <p>
              Freight, delivery dates, warranty coverage and returns require a written supplier
              quote. This demo has no confirmed stock or warranty.
            </p>
            <div className="flex gap-5 mt-5 text-xs">
              <Link to="/shipping-returns" className="underline">
                Shipping & Returns
              </Link>
              <Link to="/warranty" className="underline">
                Warranty Information
              </Link>
            </div>
          </div>
        )}
      </div>
      <section className="section">
        <div className="section-heading">
          <h2>Keep exploring.</h2>
          <Link to="/inventory" className="text-link">
            All Parts
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="product-grid">
          {products
            .filter((x) => x.id !== p.id)
            .slice(0, 4)
            .map((x) => (
              <ProductCard key={x.id} product={x} />
            ))}
        </div>
      </section>
      <Dialog open={zoom} onOpenChange={setZoom}>
        <DialogContent className="max-w-5xl">
          <DialogTitle>{p.name} · Illustrative photograph</DialogTitle>
          <img className="zoom-image" src={p.image} alt={p.name} />
        </DialogContent>
      </Dialog>
    </main>
  );
}
