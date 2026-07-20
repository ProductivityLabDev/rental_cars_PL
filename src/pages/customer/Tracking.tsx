import { PortalPage } from "@/components/shared/PortalPage";
import { BranchMap } from "@/components/shared/BranchMap";
import { branches } from "@/data/mock";
import { KpiCard } from "@/components/shared/KpiCard";
import { Fuel, Gauge, MapPin, Clock } from "lucide-react";

export default function Page() {
  return (
    <PortalPage title="Vehicle Tracking" description="Live map UI for your active rental.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Status" value="En route" icon={MapPin} />
        <KpiCard title="ETA" value="12 min" icon={Clock} />
        <KpiCard title="Fuel" value="78%" icon={Fuel} />
        <KpiCard title="Mileage" value="4,812 mi" icon={Gauge} />
      </div>
      <BranchMap branches={branches.slice(0, 2)} height={420} />
      <p className="text-sm text-muted-foreground">GPS route and geofencing UI placeholders for demo.</p>
    </PortalPage>
  );
}
