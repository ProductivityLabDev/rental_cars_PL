import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";


export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return ([["Driver License","Approved","2028-04-12","View"],["Passport","Pending","2030-01-01","Upload"],["National ID","Approved","2029-06-18","View"]].map(r=>[r[0],<StatusPill className={cnStatus(r[1].toLowerCase())}>{r[1]}</StatusPill>,r[2],r[3]])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Documents" description="License, passport, and identity files.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Document","Status","Expiry","Actions"]}
        rows={rows}
      />
    </PortalPage>
  );
}
