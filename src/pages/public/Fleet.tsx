import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { VehicleCard } from "@/components/fleet/VehicleCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { vehicles, categories } from "@/data/mock";

export default function Fleet() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") ?? "all";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(categoryParam);

  const filtered = useMemo(() => {
    return vehicles.filter((v) => {
      const matchQ =
        !query ||
        v.name.toLowerCase().includes(query.toLowerCase()) ||
        v.brand.toLowerCase().includes(query.toLowerCase()) ||
        v.category.toLowerCase().includes(query.toLowerCase());
      const matchCat = category === "all" || v.category === category;
      return matchQ && matchCat;
    });
  }, [query, category]);

  const setCategoryFilter = (cat: string) => {
    setCategory(cat);
    if (cat === "all") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", cat);
    }
    setSearchParams(searchParams);
  };

  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <SectionHeading
          eyebrow="Fleet"
          title="Browse our fleet"
          description="Premium vehicles for every journey — filter by category or search by name."
        />

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="rounded-xl pl-10"
              placeholder="Search brand, model, category..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <p className="text-sm text-muted-foreground">
            {filtered.length} vehicle{filtered.length !== 1 ? "s" : ""} available
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          <Button
            type="button"
            variant={category === "all" ? "default" : "outline"}
            size="sm"
            className="rounded-xl"
            onClick={() => setCategoryFilter("all")}
          >
            All
          </Button>
          {categories.map((cat) => (
            <Button
              key={cat.name}
              type="button"
              variant={category === cat.name ? "default" : "outline"}
              size="sm"
              className="rounded-xl"
              onClick={() => setCategoryFilter(cat.name)}
            >
              {cat.name}
              <Badge variant="secondary" className="ml-2 rounded-md">
                {cat.count}
              </Badge>
            </Button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border border-dashed p-12 text-center"
          >
            <p className="font-semibold">No vehicles match your filters</p>
            <p className="mt-2 text-sm text-muted-foreground">Try adjusting your search or category.</p>
            <Button
              type="button"
              variant="outline"
              className="mt-4 rounded-xl"
              onClick={() => {
                setQuery("");
                setCategoryFilter("all");
              }}
            >
              Clear filters
            </Button>
          </motion.div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        )}

        <div className="mt-12 rounded-2xl bg-muted/50 p-8 text-center">
          <h3 className="text-lg font-semibold">Need help choosing?</h3>
          <p className="mt-2 text-sm text-muted-foreground">Our concierge team can recommend the perfect vehicle.</p>
          <Button asChild className="mt-4 rounded-xl bg-accent hover:bg-accent/90">
            <Link to="/contact">Contact us</Link>
          </Button>
        </div>
      </div>
    </PublicLayout>
  );
}
