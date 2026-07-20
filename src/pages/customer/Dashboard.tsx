import { PortalPage } from "@/components/shared/PortalPage";
import { KpiCard } from "@/components/shared/KpiCard";
import { revenueSeries } from "@/data/mock";
import { Car, Calendar, DollarSign, Users } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function Page() {
  return (
    <PortalPage title="Customer Dashboard" description="Upcoming trips, wallet, and membership at a glance.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Upcoming" value="2" change="+1 this week" icon={Calendar} />
        <KpiCard title="Active rental" value="1" change="S-Class" icon={Car} />
        <KpiCard title="Wallet" value="$240" change="+$40 rewards" icon={DollarSign} />
        <KpiCard title="Points" value="3,420" change="Gold tier" icon={Users} />
      </div>
      <div className="rounded-2xl border bg-card p-4 shadow-sm">
        <h2 className="mb-4 font-semibold">Performance</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueSeries}>
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="revenue" stroke="#3B82F6" fill="url(#g)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </PortalPage>
  );
}
