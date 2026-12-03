import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { CarFront, Search, ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { makes, models, categories, type Filters } from "@/lib/catalog";
import { useMarketplace } from "./marketplace-context";
export function PartsFinder() {
  const [tab, setTab] = useState<"vehicle" | "oem" | "vin">("vehicle");
  const [f, setF] = useState<Filters>({});
  const [vin, setVin] = useState("");
  const [error, setError] = useState("");
  const [advanced, setAdvanced] = useState(false);
  const { saveSearch, recent } = useMarketplace();
  const navigate = useNavigate();
  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (tab === "vin") {
      if (!/^[A-HJ-NPR-Z0-9]{17}$/i.test(vin)) {
        setError("Enter a valid 17-character VIN (no I, O or Q).");
        return;
      }
      setError(
        "Live VIN decoding is not connected. Select your vehicle to browse demonstration parts.",
      );
      return;
    }
    saveSearch(f);
    navigate({ to: "/search", search: f });
  }
  return (
    <section className="finder-band" id="parts-finder">
      <div className="container-wide">
        <div className="finder-top flex justify-between items-center">
          <div className="finder-title">
            <CarFront className="size-5 text-primary" />
            The right part starts with your vehicle.
          </div>
          <div className="finder-tabs" role="tablist" aria-label="Search method">
            {(["vehicle", "oem", "vin"] as const).map((t) => (
              <Button
                key={t}
                variant="ghost"
                className="finder-tab"
                role="tab"
                aria-selected={tab === t}
                onClick={() => {
                  setTab(t);
                  setError("");
                }}
              >
                {t === "vehicle" ? "By Vehicle" : t === "oem" ? "By Part / OEM" : "By VIN"}
              </Button>
            ))}
          </div>
        </div>
        <form onSubmit={submit}>
          {tab === "vehicle" ? (
            <>
              <div className="finder-fields">
                <div className="field-dark">
                  <label htmlFor="finder-year">01 / Vehicle year</label>
                  <select
                    id="finder-year"
                    value={f.year ?? ""}
                    onChange={(e) => setF({ ...f, year: e.target.value })}
                  >
                    <option value="">Select year</option>
                    {Array.from({ length: 27 }, (_, i) => 2026 - i).map((y) => (
                      <option key={y}>{y}</option>
                    ))}
                  </select>
                </div>
                <div className="field-dark">
                  <label htmlFor="finder-make">02 / Manufacturer</label>
                  <select
                    id="finder-make"
                    value={f.make ?? ""}
                    onChange={(e) => setF({ ...f, make: e.target.value, model: "" })}
                  >
                    <option value="">Select make</option>
                    {makes.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div className="field-dark">
                  <label htmlFor="finder-model">03 / Model</label>
                  <select
                    id="finder-model"
                    value={f.model ?? ""}
                    disabled={!f.make}
                    onChange={(e) => setF({ ...f, model: e.target.value })}
                  >
                    <option value="">Select model</option>
                    {(models[f.make ?? ""] ?? []).map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div className="field-dark">
                  <label htmlFor="finder-category">04 / Part category</label>
                  <select
                    id="finder-category"
                    value={f.category ?? ""}
                    onChange={(e) => setF({ ...f, category: e.target.value })}
                  >
                    <option value="">All part categories</option>
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <Button variant="automotive" type="submit" className="h-full">
                  <Search />
                  Find My Parts
                  <ArrowRight />
                </Button>
              </div>
              <div className="flex justify-between mt-3 items-center">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-titanium text-[10px] p-0 h-auto"
                  onClick={() => setAdvanced(!advanced)}
                >
                  {advanced ? "Less options" : "More vehicle options"}
                  <ArrowRight className="size-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-titanium text-[10px] p-0 h-auto"
                  onClick={() => setF({})}
                >
                  <RotateCcw className="size-3" />
                  Clear
                </Button>
              </div>
              {advanced && (
                <div className="grid sm:grid-cols-3 gap-3 mt-4">
                  <div className="field-dark">
                    <label htmlFor="finder-trim">Trim</label>
                    <input
                      id="finder-trim"
                      placeholder="e.g. Sport"
                      value={f.trim ?? ""}
                      onChange={(e) => setF({ ...f, trim: e.target.value })}
                    />
                  </div>
                  <div className="field-dark">
                    <label htmlFor="finder-engine">Engine type</label>
                    <input
                      id="finder-engine"
                      placeholder="e.g. 2.0L petrol"
                      value={f.engine ?? ""}
                      onChange={(e) => setF({ ...f, engine: e.target.value })}
                    />
                  </div>
                  <div className="field-dark">
                    <label htmlFor="finder-part">Part / OEM number</label>
                    <input
                      id="finder-part"
                      list="part-suggestions"
                      placeholder="Part name or number"
                      value={f.q ?? ""}
                      onChange={(e) => setF({ ...f, q: e.target.value })}
                    />
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="flex gap-3 mt-6">
              <div className="field-dark flex-1">
                <label htmlFor="finder-query">
                  {tab === "vin"
                    ? "17-character vehicle identification number"
                    : "Part name or OEM number"}
                </label>
                <input
                  id="finder-query"
                  placeholder={tab === "vin" ? "Enter VIN" : "e.g. brake, 11002457679"}
                  maxLength={tab === "vin" ? 17 : 100}
                  required
                  list={tab === "oem" ? "part-suggestions" : undefined}
                  value={tab === "vin" ? vin : (f.q ?? "")}
                  onChange={(e) =>
                    tab === "vin"
                      ? setVin(e.target.value.toUpperCase())
                      : setF({ ...f, q: e.target.value })
                  }
                />
              </div>
              <Button variant="automotive" type="submit" className="h-auto">
                <Search />
                Search
              </Button>
            </div>
          )}
          <datalist id="part-suggestions">
            {["Engine", "Brake", "Headlight", "Transmission", "Alloy Wheel"].map((s) => (
              <option key={s} value={s} />
            ))}
          </datalist>
          {error && (
            <p role="alert" className="text-primary text-xs mt-4">
              {error}
            </p>
          )}
        </form>
        {recent.length > 0 && (
          <div className="flex gap-3 flex-wrap mt-4 text-[10px] text-titanium">
            <span>Recent:</span>
            {recent.map((s, i) => (
              <Button
                key={i}
                variant="ghost"
                className="h-auto p-0 text-[10px]"
                onClick={() => {
                  setF(s);
                  navigate({ to: "/search", search: s });
                }}
              >
                {[s.year, s.make, s.model, s.q, s.category].filter(Boolean).join(" · ") ||
                  "All parts"}
              </Button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
