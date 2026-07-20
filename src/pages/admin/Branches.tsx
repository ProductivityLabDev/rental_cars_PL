import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { branches } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (branches.map(b=>[b.name,b.city,String(b.fleetCount),b.hours])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Branches" description="Branch management.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Branch","City","Fleet","Hours"]}
        rows={rows}
      />
    </PortalPage>
  );
}
