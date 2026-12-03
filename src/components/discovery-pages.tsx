import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { categories, makes, models } from "@/lib/catalog";
import { PageIntro } from "./catalog-page";
export function CategoriesPage() {
  return (
    <>
      <PageIntro
        title="Every Part. A Possibility."
        description="Explore the components behind every journey. Browse by system to find your starting point."
      />
      <main className="container-wide section">
        <div className="category-grid">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/categories/$category"
              params={{ category: c.slug }}
              className="category-tile"
            >
              <img src={c.image} alt={c.name} loading="lazy" />
              <div className="category-text">
                <h3>{c.name}</h3>
                <p>Browse demonstration parts</p>
                <ArrowUpRight className="category-arrow size-5" />
              </div>
            </Link>
          ))}
        </div>
      </main>
    </>
  );
}
export function ManufacturersPage({ make }: { make?: string }) {
  return (
    <>
      <PageIntro
        title={make ? `${make}. Original by Design.` : "Made for Your Make."}
        description="Start with the badge. Find the original engineering beneath it. Manufacturer names are used for identification only; no affiliation is implied."
      />
      <main className="container-wide">
        {make ? (
          <>
            <div className="make-tiles">
              {(models[make] ?? []).map((model) => (
                <Link
                  className="make-tile"
                  key={model}
                  to="/vehicles/$make/$model"
                  params={{ make, model }}
                >
                  <h2>{model}</h2>
                  <p>
                    Browse compatible examples
                    <ArrowUpRight className="inline size-4 ml-3" />
                  </p>
                </Link>
              ))}
            </div>
            <div className="pb-12">
              <Link to="/inventory" search={{ make }} className="text-link">
                All {make} Parts
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </>
        ) : (
          <div className="make-tiles">
            {makes.map((m) => (
              <Link key={m} className="make-tile" to="/manufacturers/$make" params={{ make: m }}>
                <h2>{m}</h2>
                <p>{(models[m] ?? []).join(" · ")}</p>
                <ArrowUpRight className="size-5 mt-7" />
              </Link>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
