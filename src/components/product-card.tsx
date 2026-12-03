import { Link } from "@tanstack/react-router";
import { Heart, ArrowUpRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { money, type Product } from "@/lib/catalog";
import { useMarketplace } from "./marketplace-context";
export function ProductCard({ product: p }: { product: Product }) {
  const { wishlist, toggleWish, addCart } = useMarketplace();
  return (
    <article className="product-card">
      <div className="product-image">
        <Link to="/products/$id" params={{ id: p.id }}>
          <img src={p.image} alt={`${p.make} ${p.name} — illustrative photograph`} loading="lazy" />
        </Link>
        <span className="product-tag">GRADE {p.grade} · OEM</span>
        <Button
          variant="ghost"
          size="icon"
          className={`product-heart ${wishlist.includes(p.id) ? "saved" : ""}`}
          aria-label={`${wishlist.includes(p.id) ? "Remove" : "Save"} ${p.name} ${wishlist.includes(p.id) ? "from" : "to"} wishlist`}
          title="Save to wishlist"
          onClick={() => toggleWish(p.id)}
        >
          <Heart className={wishlist.includes(p.id) ? "fill-current" : ""} />
        </Button>
      </div>
      <div className="product-body">
        <div className="product-brand">
          {p.make} <span className="float-right">{p.sponsored ? "SPONSORED · DEMO" : "DEMO"}</span>
        </div>
        <Link to="/products/$id" params={{ id: p.id }}>
          <h3 className="product-name">{p.name}</h3>
        </Link>
        <div className="product-meta">
          {p.year} {p.make} {p.model}
          <br />
          OEM #{p.oem}
        </div>
        <div className="product-price-row">
          <span className="product-price">{money(p.price)}</span>
          <span className="product-stock">
            <span className="status-dot" />
            Sample listing
          </span>
        </div>
        <div className="flex items-center justify-between mt-4">
          <Link
            to="/products/$id"
            params={{ id: p.id }}
            className="text-[10px] font-semibold flex gap-2 items-center"
          >
            View Part
            <ArrowUpRight className="size-3" />
          </Link>
          <Button
            variant="outline"
            size="sm"
            className="text-[10px] h-7 px-2"
            onClick={() => addCart(p)}
            aria-label={`Add ${p.name} to inquiry cart`}
          >
            <Plus className="size-3" />
            Add to Inquiry
          </Button>
        </div>
      </div>
    </article>
  );
}
