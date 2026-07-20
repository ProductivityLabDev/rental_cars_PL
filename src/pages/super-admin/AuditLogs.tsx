import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { auditLogs } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (auditLogs.map(a=>[a.actor,a.action,a.entity,a.ip,formatDate(a.date)])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Audit Logs" description="Immutable platform audit stream.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Actor","Action","Entity","IP","When"]}
        rows={rows}
      />
    </PortalPage>
  );
}
