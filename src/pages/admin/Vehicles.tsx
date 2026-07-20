import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { vehicles } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (vehicles.map(v=>[v.name,v.category,formatCurrency(v.pricePerDay),<StatusPill className={cnStatus(v.availability)}>{v.availability.replaceAll("_"," ")}</StatusPill>])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Vehicles" description="Fleet inventory CRM.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Vehicle","Category","Price/day","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
