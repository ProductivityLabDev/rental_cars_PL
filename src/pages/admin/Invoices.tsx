import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { invoices } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (invoices.map(i=>[i.id,i.bookingId,formatDate(i.date),formatCurrency(i.amount+i.tax)])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Invoices" description="Invoice list.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Invoice","Booking","Date","Total"]}
        rows={rows}
      />
    </PortalPage>
  );
}
