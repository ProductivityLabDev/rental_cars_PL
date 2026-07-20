import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Alex Morgan","License",<StatusPill className={cnStatus("approved")}>Approved</StatusPill>,"View"],["Priya Shah","Passport",<StatusPill className={cnStatus("pending")}>Pending</StatusPill>,"Review"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Verification" description="Approve customer identity documents.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Customer","Document","Status","Action"]}
        rows={rows}
      />
    </PortalPage>
  );
}
