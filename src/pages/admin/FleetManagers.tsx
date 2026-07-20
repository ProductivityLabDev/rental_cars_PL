import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Sam Rivera","sam@fleet.com","West","Active"],["Omar Haddad","omar@fleet.com","East","Active"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Fleet Managers" description="Fleet managers.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Name","Email","Region","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
