import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Revenue","Daily","PDF"],["Fleet utilization","Weekly","CSV"],["Customer growth","Monthly","PDF"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Reports" description="Business reports hub.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Report","Cadence","Export"]}
        rows={rows}
      />
    </PortalPage>
  );
}
