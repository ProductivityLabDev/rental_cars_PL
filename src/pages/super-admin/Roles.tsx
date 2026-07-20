import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["super_admin","*","No"],["admin","crm.*","Yes"],["fleet_manager","fleet.*,maint.*","Yes"],["rental_agent","bookings.*,verify.*","Yes"],["customer","self.*","Yes"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Roles & Permissions" description="Fine-grained access control.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Role","Permission set","Editable"]}
        rows={rows}
      />
    </PortalPage>
  );
}
