import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { campaigns } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (campaigns.map(c=>[c.name,c.channel,String(c.sent),c.openRate+"%"])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Marketing" description="Campaigns and segments.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Campaign","Channel","Sent","Open %"]}
        rows={rows}
      />
    </PortalPage>
  );
}
