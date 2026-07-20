import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Crown } from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { membershipPlans } from "@/data/mock";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

const tierColors: Record<string, string> = {
  Silver: "border-slate-300",
  Gold: "border-amber-400 ring-2 ring-amber-400/30",
  Premium: "border-accent ring-2 ring-accent/30",
  Corporate: "border-slate-700",
};

export default function Memberships() {
  return (
    <PublicLayout>
      <section className="bg-gradient-to-br from-[#0F172A] to-secondary py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Crown className="mx-auto h-12 w-12 text-accent" />
            <h1 className="mt-4 text-4xl font-bold">DriveLux Memberships</h1>
            <p className="mx-auto mt-3 max-w-lg text-slate-300">
              Unlock discounts, priority booking, upgrades, and exclusive perks with every tier.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <SectionHeading
          eyebrow="Plans"
          title="Choose your tier"
          description="All memberships include priority support and member-only offers."
          centered
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {membershipPlans.map((plan, i) => (
            <motion.div
              key={plan.tier}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "relative flex flex-col rounded-2xl border bg-card p-6 shadow-sm",
                tierColors[plan.tier],
              )}
            >
              {plan.tier === "Gold" && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-500 hover:bg-amber-500">
                  Most popular
                </Badge>
              )}
              <h3 className="text-xl font-bold">{plan.tier}</h3>
              <p className="mt-2">
                <span className="text-3xl font-bold">
                  {plan.price === 0 ? "Custom" : formatCurrency(plan.price)}
                </span>
                {plan.price > 0 && <span className="text-muted-foreground">/month</span>}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={cn(
                  "mt-6 w-full rounded-xl",
                  plan.tier === "Gold" || plan.tier === "Premium"
                    ? "bg-accent hover:bg-accent/90"
                    : "",
                )}
                variant={plan.tier === "Silver" || plan.tier === "Corporate" ? "outline" : "default"}
              >
                <Link to={plan.tier === "Corporate" ? "/contact" : "/auth/register"}>
                  {plan.tier === "Corporate" ? "Contact sales" : "Join now"}
                </Link>
              </Button>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 rounded-2xl bg-muted/40 p-8 text-center">
          <h3 className="text-lg font-semibold">Not sure which tier fits?</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Gold pays for itself with just two rentals per month. Premium includes guaranteed upgrades.
          </p>
          <Button asChild variant="ghost" className="mt-2 text-accent">
            <Link to="/pricing">Compare pricing details</Link>
          </Button>
        </div>
      </div>
    </PublicLayout>
  );
}
