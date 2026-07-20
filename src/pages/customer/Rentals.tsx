import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { bookings } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (bookings.filter(b=>b.customerId==="u1"||true).map(b=>[b.id,b.vehicleName,`${formatDate(b.pickupDate)} – ${formatDate(b.returnDate)}`, <StatusPill className={cnStatus(b.status)}>{b.status}</StatusPill>, formatCurrency(b.total)])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="My Rentals" description="Track upcoming, current, and past rentals.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["ID","Vehicle","Dates","Status","Total"]}
        rows={rows}
      />
    </PortalPage>
  );
}
