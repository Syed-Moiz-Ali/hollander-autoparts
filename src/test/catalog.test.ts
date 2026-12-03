import { describe, it, expect } from "vitest";
import { filterProducts, products } from "@/lib/catalog";
describe("Vehicle and part discovery", () => {
  it("filters by manufacturer, model and year together", () => {
    expect(
      filterProducts(products, { make: "BMW", model: "3 Series", year: "2020" }).map((p) => p.id),
    ).toEqual(["bmw-engine", "bmw-wheel"]);
  });
  it("finds an exact OEM number", () => {
    expect(filterProducts(products, { q: "11002457679" }).map((p) => p.id)).toEqual(["bmw-engine"]);
  });
  it("filters the selected part category", () => {
    const result = filterProducts(products, { category: "brakes" });
    expect(result.map((p) => p.id)).toEqual(["porsche-brakes", "vw-brakes"]);
  });
  it("sorts prices low to high", () => {
    expect(
      filterProducts(products, { category: "brakes", sort: "price-low" }).map((p) => p.price),
    ).toEqual([245, 685]);
  });
  it("returns no matches for an incompatible vehicle", () => {
    expect(filterProducts(products, { make: "BMW", model: "Civic" })).toEqual([]);
  });
  it("enforces the maximum selected price", () => {
    expect(
      filterProducts(products, { category: "brakes", maxPrice: 300 }).map((p) => p.price),
    ).toEqual([245]);
  });
});
