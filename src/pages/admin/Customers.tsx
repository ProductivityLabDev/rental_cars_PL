import { useMemo, useState } from "react";
import { PortalPage, ListToolbar, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus, formatCurrency, formatDate, matchesSearch } from "@/lib/format";
import { demoUsers } from "@/data/mock";

export default function Page() {
  const [search, setSearch] = useState("");
  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return (demoUsers.filter(u=>u.role==="customer").concat([{id:"c2",name:"Priya Shah",email:"priya@email.com",role:"customer",membership:"Premium"},{id:"c3",name:"Marcus Chen",email:"marcus@email.com",role:"customer",membership:"Silver"}] as any).map(u=>[u.name,u.email,u.membership||"—","Active"])).filter((r) => matchesSearch(r, q));
  }, [search]);

  return (
    <PortalPage title="Customers" description="Customer database and tags.">
      <ListToolbar search={search} onSearch={setSearch} />
      <SimpleTable
        headers={["Name","Email","Membership","Status"]}
        rows={rows}
      />
    </PortalPage>
  );
}
