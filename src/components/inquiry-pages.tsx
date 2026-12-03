import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Heart,
  ShoppingBag,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  CheckCircle,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { products, money } from "@/lib/catalog";
import { useMarketplace } from "./marketplace-context";
import { PageIntro } from "./catalog-page";
import { ProductCard } from "./product-card";
export function WishlistPage() {
  const { wishlist } = useMarketplace();
  const items = products.filter((p) => wishlist.includes(p.id));
  return (
    <>
      <PageIntro
        title="Your Wishlist"
        description="A few possibilities worth keeping. Save the parts for your next move."
      />
      <main className="container-wide section">
        {items.length ? (
          <div className="product-grid">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Heart size={40} />
            <h2>Your next find is out there.</h2>
            <p>No saved parts yet.</p>
            <Button asChild variant="carbon">
              <Link to="/inventory">
                Explore Inventory
                <ArrowRight />
              </Link>
            </Button>
          </div>
        )}
        <p className="demo-note mt-7">Wishlist is kept during this browsing session.</p>
      </main>
    </>
  );
}
export function CartPage() {
  const { cart, updateQuantity } = useMarketplace();
  const total = cart.reduce(
    (t, x) => t + (products.find((p) => p.id === x.id)?.price ?? 0) * x.quantity,
    0,
  );
  return (
    <>
      <PageIntro
        title="Your Inquiry Cart"
        description="Bring your selected parts together. Confirm fitment, condition and pricing before you commit."
      />
      <main className="container-wide">
        {cart.length ? (
          <div className="cart-layout">
            <div>
              {cart.map((x) => {
                const p = products.find((p) => p.id === x.id);
                if (!p) return null;
                return (
                  <div className="cart-row" key={x.id}>
                    <Link to="/products/$id" params={{ id: p.id }}>
                      <img src={p.image} alt={p.name} />
                    </Link>
                    <div>
                      <Link to="/products/$id" params={{ id: p.id }}>
                        <h3 className="text-base">{p.name}</h3>
                      </Link>
                      <p className="text-xs text-muted-foreground mt-2">
                        {p.make} · OEM {p.oem}
                      </p>
                      <span className="text-xs mt-2 block">{money(p.price)} / part · Demo</span>
                    </div>
                    <div>
                      <div className="flex border items-center">
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Decrease ${p.name} quantity`}
                          onClick={() => updateQuantity(x.id, x.quantity - 1)}
                        >
                          <Minus />
                        </Button>
                        <span className="w-7 text-center text-xs">{x.quantity}</span>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Increase ${p.name} quantity`}
                          onClick={() => updateQuantity(x.id, x.quantity + 1)}
                        >
                          <Plus />
                        </Button>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-2 text-muted-foreground"
                        onClick={() => updateQuantity(x.id, 0)}
                      >
                        <Trash2 />
                        Remove
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
            <aside className="cart-summary">
              <h2>Inquiry summary.</h2>
              <div className="flex justify-between text-xs border-b pb-5">
                <span>{cart.reduce((a, b) => a + b.quantity, 0)} selected parts</span>
                <span>{money(total)}</span>
              </div>
              <div className="flex justify-between text-xs pt-5">
                <span>Shipping & tax</span>
                <span>To be quoted</span>
              </div>
              <div className="flex justify-between mt-6 font-display text-xl">
                <span>Sample subtotal</span>
                <span>{money(total)}</span>
              </div>
              <Button asChild variant="carbon" className="w-full mt-7">
                <Link to="/checkout">
                  Prepare Quote Request
                  <ArrowRight />
                </Link>
              </Button>
              <p className="demo-note mt-5">
                No payment is collected. All pricing and availability are demonstration examples.
              </p>
            </aside>
          </div>
        ) : (
          <div className="empty-state">
            <ShoppingBag size={40} />
            <h2>A fresh start.</h2>
            <p>Your inquiry cart is empty.</p>
            <Button asChild variant="carbon">
              <Link to="/inventory">
                Find Your Parts
                <ArrowRight />
              </Link>
            </Button>
          </div>
        )}
      </main>
    </>
  );
}
export function InquiryForm({
  kind = "part",
  initialPart = "",
}: {
  kind?: "part" | "contact" | "checkout";
  initialPart?: string;
}) {
  const { cart } = useMarketplace();
  const [done, setDone] = useState(false);
  const [summary, setSummary] = useState("");
  const title =
    kind === "checkout"
      ? "Prepare Your Quote Request"
      : kind === "contact"
        ? "Let’s Talk."
        : "Find the Part You Need.";
  const description =
    kind === "checkout"
      ? "The next step is clarity. Review your selected parts and prepare your inquiry."
      : kind === "contact"
        ? "For fitment questions, sourcing inquiries and partnership conversations."
        : "Some parts take a little more searching. Start with the details you know.";
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      `Hollander Auto Parts — ${kind} inquiry draft`,
      ...Array.from(data.entries()).map(([k, v]) => `${k}: ${String(v)}`),
      ...cart.map((x) => {
        const p = products.find((p) => p.id === x.id);
        return p ? `${x.quantity} × ${p.name} · OEM ${p.oem}` : "";
      }),
    ].join("\n");
    setSummary(text);
    setDone(true);
  }
  function download() {
    const url = URL.createObjectURL(new Blob([summary], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "hollander-inquiry.txt";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <>
      <PageIntro title={title} description={description} />
      <main className="container-wide content-layout">
        <div>
          {done ? (
            <div className="py-10">
              <CheckCircle className="size-12 mb-6" />
              <h2 className="text-3xl">Your inquiry draft is ready.</h2>
              <p className="text-sm text-muted-foreground leading-7 mt-5">
                Nothing has been sent. Download your request to keep a copy. Live supplier messaging
                is not connected in this demonstration.
              </p>
              <Button variant="carbon" className="mt-7" onClick={download}>
                <Download />
                Download Inquiry
              </Button>
              <Button variant="outline" className="ml-3 mt-7" onClick={() => setDone(false)}>
                Edit Details
              </Button>
            </div>
          ) : (
            <form className="form-grid" onSubmit={submit}>
              <div>
                <label className="field-label" htmlFor="full-name">
                  Full name *
                </label>
                <input
                  className="input-field"
                  id="full-name"
                  name="Name"
                  required
                  autoComplete="name"
                />
              </div>
              <div>
                <label className="field-label" htmlFor="email">
                  Email address *
                </label>
                <input
                  className="input-field"
                  id="email"
                  name="Email"
                  required
                  type="email"
                  autoComplete="email"
                />
              </div>
              <div>
                <label className="field-label" htmlFor="phone">
                  Phone number
                </label>
                <input
                  className="input-field"
                  id="phone"
                  name="Phone"
                  type="tel"
                  autoComplete="tel"
                />
              </div>
              <div>
                <label className="field-label" htmlFor="postcode">
                  ZIP / Postcode
                </label>
                <input
                  className="input-field"
                  id="postcode"
                  name="Postcode"
                  autoComplete="postal-code"
                />
              </div>
              {kind !== "contact" && (
                <>
                  <div className="form-span">
                    <label className="field-label" htmlFor="vehicle-details">
                      Vehicle year, make & model *
                    </label>
                    <input
                      className="input-field"
                      id="vehicle-details"
                      name="Vehicle"
                      placeholder="e.g. 2020 BMW 3 Series"
                      required
                    />
                  </div>
                  <div className="form-span">
                    <label className="field-label" htmlFor="part-details">
                      Part name or OEM number *
                    </label>
                    <input
                      className="input-field"
                      id="part-details"
                      name="Part"
                      defaultValue={initialPart}
                      placeholder="e.g. Engine assembly"
                      required
                    />
                  </div>
                  <div className="form-span">
                    <label className="field-label" htmlFor="vin">
                      VIN (optional)
                    </label>
                    <input
                      className="input-field"
                      id="vin"
                      name="VIN"
                      minLength={17}
                      maxLength={17}
                      pattern="[A-HJ-NPR-Za-hj-npr-z0-9]{17}"
                    />
                  </div>
                </>
              )}
              <div className="form-span">
                <label className="field-label" htmlFor="message">
                  {kind === "contact" ? "Your message *" : "Additional details"}
                </label>
                <textarea
                  className="input-field"
                  id="message"
                  name="Message"
                  rows={5}
                  required={kind === "contact"}
                  placeholder="Condition preferences, engine type, trim or questions"
                />
              </div>
              <label className="form-span flex items-start gap-3 text-xs text-muted-foreground leading-6">
                <input type="checkbox" required className="mt-1" />I understand this creates a
                demonstration inquiry draft and does not send a message or place an order.
              </label>
              <Button variant="carbon" type="submit" className="form-span">
                Prepare Inquiry Draft
                <ArrowRight />
              </Button>
            </form>
          )}
        </div>
        <aside>
          <div className="eyebrow">A considered approach</div>
          <h2 className="text-3xl mt-5">
            Details make
            <br />
            the difference.
          </h2>
          <p className="text-xs text-muted-foreground leading-7 mt-5">
            The more we know about your vehicle and the component you need, the easier it is to find
            the right match.
          </p>
          <ul className="text-xs text-muted-foreground leading-8 mt-6">
            <li>01 / Vehicle make, model and year</li>
            <li>02 / Engine type and trim</li>
            <li>03 / Original OEM part number</li>
            <li>04 / VIN for exact fitment verification</li>
          </ul>
          {kind === "checkout" && (
            <div className="mt-8 border-t pt-6">
              <h3 className="text-lg">Your selected parts</h3>
              {cart.map((x) => {
                const p = products.find((p) => p.id === x.id);
                return p ? (
                  <p key={x.id} className="text-xs mt-4">
                    {x.quantity} × {p.name}
                  </p>
                ) : null;
              })}
            </div>
          )}
          <p className="demo-note mt-8 border-t pt-6">
            This marketplace is a demonstration. Business contact information, supplier messaging
            and payments are not connected.
          </p>
          <div className="flex gap-5 mt-6 text-xs">
            <Link to="/faq" className="underline">
              FAQs
            </Link>
            <Link to="/privacy" className="underline">
              Privacy
            </Link>
          </div>
        </aside>
      </main>
    </>
  );
}
