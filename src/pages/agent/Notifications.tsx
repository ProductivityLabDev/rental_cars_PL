import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { notifications } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (notifications.map(n=>[n.title,n.message,formatDate(n.date)])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Notifications" description="Desk alerts.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Title","Message","Time"]}
        rows={rows}
      />
    </PortalPage>
  );
}
