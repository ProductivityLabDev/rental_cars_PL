import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { invoices } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (invoices.map(i=>[i.id,i.bookingId,i.customerName,formatCurrency(i.amount+i.tax),<StatusPill className={cnStatus(i.status)}>{i.status}</StatusPill>])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Payments & Invoices" description="Receipts, refunds, and payment methods.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Invoice","Booking","Customer","Amount","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
