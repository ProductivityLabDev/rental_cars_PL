import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { membershipPlans } from "@/data/mock";
import { formatCurrency } from "@/lib/format";

const dailyRates = [
  { category: "Economy", daily: 49, weekly: 289, monthly: 999 },
  { category: "Sedan", daily: 89, weekly: 549, monthly: 1899 },
  { category: "SUV", daily: 129, weekly: 799, monthly: 2799 },
  { category: "Luxury", daily: 199, weekly: 1199, monthly: 4199 },
  { category: "Sports", daily: 299, weekly: 1899, monthly: 6499 },
  { category: "Electric", daily: 129, weekly: 799, monthly: 2899 },
];

const longTerm = [
  { term: "3 months", discount: "10%", example: "Tesla Model 3 from $2,609/mo" },
  { term: "6 months", discount: "15%", example: "BMW 5 Series from $2,974/mo" },
  { term: "12 months", discount: "22%", example: "Mercedes S-Class from $5,069/mo" },
];

const insurancePlans = [
  { name: "Basic", price: "Included", coverage: "Third-party liability" },
  { name: "Standard", price: "$19/day", coverage: "Collision + theft ($500 deductible)" },
  { name: "Premium Cover", price: "$35/day", coverage: "Reduced deductible ($250)" },
  { name: "Full Cover", price: "$49/day", coverage: "Zero deductible + roadside" },
];

const addOns = [
  { name: "GPS Navigation", price: 12 },
  { name: "Additional Driver", price: 15 },
  { name: "Child Seat", price: 18 },
  { name: "WiFi Hotspot", price: 10 },
  { name: "Roadside Assistance Plus", price: 8 },
  { name: "Supercharger Credit (EV)", price: 25 },
];

export default function Pricing() {
  return (
    <PublicLayout>
      <section className="bg-[#0F172A] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Badge className="mb-4 bg-accent/20 text-accent hover:bg-accent/20">Pricing</Badge>
            <h1 className="text-4xl font-bold">Transparent pricing</h1>
            <p className="mt-3 max-w-xl text-slate-300">
              No hidden fees. Daily, weekly, and monthly rates with flexible insurance and add-ons.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6">
        {/* Daily / Weekly / Monthly */}
        <section>
          <SectionHeading eyebrow="Rates" title="Daily, weekly & monthly" />
          <div className="overflow-x-auto rounded-2xl border">
            <table className="w-full min-w-[640px] text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Category</th>
                  <th className="px-4 py-3 text-left font-semibold">Daily</th>
                  <th className="px-4 py-3 text-left font-semibold">Weekly</th>
                  <th className="px-4 py-3 text-left font-semibold">Monthly</th>
                </tr>
              </thead>
              <tbody>
                {dailyRates.map((row) => (
                  <tr key={row.category} className="border-t">
                    <td className="px-4 py-3 font-medium">{row.category}</td>
                    <td className="px-4 py-3">{formatCurrency(row.daily)}</td>
                    <td className="px-4 py-3">{formatCurrency(row.weekly)}</td>
                    <td className="px-4 py-3">{formatCurrency(row.monthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Long-term */}
        <section>
          <SectionHeading eyebrow="Long-term" title="Extended rentals" description="Volume discounts for 3, 6, and 12-month commitments." />
          <div className="grid gap-4 md:grid-cols-3">
            {longTerm.map((lt) => (
              <div key={lt.term} className="rounded-2xl border bg-card p-6">
                <Badge className="bg-accent/10 text-accent hover:bg-accent/10">{lt.discount} off</Badge>
                <h3 className="mt-3 text-lg font-semibold">{lt.term}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{lt.example}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Corporate */}
        <section className="rounded-2xl border bg-muted/30 p-8">
          <SectionHeading eyebrow="Corporate" title="Enterprise fleet" description="Custom SLAs, consolidated invoicing, and dedicated account management." />
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {["Volume pricing", "Multi-location access", "Driver management portal", "Monthly reporting"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <Check className="h-4 w-4 text-accent" /> {item}
              </li>
            ))}
          </ul>
          <Button asChild className="mt-6 rounded-xl bg-accent hover:bg-accent/90">
            <Link to="/contact">Request corporate quote</Link>
          </Button>
        </section>

        {/* Membership */}
        <section>
          <SectionHeading eyebrow="Membership" title="Membership tiers" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {membershipPlans.map((plan) => (
              <div key={plan.tier} className="rounded-2xl border bg-card p-6">
                <h3 className="font-semibold">{plan.tier}</h3>
                <p className="mt-2 text-2xl font-bold">
                  {plan.price === 0 ? "Custom" : `${formatCurrency(plan.price)}/mo`}
                </p>
                <ul className="mt-4 space-y-2">
                  {plan.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {b}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Button asChild variant="outline" className="mt-6 rounded-xl">
            <Link to="/memberships">Compare memberships</Link>
          </Button>
        </section>

        {/* Insurance */}
        <section>
          <SectionHeading eyebrow="Insurance" title="Coverage options" />
          <div className="overflow-x-auto rounded-2xl border">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Plan</th>
                  <th className="px-4 py-3 text-left font-semibold">Price</th>
                  <th className="px-4 py-3 text-left font-semibold">Coverage</th>
                </tr>
              </thead>
              <tbody>
                {insurancePlans.map((plan) => (
                  <tr key={plan.name} className="border-t">
                    <td className="px-4 py-3 font-medium">{plan.name}</td>
                    <td className="px-4 py-3">{plan.price}</td>
                    <td className="px-4 py-3 text-muted-foreground">{plan.coverage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Add-ons */}
        <section>
          <SectionHeading eyebrow="Add-ons" title="Extras & add-ons" description="Per-day pricing. Add during booking." />
          <div className="overflow-x-auto rounded-2xl border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold">Add-on</th>
                  <th className="px-4 py-3 text-left font-semibold">Price / day</th>
                </tr>
              </thead>
              <tbody>
                {addOns.map((addon) => (
                  <tr key={addon.name} className="border-t">
                    <td className="px-4 py-3 font-medium">{addon.name}</td>
                    <td className="px-4 py-3">{formatCurrency(addon.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="text-center">
          <Button asChild size="lg" className="rounded-xl bg-accent hover:bg-accent/90">
            <Link to="/booking">Start booking</Link>
          </Button>
        </div>
      </div>
    </PublicLayout>
  );
}
