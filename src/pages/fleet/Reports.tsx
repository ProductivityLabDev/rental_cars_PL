import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Fuel report","July 2026","CSV"],["Mileage report","July 2026","PDF"],["Damage report","Q2 2026","PDF"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Reports" description="Fuel, mileage, and damage reports.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Report","Period","Export"]}
        rows={rows}
      />
    </PortalPage>
  );
}
