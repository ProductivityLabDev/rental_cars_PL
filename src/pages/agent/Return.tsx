import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["bk2","S-Class","78%","None"],["bk4","Corolla","62%","Minor scratch"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Return" description="Inspect returns, damage, and fuel levels.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Booking","Vehicle","Fuel","Damage"]}
        rows={rows}
      />
    </PortalPage>
  );
}
