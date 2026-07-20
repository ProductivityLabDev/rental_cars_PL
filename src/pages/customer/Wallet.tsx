import { PortalPage, SimpleTable } from "@/components/shared/PortalPage";
import { KpiCard } from "@/components/shared/KpiCard";
import { DollarSign, Gift, CreditCard } from "lucide-react";
import { formatCurrency } from "@/lib/format";

export default function Page() {
  return (
    <PortalPage title="Wallet" description="Balance, gift cards, and loyalty rewards.">
      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard title="Balance" value={formatCurrency(240)} icon={DollarSign} />
        <KpiCard title="Gift cards" value={formatCurrency(50)} icon={Gift} />
        <KpiCard title="Reward points" value="3,420" icon={CreditCard} />
      </div>
      <SimpleTable
        headers={["Date", "Description", "Amount"]}
        rows={[
          ["Jul 10", "Rental payment", "-$1,345"],
          ["Jul 08", "Referral bonus", "+$40"],
          ["Jun 22", "Refund bk4", "+$45"],
        ]}
      />
    </PortalPage>
  );
}
