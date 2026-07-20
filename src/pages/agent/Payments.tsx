import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { invoices } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (invoices.map(i=>[i.id,i.customerName,formatCurrency(i.amount),<StatusPill className={cnStatus(i.status)}>{i.status}</StatusPill>])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Payments" description="Collect payments at the counter.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Invoice","Customer","Amount","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
