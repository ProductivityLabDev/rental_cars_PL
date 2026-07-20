import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Standard Rental","v4.2","Active"],["Corporate MSA","v2.1","Active"],["One-way Addendum","v1.4","Draft"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Contracts" description="Contract templates and history.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Template","Version","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
