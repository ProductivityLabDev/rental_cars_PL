import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Alex Morgan","D1234567","Yes"],["Guest Driver","D9988776","Pending"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Drivers" description="Saved drivers registry.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Name","License","Verified"]}
        rows={rows}
      />
    </PortalPage>
  );
}
