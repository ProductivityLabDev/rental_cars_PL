import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["RA-10021","Alex Morgan","Signed"],["RA-10045","Priya Shah","Awaiting"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Contracts" description="Counter contracts and digital signatures.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Contract","Customer","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
