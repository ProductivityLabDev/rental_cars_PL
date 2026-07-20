import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Conversions","86%","+4%"],["Avg handle time","9m","-1m"],["Upsell rate","32%","+6%"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Reports" description="Agent performance reports.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Metric","Value","Trend"]}
        rows={rows}
      />
    </PortalPage>
  );
}
