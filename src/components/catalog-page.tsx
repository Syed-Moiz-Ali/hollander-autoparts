import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, SlidersHorizontal, LayoutGrid, List, ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { categories, makes, products, filterProducts, type Filters } from "@/lib/catalog";
import { ProductCard } from "./product-card";
export function PageIntro({ title, description }: { title: string; description: string }) {
  return (
    <div className="page-intro">
      <div className="container-wide">
        <div className="breadcrumb">
          <Link to="/">Home</Link>
          <ArrowRight className="size-3" />
          <span>{title}</span>
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}
export function CatalogPage({
  title = "All Parts Inventory",
  initial = {},
}: {
  title?: string;
  initial?: Filters;
}) {
  const [f, setF] = useState<Filters>(initial);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [count, setCount] = useState(9);
  const [drawer, setDrawer] = useState(false);
  const change = (next: Filters) => {
    setF(next);
    setCount(9);
  };
  const items = filterProducts(products, f);
  const filters = (
    <>
      <div className="flex justify-between items-center">
        <h2 className="font-display text-lg">Filters</h2>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Clear filters"
          title="Clear filters"
          onClick={() => change({})}
        >
          <RotateCcw className="size-4" />
        </Button>
      </div>
      <div className="filter-heading">Part category</div>
      {categories.map((c) => (
        <label key={c.slug} className="filter-choice">
          <input
            type="checkbox"
            checked={f.category === c.slug}
            onChange={() => change({ ...f, category: f.category === c.slug ? "" : c.slug })}
          />
          {c.short}
        </label>
      ))}
      <div className="filter-heading">Manufacturer</div>
      <select
        className="input-field"
        aria-label="Filter manufacturer"
        value={f.make ?? ""}
        onChange={(e) => change({ ...f, make: e.target.value, model: "" })}
      >
        <option value="">All manufacturers</option>
        {makes.map((m) => (
          <option key={m}>{m}</option>
        ))}
      </select>
      <div className="filter-heading">Condition</div>
      {["Recycled OEM", "Replacement"].map((c) => (
        <label key={c} className="filter-choice">
          <input
            type="checkbox"
            checked={f.condition === c}
            onChange={() => change({ ...f, condition: f.condition === c ? "" : c })}
          />
          {c}
        </label>
      ))}
      <div className="filter-heading">Quality grade</div>
      {["A", "B"].map((g) => (
        <label key={g} className="filter-choice">
          <input
            type="checkbox"
            checked={f.grade === g}
            onChange={() => change({ ...f, grade: f.grade === g ? "" : g })}
          />
          Grade {g}
        </label>
      ))}
      <div className="filter-heading">Maximum price · ${f.maxPrice ?? 2500}</div>
      <input
        type="range"
        aria-label="Maximum price"
        min="100"
        max="2500"
        step="50"
        value={f.maxPrice ?? 2500}
        onChange={(e) => change({ ...f, maxPrice: Number(e.target.value) })}
        className="w-full accent-foreground"
      />
    </>
  );
  return (
    <>
      <PageIntro
        title={title}
        description="Original engineering. A new lease of life. Explore our demonstration selection of genuine OEM, recycled and replacement parts."
      />
      <div className="container-wide catalog-layout">
        <aside className="catalog-sidebar">{filters}</aside>
        <main>
          <form className="flex gap-2 mb-5" onSubmit={(e) => e.preventDefault()}>
            <input
              className="input-field"
              placeholder="Search part name, vehicle or OEM number"
              aria-label="Search inventory"
              value={f.q ?? ""}
              onChange={(e) => change({ ...f, q: e.target.value })}
            />
            <Button variant="carbon" aria-label="Search inventory">
              <Search />
            </Button>
          </form>
          <div className="catalog-toolbar">
            <span>
              {items.length} parts{f.make ? ` · ${f.make}` : ""}
              {f.year ? ` · ${f.year}` : ""}
              {f.model ? ` · ${f.model}` : ""}
            </span>
            <div className="flex gap-2 items-center">
              <Button
                variant="outline"
                size="sm"
                className="mobile-filter-trigger"
                onClick={() => setDrawer(true)}
              >
                <SlidersHorizontal />
                Filters
              </Button>
              <select
                className="input-field py-2 w-auto text-[10px]"
                aria-label="Sort inventory"
                value={f.sort ?? "featured"}
                onChange={(e) => change({ ...f, sort: e.target.value })}
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest vehicle year</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
              <Button
                variant={view === "grid" ? "secondary" : "ghost"}
                size="icon"
                aria-label="Grid view"
                title="Grid view"
                onClick={() => setView("grid")}
              >
                <LayoutGrid />
              </Button>
              <Button
                variant={view === "list" ? "secondary" : "ghost"}
                size="icon"
                aria-label="List view"
                title="List view"
                onClick={() => setView("list")}
              >
                <List />
              </Button>
            </div>
          </div>
          {(f.trim || f.engine) && (
            <p className="demo-note mb-4">
              Trim / engine supplied: {[f.trim, f.engine].filter(Boolean).join(" · ")}. Exact
              fitment requires specialist verification; demo filtering uses make, model and year.
            </p>
          )}
          {items.length ? (
            <div className={view === "grid" ? "product-grid" : "product-list"}>
              {items.slice(0, count).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={40} />
              <h2>No matching parts.</h2>
              <p>Try another vehicle or clear your filters.</p>
              <Button variant="carbon" onClick={() => change({})}>
                Clear Filters
                <RotateCcw />
              </Button>
              <Button asChild variant="outline" className="ml-3">
                <Link to="/request-part">Request a Part</Link>
              </Button>
            </div>
          )}
          {count < items.length && (
            <div className="text-center mt-9">
              <Button variant="outline" onClick={() => setCount(count + 9)}>
                Load More Parts
                <ArrowRight />
              </Button>
            </div>
          )}
          <p className="demo-note mt-7">
            Demonstration inventory. Prices, OEM references and condition grades are examples.
            Photos are illustrative, not exact listing photos. Availability, compatibility and
            warranty are not confirmed.
          </p>
        </main>
      </div>
      <Sheet open={drawer} onOpenChange={setDrawer}>
        <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto">
          <SheetTitle>Filter parts</SheetTitle>
          <div className="p-6">
            {filters}
            <Button variant="automotive" className="w-full mt-6" onClick={() => setDrawer(false)}>
              Show {items.length} Parts
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
