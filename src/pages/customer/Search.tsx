import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { PortalPage } from "@/components/shared/PortalPage";
import { VehicleCard } from "@/components/fleet/VehicleCard";
import { vehicles, branches } from "@/data/mock";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { BranchMap } from "@/components/shared/BranchMap";

export default function Page() {
  const [q, setQ] = useState("");
  const [type, setType] = useState("all");
  const [view, setView] = useState<"grid" | "list" | "map">("grid");
  const filtered = useMemo(() => vehicles.filter((v) => {
    const matchQ = v.name.toLowerCase().includes(q.toLowerCase()) || v.brand.toLowerCase().includes(q.toLowerCase());
    const matchT = type === "all" || v.category === type;
    return matchQ && matchT;
  }), [q, type]);

  return (
    <PortalPage title="Search Vehicles" description="Advanced filters with grid, list, and map views.">
      <div className="grid gap-4 rounded-2xl border bg-card p-4 md:grid-cols-4">
        <div className="space-y-2 md:col-span-2">
          <Label>Search</Label>
          <Input className="rounded-xl" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Brand, model..." />
        </div>
        <div className="space-y-2">
          <Label>Category</Label>
          <select className="flex h-10 w-full rounded-xl border bg-background px-3 text-sm" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="all">All</option>
            {["Economy","Sedan","SUV","Luxury","Sports","Electric","Hybrid","Van","Truck","Convertible"].map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div className="flex items-end gap-2">
          {(["grid","list","map"] as const).map((v) => (
            <Button key={v} type="button" variant={view===v?"default":"outline"} className="rounded-xl capitalize" onClick={() => setView(v)}>{v}</Button>
          ))}
        </div>
      </div>
      {view === "map" ? <BranchMap branches={branches} height={480} /> : view === "list" ? (
        <div className="space-y-3">
          {filtered.map((v) => (
            <Link key={v.id} to={`/fleet/${v.id}`} className="flex items-center gap-4 rounded-2xl border bg-card p-3 hover:shadow-sm">
              <img src={v.images[0]} alt="" className="h-20 w-28 rounded-xl object-cover" />
              <div className="flex-1">
                <p className="font-semibold">{v.name}</p>
                <p className="text-sm text-muted-foreground">{v.location} · {v.specs.fuelType}</p>
              </div>
              <p className="font-semibold">${v.pricePerDay}/day</p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((v) => <VehicleCard key={v.id} vehicle={v} />)}
        </div>
      )}
    </PortalPage>
  );
}
