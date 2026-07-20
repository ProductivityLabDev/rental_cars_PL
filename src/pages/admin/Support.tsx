import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { tickets } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (tickets.map(t=>[t.id,t.subject,t.priority,t.status])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Support" description="Support tickets.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["ID","Subject","Priority","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
