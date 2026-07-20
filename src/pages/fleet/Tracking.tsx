import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { vehicles } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (vehicles.slice(0,6).map(v=>[v.name,v.location,"70%+",v.availability==="maintenance"?"Service":"OK"])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Tracking" description="Fleet live map and geofencing.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Vehicle","Location","Fuel","Alert"]}
        rows={rows}
      />
    </PortalPage>
  );
}
