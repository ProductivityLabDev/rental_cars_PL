import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";

const sections = [
  {
    title: "1. Agreement to terms",
    content:
      "By renting a vehicle from DriveLux Mobility Inc., you agree to these Rental Terms and Conditions, the rental agreement signed at pickup, and all applicable laws. If you do not agree, do not use our services.",
  },
  {
    title: "2. Eligibility",
    content:
      "Renters must be at least 21 years of age (25 for premium and sports categories unless otherwise approved), hold a valid driver's license for at least one year, and present a valid credit card in the renter's name. Additional drivers must meet the same requirements and be registered at booking.",
  },
  {
    title: "3. Booking and payment",
    content:
      "Reservations require a valid payment method. Rates are quoted in USD and include basic liability insurance unless stated otherwise. Taxes, fees, add-ons, and insurance upgrades are charged at checkout. A security deposit may be held on your card at pickup.",
  },
  {
    title: "4. Vehicle use",
    content:
      "Vehicles may only be used on paved public roads within the authorized geographic area specified in your agreement. Prohibited uses include racing, off-road driving (unless vehicle is designated for such use), towing, subleasing, and operation under the influence of alcohol or drugs.",
  },
  {
    title: "5. Pickup and return",
    content:
      "Vehicles must be returned to the agreed location, date, and time with the same fuel/charge level as at pickup. Late returns incur hourly charges up to one full day. One-way rentals are subject to additional fees disclosed at booking.",
  },
  {
    title: "6. Insurance and liability",
    content:
      "Basic third-party liability is included. Optional coverage tiers reduce your financial responsibility for damage and theft. You remain liable for damage caused by negligence, prohibited use, or unauthorized drivers. Report all accidents immediately to DriveLux and local authorities.",
  },
  {
    title: "7. Mileage",
    content:
      "Mileage limits vary by vehicle category and are stated in your rental agreement. Unlimited mileage applies where specified. Excess mileage is billed at the rate disclosed at booking.",
  },
  {
    title: "8. Cancellations and modifications",
    content:
      "Free cancellation is available up to 24 hours before scheduled pickup. Modifications are subject to availability and rate differences. No-shows may be charged up to one day's rental fee.",
  },
  {
    title: "9. Membership benefits",
    content:
      "DriveLux membership discounts and perks apply to qualifying rentals booked through your member account. Benefits cannot be combined with certain promotional offers unless explicitly stated.",
  },
  {
    title: "10. Disputes",
    content:
      "These terms are governed by the laws of the State of California. Disputes shall be resolved through binding arbitration in San Francisco County, except where prohibited by law. Contact legal@drivelux.com for formal notices.",
  },
];

export default function Terms() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <SectionHeading
          eyebrow="Legal"
          title="Rental Terms & Conditions"
          description="Last updated: July 1, 2026"
        />
        <p className="mb-10 text-sm text-muted-foreground">
          These terms govern all DriveLux vehicle rentals. Your signed rental agreement at pickup supplements
          and may override specific provisions where noted.
        </p>
        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-semibold">{section.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{section.content}</p>
            </section>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
