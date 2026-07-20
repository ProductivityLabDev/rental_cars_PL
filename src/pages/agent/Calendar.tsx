import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Jul 18","8","6","Airport rush"],["Jul 19","11","9","VIP S-Class"],["Jul 20","7","10","Staffing OK"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Calendar" description="Reservations calendar view.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Date","Pickups","Returns","Notes"]}
        rows={rows}
      />
    </PortalPage>
  );
}
