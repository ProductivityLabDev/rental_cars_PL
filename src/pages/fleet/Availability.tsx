import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { branches } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (branches.map(b=>[b.name,String(Math.floor(b.fleetCount*0.6)),String(Math.floor(b.fleetCount*0.25)),String(Math.floor(b.fleetCount*0.1))])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Availability" description="Branch availability timeline.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Branch","Available","Reserved","Maintenance"]}
        rows={rows}
      />
    </PortalPage>
  );
}
