import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Jordan Lee","jordan@agent.com","Downtown","Active"],["Mia Torres","mia@agent.com","SFO","Active"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Agents" description="Rental agents directory.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Name","Email","Branch","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
