import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Car } from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { Badge } from "@/components/ui/badge";
import { categories } from "@/data/mock";

export default function Categories() {
  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <SectionHeading
          eyebrow="Categories"
          title="Vehicle categories"
          description="Browse our fleet by category — from economy daily drivers to exotic sports cars."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={`/fleet?category=${encodeURIComponent(cat.name)}`}
                className="group flex overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-md"
              >
                <div className="w-2/5 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="h-full min-h-[140px] w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-5">
                  <div className="flex items-center gap-2">
                    <Car className="h-4 w-4 text-accent" />
                    <h3 className="text-lg font-semibold">{cat.name}</h3>
                  </div>
                  <Badge variant="secondary" className="mt-2 w-fit rounded-lg">
                    {cat.count} vehicles
                  </Badge>
                  <span className="mt-3 flex items-center text-sm text-accent opacity-0 transition group-hover:opacity-100">
                    View fleet <ArrowRight className="ml-1 h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
