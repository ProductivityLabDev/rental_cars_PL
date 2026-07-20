import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { bookings } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (bookings.map(b=>[b.id,b.customerName,b.vehicleName,formatCurrency(b.total),<StatusPill className={cnStatus(b.status)}>{b.status}</StatusPill>])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Bookings" description="All reservations across channels.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["ID","Customer","Vehicle","Total","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
