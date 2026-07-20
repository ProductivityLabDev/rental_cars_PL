import { PortalPage } from "@/components/shared/PortalPage";
import { KpiCard } from "@/components/shared/KpiCard";
import { revenueSeries } from "@/data/mock";
import { Car, Calendar, DollarSign, Users } from "lucide-react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export default function Page() {
  return (
    <PortalPage title="Agent Dashboard" description="Today's pickups, returns, and verifications.">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard title="Pickups today" value="14" change="3 overdue" icon={Calendar} />
        <KpiCard title="Returns today" value="11" change="On track" icon={Car} />
        <KpiCard title="Reservations" value="38" change="+6" icon={Users} />
        <KpiCard title="Collections" value="$18.4k" change="+9%" icon={DollarSign} />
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
