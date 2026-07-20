import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Basic","Liability","$12"],["Standard","Liability+CDW","$24"],["Premium","Full","$39"],["Full Cover","Zero excess","$55"]].map(r=>r)).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Insurance" description="Insurance packages.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Package","Coverage","Price/day"]}
        rows={rows}
      />
    </PortalPage>
  );
}
