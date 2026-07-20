import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { maintenance } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (maintenance.map(m=>[m.id,m.vehicleName,m.type,formatCurrency(m.cost),m.status])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Maintenance" description="Maintenance CRM.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["ID","Vehicle","Type","Cost","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
