import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Admin","8","Full CRM"],["Rental Agent","42","Counter ops"],["Fleet Manager","11","Fleet+Maint"],["Customer","18k","Portal"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Roles" description="Roles and permissions.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Role","Users","Access"]}
        rows={rows}
      />
    </PortalPage>
  );
}
