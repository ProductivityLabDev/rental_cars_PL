import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { vehicles } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (vehicles.map(v=>[v.name,v.vin,v.location,<StatusPill className={cnStatus(v.availability)}>{v.availability.replaceAll("_"," ")}</StatusPill>])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Management" description="Vehicle inventory and assignments.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Vehicle","VIN","Branch","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
