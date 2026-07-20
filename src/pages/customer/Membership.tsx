import { PortalPage } from "@/components/shared/PortalPage";
import { membershipPlans } from "@/data/mock";
import { formatCurrency } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";

export default function Page() {
  return (
    <PortalPage title="Membership" description="Manage tier benefits and renewals.">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {membershipPlans.map((p) => (
          <div key={p.tier} className="rounded-2xl border bg-card p-5 shadow-sm">
            <h3 className="text-lg font-semibold">{p.tier}</h3>
            <p className="mt-2 text-2xl font-bold">{p.price ? formatCurrency(p.price) + "/mo" : "Custom"}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {p.benefits.map((b) => <li key={b}>• {b}</li>)}
            </ul>
            <Button className="mt-5 w-full rounded-xl" variant={p.tier==="Gold"?"default":"outline"} onClick={() => toast.success(p.tier + " selected")}>
              {p.tier==="Gold" ? "Current plan" : "Switch"}
            </Button>
          </div>
        ))}
      </div>
    </PortalPage>
  );
}
