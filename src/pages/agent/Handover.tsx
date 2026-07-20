import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["bk1","Tesla Model 3","Ready","Scan"],["bk3","Porsche 911","Pending fuel","Generate"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Handover" description="Vehicle handover checklist and QR pickup.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Booking","Vehicle","Checklist","QR"]}
        rows={rows}
      />
    </PortalPage>
  );
}
