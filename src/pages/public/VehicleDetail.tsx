import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Star,
  Shield,
  Fuel,
  Users,
  Gauge,
  DoorOpen,
  Luggage,
  CheckCircle2,
} from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { VehicleCard } from "@/components/fleet/VehicleCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { vehicles, reviews, faqs } from "@/data/mock";
import { formatCurrency, formatDate, cnStatus } from "@/lib/format";
import { useAppDispatch } from "@/store/hooks";
import { addRecentlyViewed } from "@/store/wishlistSlice";
import { cn } from "@/lib/utils";

export default function VehicleDetail() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const [activeImage, setActiveImage] = useState(0);
  const [calendarDate, setCalendarDate] = useState<Date | undefined>(new Date());

  const vehicle = vehicles.find((v) => v.id === id);

  useEffect(() => {
    if (id) dispatch(addRecentlyViewed(id));
  }, [id, dispatch]);

  const vehicleReviews = useMemo(
    () => reviews.filter((r) => r.vehicleId === id),
    [id],
  );

  const related = useMemo(() => {
    if (!vehicle) return [];
    return vehicles
      .filter((v) => v.category === vehicle.category && v.id !== vehicle.id)
      .slice(0, 3);
  }, [vehicle]);

  if (!vehicle) {
    return (
      <PublicLayout>
        <div className="mx-auto max-w-7xl px-4 py-24 text-center sm:px-6">
          <h1 className="text-2xl font-semibold">Vehicle not found</h1>
          <Button asChild className="mt-4 rounded-xl">
            <Link to="/fleet">Back to fleet</Link>
          </Button>
        </div>
      </PublicLayout>
    );
  }

  const specItems = [
    { icon: Fuel, label: "Fuel", value: vehicle.specs.fuelType },
    { icon: Gauge, label: "Transmission", value: vehicle.specs.transmission },
    { icon: Users, label: "Seats", value: String(vehicle.specs.seats) },
    { icon: DoorOpen, label: "Doors", value: String(vehicle.specs.doors) },
    { icon: Luggage, label: "Luggage", value: String(vehicle.specs.luggage) },
    { icon: Gauge, label: "Mileage", value: vehicle.specs.mileage },
  ];

  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Link to="/fleet" className="hover:text-foreground">Fleet</Link>
          <span>/</span>
          <span className="text-foreground">{vehicle.name}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {/* Gallery */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="overflow-hidden rounded-2xl border">
              <img
                src={vehicle.images[activeImage]}
                alt={vehicle.name}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {vehicle.images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "h-16 w-24 flex-shrink-0 overflow-hidden rounded-lg border-2 transition",
                    activeImage === i ? "border-accent" : "border-transparent opacity-70",
                  )}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <Badge className={cn("capitalize", cnStatus(vehicle.availability))}>
              {vehicle.availability.replaceAll("_", " ")}
            </Badge>
            <p className="mt-2 text-sm uppercase tracking-wide text-muted-foreground">{vehicle.category}</p>
            <h1 className="text-3xl font-bold">{vehicle.name}</h1>
            <div className="mt-2 flex items-center gap-2">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span className="font-medium">{vehicle.rating}</span>
              <span className="text-sm text-muted-foreground">({vehicle.reviewCount} reviews)</span>
            </div>
            <p className="mt-4 text-muted-foreground">{vehicle.description}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              {vehicle.year} · {vehicle.color} · {vehicle.location}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-4 rounded-2xl border bg-muted/30 p-4">
              <div>
                <p className="text-xs text-muted-foreground">Daily</p>
                <p className="text-xl font-semibold">{formatCurrency(vehicle.pricePerDay)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Weekly</p>
                <p className="text-xl font-semibold">{formatCurrency(vehicle.weeklyPrice)}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Monthly</p>
                <p className="text-xl font-semibold">{formatCurrency(vehicle.monthlyPrice)}</p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4 text-accent" />
              {vehicle.insuranceIncluded ? (
                <span>Basic insurance included — upgrades available at checkout</span>
              ) : (
                <span>Insurance required — select a plan at checkout</span>
              )}
            </div>

            <Button asChild size="lg" className="mt-6 w-full rounded-xl bg-accent hover:bg-accent/90 sm:w-auto">
              <Link to={`/booking?vehicle=${vehicle.id}`}>Book now</Link>
            </Button>
          </motion.div>
        </div>

        {/* Specs */}
        <section className="mt-16">
          <h2 className="text-xl font-semibold">Specifications</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {specItems.map((s) => (
              <div key={s.label} className="rounded-xl border bg-card p-4 text-center">
                <s.icon className="mx-auto h-5 w-5 text-accent" />
                <p className="mt-2 text-xs text-muted-foreground">{s.label}</p>
                <p className="font-medium">{s.value}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {vehicle.features.map((f) => (
              <Badge key={f} variant="secondary" className="rounded-lg">
                <CheckCircle2 className="mr-1 h-3 w-3" /> {f}
              </Badge>
            ))}
          </div>
        </section>

        {/* Availability calendar placeholder */}
        <section className="mt-16 grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-semibold">Availability</h2>
            <p className="mt-1 text-sm text-muted-foreground">Select dates to check availability (placeholder).</p>
            <div className="mt-4 w-fit rounded-2xl border">
              <Calendar mode="single" selected={calendarDate} onSelect={setCalendarDate} />
            </div>
          </div>
          <div className="rounded-2xl border bg-muted/30 p-6">
            <h3 className="font-semibold">Insurance options</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex justify-between border-b pb-2">
                <span>Basic (included)</span>
                <span className="text-muted-foreground">Liability only</span>
              </li>
              <li className="flex justify-between border-b pb-2">
                <span>Standard</span>
                <span>{formatCurrency(19)}/day</span>
              </li>
              <li className="flex justify-between border-b pb-2">
                <span>Premium Cover</span>
                <span>{formatCurrency(35)}/day</span>
              </li>
              <li className="flex justify-between">
                <span>Full Cover</span>
                <span>{formatCurrency(49)}/day</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Reviews */}
        <section className="mt-16">
          <h2 className="text-xl font-semibold">Customer reviews</h2>
          {vehicleReviews.length === 0 ? (
            <p className="mt-4 text-sm text-muted-foreground">No reviews yet for this vehicle.</p>
          ) : (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {vehicleReviews.map((r) => (
                <div key={r.id} className="rounded-2xl border bg-card p-5">
                  <div className="flex gap-1">
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">&ldquo;{r.comment}&rdquo;</p>
                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{r.customerName}</span>
                    <span>{formatDate(r.date)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-semibold">Related vehicles</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((v) => (
                <VehicleCard key={v.id} vehicle={v} />
              ))}
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="mt-16">
          <h2 className="text-xl font-semibold">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-4 rounded-2xl border px-6">
            {faqs.slice(0, 4).map((f, i) => (
              <AccordionItem key={f.q} value={`vfaq-${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>
    </PublicLayout>
  );
}
