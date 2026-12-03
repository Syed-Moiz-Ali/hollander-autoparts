import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Heart,
  ShoppingBag,
  Search,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useMarketplace } from "./marketplace-context";
import { categories, makes } from "@/lib/catalog";
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Hollander Auto Parts home">
      <span className="brand-symbol" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>
        <span className="brand-name">
          HOLLANDER<span className="text-primary">.</span>
        </span>
        <span className="brand-sub">AUTO PARTS</span>
      </span>
    </Link>
  );
}
export function SiteHeader() {
  const { pathname } = useLocation();
  const home = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<"categories" | "makes" | "mobile" | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const { wishlist, cart } = useMarketplace();
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 550);
    window.addEventListener("scroll", fn);
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    setMenu(null);
  }, [pathname]);
  return (
    <>
      <header className={`site-header ${!home || scrolled ? "solid" : ""}`}>
        <div className="container-wide header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            <Link to="/" className={`nav-link ${home ? "active" : ""}`}>
              Home
            </Link>
            <Link to="/inventory" className="nav-link">
              Shop Parts
            </Link>
            <Button
              variant="ghost"
              className="nav-link"
              aria-expanded={menu === "makes"}
              onClick={() => setMenu(menu === "makes" ? null : "makes")}
            >
              Vehicle Makes
              <ChevronDown className="size-3" />
            </Button>
            <Button
              variant="ghost"
              className="nav-link"
              aria-expanded={menu === "categories"}
              onClick={() => setMenu(menu === "categories" ? null : "categories")}
            >
              Categories
              <ChevronDown className="size-3" />
            </Button>
            <Link to="/about" className="nav-link">
              About Us
            </Link>
            <Link to="/contact" className="nav-link">
              Contact
            </Link>
          </nav>
          <div className="header-actions">
            <Button
              variant="ghost"
              size="icon"
              className="header-action"
              aria-label="Search parts"
              title="Search parts"
              onClick={() => setSearchOpen(true)}
            >
              <Search />
            </Button>
            <Button asChild variant="ghost" size="icon" className="header-action relative">
              <Link to="/wishlist" aria-label="Wishlist" title="Wishlist">
                <Heart />
                {wishlist.length > 0 && <span className="count">{wishlist.length}</span>}
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon" className="header-action relative">
              <Link to="/cart" aria-label="Inquiry cart" title="Inquiry cart">
                <ShoppingBag />
                {cart.length > 0 && (
                  <span className="count">{cart.reduce((a, b) => a + b.quantity, 0)}</span>
                )}
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="header-action hidden max-[800px]:inline-flex"
              aria-label="Open navigation"
              onClick={() => setMenu(menu === "mobile" ? null : "mobile")}
            >
              {menu === "mobile" ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menu && (
          <div className="mega-menu">
            <div className="container-wide mega-grid">
              <div className="mega-links">
                {menu === "categories" ? (
                  categories.map((c) => (
                    <Link key={c.slug} to="/categories/$category" params={{ category: c.slug }}>
                      {c.name}
                    </Link>
                  ))
                ) : menu === "makes" ? (
                  makes.map((m) => (
                    <Link key={m} to="/manufacturers/$make" params={{ make: m }}>
                      {m}
                    </Link>
                  ))
                ) : (
                  <>
                    <Link to="/">Home</Link>
                    <Link to="/inventory">Shop Parts</Link>
                    <Link to="/manufacturers">Vehicle Makes</Link>
                    <Link to="/categories">Categories</Link>
                    <Link to="/about">About Us</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/request-part">Request a Part</Link>
                  </>
                )}
              </div>
              <Link to="/request-part" className="flex items-center gap-5">
                <img
                  src="/images/automotive-workshop.jpg"
                  alt="Precision automotive engine components"
                  className="h-24 w-32 object-cover"
                />
                <span className="text-sm">
                  The right part.
                  <br />A better next chapter.
                  <ArrowUpRight className="mt-3 size-4 text-primary" />
                </span>
              </Link>
            </div>
          </div>
        )}
      </header>
      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent>
          <DialogTitle>Find your next part.</DialogTitle>
          <form
            className="search-overlay"
            onSubmit={(e) => {
              e.preventDefault();
              setSearchOpen(false);
              navigate({ to: "/search", search: { q } });
            }}
          >
            <input
              className="input-field"
              aria-label="Search by part name or OEM number"
              placeholder="Part name, vehicle or OEM number"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              required
            />
            <Button variant="automotive" type="submit">
              <Search />
            </Button>
          </form>
          <div className="text-xs text-muted-foreground">Popular searches</div>
          <div className="flex gap-2 flex-wrap">
            {["Engine", "Headlight", "Brake", "Transmission"].map((s) => (
              <Button
                key={s}
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchOpen(false);
                  navigate({ to: "/search", search: { q: s } });
                }}
              >
                {s}
                <ArrowUpRight />
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
export function SiteFooter() {
  return (
    <>
      <section className="request-band">
        <div className="container-wide request-inner flex justify-between items-center gap-8">
          <div>
            <h2>Hard to find? Not impossible.</h2>
            <p>Tell us what your vehicle needs. Start a specialist parts inquiry.</p>
          </div>
          <Button asChild variant="carbon">
            <Link to="/request-part">
              Request a Part
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <footer className="footer">
        <div className="container-wide footer-grid">
          <div className="footer-brand-col">
            <Brand />
            <p className="mt-6 text-xs leading-7 text-titanium max-w-72">
              Genuine parts. Renewed possibilities.
              <br />A more considered way to keep moving.
            </p>
            <p className="mt-4 text-[10px] text-titanium">
              Demonstration marketplace · USD pricing
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link to="/inventory">All Parts</Link>
              </li>
              <li>
                <Link to="/categories">Shop by Category</Link>
              </li>
              <li>
                <Link to="/manufacturers">Shop by Vehicle</Link>
              </li>
              <li>
                <Link to="/inventory" search={{ sort: "newest" }}>
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/wishlist">Your Wishlist</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Customer Care</h4>
            <ul>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
              <li>
                <Link to="/request-part">Request a Part</Link>
              </li>
              <li>
                <Link to="/shipping-returns">Shipping & Returns</Link>
              </li>
              <li>
                <Link to="/warranty">Warranty Information</Link>
              </li>
              <li>
                <Link to="/faq">FAQs</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Hollander</h4>
            <ul>
              <li>
                <Link to="/about">Our Story</Link>
              </li>
              <li>
                <Link to="/about">Quality & Sustainability</Link>
              </li>
              <li>
                <Link to="/contact">Partner Inquiries</Link>
              </li>
              <li>
                <a href="https://unsplash.com" target="_blank" rel="noreferrer">
                  Photography: Unsplash <ArrowUpRight className="inline size-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="container-wide footer-bottom">
          <span>© {new Date().getFullYear()} Hollander Auto Parts. All rights reserved.</span>
          <div className="flex gap-6">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
            <span>Independent marketplace · No manufacturer affiliation</span>
          </div>
        </div>
      </footer>
    </>
  );
}
