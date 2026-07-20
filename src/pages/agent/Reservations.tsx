import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { bookings } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (bookings.map(b=>[b.id,b.customerName,b.vehicleName,formatDate(b.pickupDate),<StatusPill className={cnStatus(b.status)}>{b.status}</StatusPill>])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Reservations" description="Manage confirmed and pending reservations.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["ID","Customer","Vehicle","Pickup","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
