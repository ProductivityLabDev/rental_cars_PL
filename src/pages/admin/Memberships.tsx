import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Silver","2,410","$45k"],["Gold","1,120","$54k"],["Premium","420","$41k"],["Corporate","86","Custom"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Memberships" description="Membership plans and renewals.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Tier","Members","MRR"]}
        rows={rows}
      />
    </PortalPage>
  );
}
