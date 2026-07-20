import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Utilization","72%","75%"],["Idle hours","14%","10%"],["Damage rate","1.2%","1.5%"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Analytics" description="Utilization and vehicle performance.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Metric","Value","Target"]}
        rows={rows}
      />
    </PortalPage>
  );
}
