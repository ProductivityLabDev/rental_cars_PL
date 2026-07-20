import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, HelpCircle } from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/data/mock";

const extraFaqs = [
  {
    q: "What is your cancellation policy?",
    a: "Free cancellation up to 24 hours before pickup. Late cancellations may incur a one-day charge.",
  },
  {
    q: "Do you offer airport pickup?",
    a: "Yes. SFO Terminal branch operates 24/7 with digital key express pickup.",
  },
  {
    q: "Can I add an additional driver?",
    a: "Additional drivers can be added during booking for $15/day. All drivers must meet age and license requirements.",
  },
  {
    q: "What fuel policy do you use?",
    a: "Full-to-full for petrol vehicles. EVs return with agreed charge level per your rental agreement.",
  },
];

const allFaqs = [...faqs, ...extraFaqs];

export default function FAQ() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return allFaqs.filter(
      (f) => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <PublicLayout>
      <section className="bg-muted/40 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <HelpCircle className="mx-auto h-12 w-12 text-accent" />
            <h1 className="mt-4 text-4xl font-bold">Frequently asked questions</h1>
            <p className="mt-3 text-muted-foreground">
              Everything you need to know about renting with DriveLux.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="rounded-xl pl-10"
            placeholder="Search questions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground">No matching questions found.</p>
        ) : (
          <Accordion type="single" collapsible className="rounded-2xl border bg-card px-6">
            {filtered.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}

        <div className="mt-12 rounded-2xl bg-[#0F172A] p-8 text-center text-white">
          <SectionHeading
            title="Still have questions?"
            description="Our support team is available 24/7 for members and airport customers."
            centered
          />
          <Button asChild className="mt-4 rounded-xl bg-accent hover:bg-accent/90">
            <Link to="/contact">Contact support</Link>
          </Button>
        </div>
      </div>
    </PublicLayout>
  );
}
