import { useEffect, useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Car,
  Check,
  CreditCard,
  FileText,
  MapPin,
  Shield,
  Sparkles,
  Upload,
  User,
} from "lucide-react";
import { toast } from "react-toastify";
import { PublicLayout } from "@/layouts/PublicLayout";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  resetBooking,
  setStep,
  toggleExtra,
  updateDraft,
} from "@/store/bookingSlice";
import { branches, vehicles } from "@/data/mock";
import { formatCurrency, formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

const STEP_LABELS = [
  "Pickup",
  "Return",
  "Dates",
  "Vehicle",
  "Driver",
  "Identity",
  "Insurance",
  "Extras",
  "Payment",
  "Confirm",
];

const INSURANCE_OPTIONS = [
  {
    id: "Basic",
    label: "Basic",
    price: 0,
    desc: "Collision damage waiver with $2,000 deductible",
  },
  {
    id: "Standard",
    label: "Standard",
    price: 15,
    desc: "Reduced deductible, theft protection included",
  },
  {
    id: "Premium",
    label: "Premium",
    price: 25,
    desc: "Zero deductible, personal accident coverage",
  },
  {
    id: "Full",
    label: "Full",
    price: 40,
    desc: "Complete coverage including tires & glass",
  },
];

const EXTRA_OPTIONS = [
  { id: "GPS", label: "GPS Navigation", price: 8 },
  { id: "Baby Seat", label: "Baby Seat", price: 10 },
  { id: "Additional Driver", label: "Additional Driver", price: 12 },
  { id: "WiFi", label: "Mobile WiFi Hotspot", price: 6 },
  { id: "Roadside", label: "Roadside Assistance Plus", price: 9 },
];

const PAYMENT_METHODS = [
  { id: "card", label: "Credit / Debit Card" },
  { id: "apple", label: "Apple Pay" },
  { id: "wallet", label: "DriveLux Wallet" },
  { id: "corporate", label: "Corporate Account" },
];

function daysBetween(start: string, end: string) {
  if (!start || !end) return 0;
  const a = new Date(start);
  const b = new Date(end);
  const diff = Math.ceil((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(diff, 1);
}

function useBookingCosts() {
  const draft = useAppSelector((s) => s.booking);
  const vehicle = vehicles.find((v) => v.id === draft.vehicleId);
  const days = daysBetween(draft.pickupDate, draft.returnDate);
  const base = vehicle ? vehicle.pricePerDay * days : 0;
  const insuranceRate =
    INSURANCE_OPTIONS.find((i) => i.id === draft.insurance)?.price ?? 0;
  const insurance = insuranceRate * days;
  const extrasTotal = draft.extras.reduce((sum, id) => {
    const extra = EXTRA_OPTIONS.find((e) => e.id === id);
    return sum + (extra?.price ?? 0) * days;
  }, 0);
  const subtotal = base + insurance + extrasTotal;
  const discount =
    draft.coupon.toUpperCase() === "DRIVELUX10" ? subtotal * 0.1 : 0;
  const taxable = subtotal - discount;
  const tax = taxable * 0.1;
  const total = taxable + tax;

  return { vehicle, days, base, insurance, extrasTotal, subtotal, discount, tax, total };
}

function BookingSummary() {
  const draft = useAppSelector((s) => s.booking);
  const { vehicle, days, base, insurance, extrasTotal, discount, tax, total } =
    useBookingCosts();
  const pickup = branches.find((b) => b.id === draft.pickupBranchId);
  const ret = branches.find((b) => b.id === draft.returnBranchId);

  return (
    <aside className="sticky top-24 space-y-4 rounded-2xl border bg-card p-5 shadow-sm">
      <h3 className="font-semibold">Booking summary</h3>

      <div className="space-y-2 text-sm">
        {pickup && (
          <div className="flex gap-2 text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <p className="font-medium text-foreground">Pickup</p>
              <p>{pickup.name}</p>
            </div>
          </div>
        )}
        {ret && (
          <div className="flex gap-2 text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <p className="font-medium text-foreground">Return</p>
              <p>{ret.name}</p>
            </div>
          </div>
        )}
        {draft.pickupDate && draft.returnDate && (
          <div className="flex gap-2 text-muted-foreground">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <p>
                {formatDate(draft.pickupDate)} → {formatDate(draft.returnDate)}
              </p>
              <p>{days} day{days !== 1 ? "s" : ""}</p>
            </div>
          </div>
        )}
        {vehicle && (
          <div className="flex gap-2 text-muted-foreground">
            <Car className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <div>
              <p className="font-medium text-foreground">{vehicle.name}</p>
              <p>{formatCurrency(vehicle.pricePerDay)}/day</p>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-1.5 border-t pt-4 text-sm">
        {base > 0 && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Vehicle rental</span>
            <span>{formatCurrency(base)}</span>
          </div>
        )}
        {insurance > 0 && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Insurance ({draft.insurance})</span>
            <span>{formatCurrency(insurance)}</span>
          </div>
        )}
        {extrasTotal > 0 && (
          <div className="flex justify-between">
            <span className="text-muted-foreground">Extras</span>
            <span>{formatCurrency(extrasTotal)}</span>
          </div>
        )}
        {discount > 0 && (
          <div className="flex justify-between text-emerald-600">
            <span>Coupon (DRIVELUX10)</span>
            <span>-{formatCurrency(discount)}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-muted-foreground">Taxes (10%)</span>
          <span>{formatCurrency(tax)}</span>
        </div>
        <div className="flex justify-between border-t pt-2 text-base font-semibold">
          <span>Estimated total</span>
          <span className="text-accent">{formatCurrency(total)}</span>
        </div>
      </div>
    </aside>
  );
}

export default function BookingWizard() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const draft = useAppSelector((s) => s.booking);
  const { vehicle, days, total } = useBookingCosts();

  const vehicleParam = searchParams.get("vehicle");

  useEffect(() => {
    if (vehicleParam) {
      const v = vehicles.find((x) => x.id === vehicleParam);
      if (v && v.availability === "available") {
        dispatch(updateDraft({ vehicleId: vehicleParam }));
      }
    }
  }, [vehicleParam, dispatch]);

  const availableVehicles = useMemo(
    () => vehicles.filter((v) => v.availability === "available"),
    [],
  );

  const progress = (draft.step / STEP_LABELS.length) * 100;

  function canProceed(): boolean {
    switch (draft.step) {
      case 1:
        return !!draft.pickupBranchId;
      case 2:
        return !!draft.returnBranchId;
      case 3:
        return (
          !!draft.pickupDate &&
          !!draft.returnDate &&
          draft.returnDate >= draft.pickupDate
        );
      case 4:
        return !!draft.vehicleId;
      case 5:
        return (
          draft.driverName.length > 1 &&
          draft.driverEmail.includes("@") &&
          draft.driverPhone.length >= 10 &&
          draft.licenseNumber.length >= 5
        );
      case 6:
        return true;
      case 7:
        return !!draft.insurance;
      case 8:
        return true;
      case 9:
        return !!draft.paymentMethod;
      case 10:
        return true;
      default:
        return false;
    }
  }

  function goNext() {
    if (!canProceed()) {
      toast.error("Please complete all required fields");
      return;
    }
    if (draft.step < 10) {
      dispatch(setStep(draft.step + 1));
    }
  }

  function goBack() {
    if (draft.step > 1) {
      dispatch(setStep(draft.step - 1));
    }
  }

  function handleConfirm() {
    toast.success("Booking confirmed! Your rental is reserved.");
    dispatch(resetBooking());
    navigate("/customer/rentals");
  }

  const stepIcons = [MapPin, MapPin, Calendar, Car, User, FileText, Shield, Sparkles, CreditCard, Check];

  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Book your vehicle
          </h1>
          <p className="mt-2 text-muted-foreground">
            Complete your reservation in {STEP_LABELS.length} easy steps
          </p>
        </div>

        <div className="mb-8 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">
              Step {draft.step} of {STEP_LABELS.length}: {STEP_LABELS[draft.step - 1]}
            </span>
            <span className="text-muted-foreground">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="hidden gap-1 overflow-x-auto pb-1 sm:flex">
            {STEP_LABELS.map((label, i) => {
              const Icon = stepIcons[i];
              const active = i + 1 === draft.step;
              const done = i + 1 < draft.step;
              return (
                <div
                  key={label}
                  className={cn(
                    "flex min-w-[5rem] flex-col items-center gap-1 text-center",
                    active || done ? "opacity-100" : "opacity-40",
                  )}
                >
                  <div
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-full text-xs",
                      done
                        ? "bg-accent text-white"
                        : active
                          ? "bg-accent/20 text-accent"
                          : "bg-muted text-muted-foreground",
                    )}
                  >
                    {done ? <Check className="h-4 w-4" /> : <Icon className="h-3.5 w-3.5" />}
                  </div>
                  <span className="text-[10px] font-medium">{label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="min-h-[400px] rounded-2xl border bg-card p-6 shadow-sm">
            {draft.step === 1 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Pickup location</h2>
                <p className="text-sm text-muted-foreground">
                  Where would you like to collect your vehicle?
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {branches.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() =>
                        dispatch(updateDraft({ pickupBranchId: b.id }))
                      }
                      className={cn(
                        "rounded-xl border p-4 text-left transition hover:border-accent/50",
                        draft.pickupBranchId === b.id
                          ? "border-accent bg-accent/10"
                          : "border-border",
                      )}
                    >
                      <p className="font-medium">{b.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {b.address}, {b.city}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {b.hours} · {b.fleetCount} vehicles
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {draft.step === 2 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Return location</h2>
                <p className="text-sm text-muted-foreground">
                  Return to the same branch or choose a different location
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {branches.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() =>
                        dispatch(updateDraft({ returnBranchId: b.id }))
                      }
                      className={cn(
                        "rounded-xl border p-4 text-left transition hover:border-accent/50",
                        draft.returnBranchId === b.id
                          ? "border-accent bg-accent/10"
                          : "border-border",
                      )}
                    >
                      <p className="font-medium">{b.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {b.address}, {b.city}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {draft.step === 3 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Rental dates</h2>
                <p className="text-sm text-muted-foreground">
                  Select your pickup and return dates
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="pickupDate">Pickup date</Label>
                    <Input
                      id="pickupDate"
                      type="date"
                      className="rounded-xl"
                      min={new Date().toISOString().slice(0, 10)}
                      value={draft.pickupDate}
                      onChange={(e) =>
                        dispatch(updateDraft({ pickupDate: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="returnDate">Return date</Label>
                    <Input
                      id="returnDate"
                      type="date"
                      className="rounded-xl"
                      min={draft.pickupDate || new Date().toISOString().slice(0, 10)}
                      value={draft.returnDate}
                      onChange={(e) =>
                        dispatch(updateDraft({ returnDate: e.target.value }))
                      }
                    />
                  </div>
                </div>
                {days > 0 && (
                  <p className="text-sm text-accent">
                    {days} rental day{days !== 1 ? "s" : ""} selected
                  </p>
                )}
              </div>
            )}

            {draft.step === 4 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Choose your vehicle</h2>
                <p className="text-sm text-muted-foreground">
                  {availableVehicles.length} vehicles available
                </p>
                <div className="grid gap-3">
                  {availableVehicles.map((v) => (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() =>
                        dispatch(updateDraft({ vehicleId: v.id }))
                      }
                      className={cn(
                        "flex items-center gap-4 rounded-xl border p-3 text-left transition hover:border-accent/50",
                        draft.vehicleId === v.id
                          ? "border-accent bg-accent/10"
                          : "border-border",
                      )}
                    >
                      <img
                        src={v.images[0]}
                        alt=""
                        className="h-20 w-28 rounded-xl object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-medium">{v.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {v.category} · {v.specs.fuelType} · {v.specs.seats}{" "}
                          seats
                        </p>
                        <p className="mt-1 font-semibold text-accent">
                          {formatCurrency(v.pricePerDay)}/day
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {draft.step === 5 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Driver details</h2>
                <p className="text-sm text-muted-foreground">
                  Primary driver information for the rental agreement
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="driverName">Full name</Label>
                    <Input
                      id="driverName"
                      className="rounded-xl"
                      placeholder="Alex Morgan"
                      value={draft.driverName}
                      onChange={(e) =>
                        dispatch(updateDraft({ driverName: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="driverEmail">Email</Label>
                    <Input
                      id="driverEmail"
                      type="email"
                      className="rounded-xl"
                      placeholder="alex@example.com"
                      value={draft.driverEmail}
                      onChange={(e) =>
                        dispatch(updateDraft({ driverEmail: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="driverPhone">Phone</Label>
                    <Input
                      id="driverPhone"
                      type="tel"
                      className="rounded-xl"
                      placeholder="+1 415 555 0100"
                      value={draft.driverPhone}
                      onChange={(e) =>
                        dispatch(updateDraft({ driverPhone: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="licenseNumber">License number</Label>
                    <Input
                      id="licenseNumber"
                      className="rounded-xl"
                      placeholder="D1234567"
                      value={draft.licenseNumber}
                      onChange={(e) =>
                        dispatch(updateDraft({ licenseNumber: e.target.value }))
                      }
                    />
                  </div>
                </div>
              </div>
            )}

            {draft.step === 6 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Identity verification</h2>
                <p className="text-sm text-muted-foreground">
                  Upload documents for a faster check-in (optional for demo)
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { label: "Driver's license (front)", icon: FileText },
                    { label: "Driver's license (back)", icon: FileText },
                    { label: "Selfie verification", icon: User },
                    { label: "Proof of address", icon: MapPin },
                  ].map((doc) => (
                    <div
                      key={doc.label}
                      className="flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-border p-8 text-center transition hover:border-accent/50 hover:bg-accent/5"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                        <Upload className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{doc.label}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          PNG, JPG or PDF · Max 10MB
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="rounded-xl"
                        onClick={() =>
                          toast.info(`${doc.label} upload simulated`)
                        }
                      >
                        Choose file
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {draft.step === 7 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Insurance coverage</h2>
                <p className="text-sm text-muted-foreground">
                  Select the protection level that fits your trip
                </p>
                <div className="grid gap-3">
                  {INSURANCE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        dispatch(updateDraft({ insurance: opt.id }))
                      }
                      className={cn(
                        "rounded-xl border p-4 text-left transition hover:border-accent/50",
                        draft.insurance === opt.id
                          ? "border-accent bg-accent/10"
                          : "border-border",
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-medium">{opt.label}</p>
                        <p className="font-semibold text-accent">
                          {opt.price === 0
                            ? "Included"
                            : `${formatCurrency(opt.price)}/day`}
                        </p>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {opt.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {draft.step === 8 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Add extras</h2>
                <p className="text-sm text-muted-foreground">
                  Enhance your rental with optional add-ons
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {EXTRA_OPTIONS.map((extra) => {
                    const selected = draft.extras.includes(extra.id);
                    return (
                      <button
                        key={extra.id}
                        type="button"
                        onClick={() => dispatch(toggleExtra(extra.id))}
                        className={cn(
                          "rounded-xl border p-4 text-left transition hover:border-accent/50",
                          selected
                            ? "border-accent bg-accent/10"
                            : "border-border",
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <p className="font-medium">{extra.label}</p>
                          {selected && (
                            <Check className="h-4 w-4 text-accent" />
                          )}
                        </div>
                        <p className="mt-1 text-sm text-accent">
                          {formatCurrency(extra.price)}/day
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {draft.step === 9 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Payment</h2>
                <p className="text-sm text-muted-foreground">
                  Choose how you&apos;d like to pay
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {PAYMENT_METHODS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() =>
                        dispatch(updateDraft({ paymentMethod: m.id }))
                      }
                      className={cn(
                        "rounded-xl border px-4 py-3 text-sm font-medium transition hover:border-accent/50",
                        draft.paymentMethod === m.id
                          ? "border-accent bg-accent/10 text-accent"
                          : "border-border",
                      )}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="coupon">Coupon code</Label>
                  <Input
                    id="coupon"
                    className="rounded-xl"
                    placeholder="Try DRIVELUX10 for 10% off"
                    value={draft.coupon}
                    onChange={(e) =>
                      dispatch(updateDraft({ coupon: e.target.value }))
                    }
                  />
                  {draft.coupon.toUpperCase() === "DRIVELUX10" && (
                    <p className="text-xs text-emerald-600">
                      10% discount applied
                    </p>
                  )}
                </div>
              </div>
            )}

            {draft.step === 10 && (
              <div className="space-y-4">
                <h2 className="text-xl font-semibold">Confirm your booking</h2>
                <p className="text-sm text-muted-foreground">
                  Review your reservation before confirming
                </p>
                <div className="space-y-3 rounded-xl border bg-muted/30 p-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Pickup</span>
                    <span className="font-medium">
                      {branches.find((b) => b.id === draft.pickupBranchId)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Return</span>
                    <span className="font-medium">
                      {branches.find((b) => b.id === draft.returnBranchId)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Dates</span>
                    <span className="font-medium">
                      {draft.pickupDate && formatDate(draft.pickupDate)} –{" "}
                      {draft.returnDate && formatDate(draft.returnDate)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vehicle</span>
                    <span className="font-medium">{vehicle?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Driver</span>
                    <span className="font-medium">{draft.driverName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Insurance</span>
                    <span className="font-medium">{draft.insurance}</span>
                  </div>
                  {draft.extras.length > 0 && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Extras</span>
                      <span className="font-medium">{draft.extras.join(", ")}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment</span>
                    <span className="font-medium capitalize">
                      {draft.paymentMethod.replace("_", " ")}
                    </span>
                  </div>
                  <div className="flex justify-between border-t pt-2 text-base font-semibold">
                    <span>Total</span>
                    <span className="text-accent">{formatCurrency(total)}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-between gap-3 border-t pt-6">
              <Button
                type="button"
                variant="outline"
                className="rounded-xl"
                disabled={draft.step === 1}
                onClick={goBack}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back
              </Button>
              {draft.step < 10 ? (
                <Button
                  type="button"
                  className="rounded-xl bg-accent hover:bg-accent/90"
                  disabled={!canProceed()}
                  onClick={goNext}
                >
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  className="rounded-xl bg-accent hover:bg-accent/90"
                  onClick={handleConfirm}
                >
                  <Check className="mr-2 h-4 w-4" />
                  Confirm booking
                </Button>
              )}
            </div>
          </div>

          <BookingSummary />
        </div>
      </div>
    </PublicLayout>
  );
}
