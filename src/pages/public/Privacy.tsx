import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";

const sections = [
  {
    title: "1. Introduction",
    content:
      "DriveLux Mobility Inc. (\"DriveLux,\" \"we,\" \"us\") operates the drivelux.com website and mobile applications. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our car rental services.",
  },
  {
    title: "2. Information we collect",
    content:
      "We collect personal information you provide directly (name, email, phone, driver's license, payment details), automatically collected data (device information, IP address, usage analytics), and location data when you use our app or opt into vehicle tracking during active rentals.",
  },
  {
    title: "3. How we use your information",
    content:
      "We use collected information to process bookings, verify identity, manage rentals, process payments, communicate service updates, improve our platform, prevent fraud, and comply with legal obligations. Marketing communications are sent only with your consent.",
  },
  {
    title: "4. Sharing of information",
    content:
      "We may share information with payment processors, insurance partners, fleet maintenance providers, and law enforcement when required by law. We do not sell personal information to third parties for their marketing purposes.",
  },
  {
    title: "5. Data retention",
    content:
      "Rental records and identity verification documents are retained for seven years or as required by applicable law. Account data is retained while your account is active and for a reasonable period thereafter.",
  },
  {
    title: "6. Your rights",
    content:
      "Depending on your jurisdiction, you may have rights to access, correct, delete, or port your personal data, and to opt out of certain processing. Contact privacy@drivelux.com to exercise these rights.",
  },
  {
    title: "7. Cookies and tracking",
    content:
      "We use cookies and similar technologies for authentication, preferences, analytics, and advertising. You may manage cookie preferences through your browser settings or our cookie consent tool.",
  },
  {
    title: "8. Security",
    content:
      "We implement industry-standard encryption, access controls, and regular security assessments. No method of transmission over the Internet is 100% secure; we cannot guarantee absolute security.",
  },
  {
    title: "9. International transfers",
    content:
      "Your information may be processed in the United States and other countries where we or our service providers operate. We use appropriate safeguards for cross-border data transfers.",
  },
  {
    title: "10. Contact us",
    content:
      "For privacy inquiries: privacy@drivelux.com or DriveLux Mobility Inc., 100 Market St, San Francisco, CA 94105.",
  },
];

export default function Privacy() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <SectionHeading
          eyebrow="Legal"
          title="Privacy Policy"
          description={`Last updated: July 1, 2026`}
        />
        <p className="mb-10 text-sm text-muted-foreground">
          This policy applies to all users of DriveLux services in the United States. Please read it carefully
          before using our platform.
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
