import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setUser } from "@/store/authSlice";
import { ROLE_HOME } from "@/lib/roles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const preferences = [
  { id: "electric", label: "Electric vehicles" },
  { id: "luxury", label: "Luxury & premium" },
  { id: "suv", label: "SUVs & family" },
  { id: "airport", label: "Airport pickup" },
];

const schema = z.object({
  phone: z.string().min(10, "Enter a valid phone number"),
  licenseNumber: z.string().min(5, "Enter your license number"),
  preferences: z.array(z.string()).optional(),
});

type FormValues = z.infer<typeof schema>;

export default function ProfileSetup() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const navigate = useNavigate();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { phone: "", licenseNumber: "", preferences: [] },
  });

  const selected = form.watch("preferences") ?? [];

  function togglePreference(id: string) {
    const next = selected.includes(id)
      ? selected.filter((p) => p !== id)
      : [...selected, id];
    form.setValue("preferences", next);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Complete your profile</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Add a few details so we can personalize your rental experience
        </p>
      </div>

      <form
        className="space-y-4"
        onSubmit={form.handleSubmit((values) => {
          if (user) {
            dispatch(
              setUser({
                ...user,
                phone: values.phone,
              }),
            );
          }
          toast.success("Profile saved — welcome to DriveLux!");
          navigate("/auth/verify-email");
        })}
      >
        <div className="space-y-2">
          <Label htmlFor="phone">Phone number</Label>
          <Input
            id="phone"
            className="rounded-xl"
            type="tel"
            placeholder="+1 415 555 0100"
            {...form.register("phone")}
          />
          {form.formState.errors.phone && (
            <p className="text-xs text-destructive">
              {form.formState.errors.phone.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="license">Driver&apos;s license number</Label>
          <Input
            id="license"
            className="rounded-xl"
            placeholder="D1234567"
            {...form.register("licenseNumber")}
          />
          {form.formState.errors.licenseNumber && (
            <p className="text-xs text-destructive">
              {form.formState.errors.licenseNumber.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Rental preferences</Label>
          <div className="grid grid-cols-2 gap-2">
            {preferences.map((pref) => (
              <button
                key={pref.id}
                type="button"
                onClick={() => togglePreference(pref.id)}
                className={`rounded-xl border px-3 py-2.5 text-left text-sm transition ${
                  selected.includes(pref.id)
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border hover:border-accent/50"
                }`}
              >
                {pref.label}
              </button>
            ))}
          </div>
        </div>

        <Button
          type="submit"
          className="w-full rounded-xl bg-accent hover:bg-accent/90"
        >
          Save & continue
        </Button>
        <Button
          type="button"
          variant="ghost"
          className="w-full rounded-xl"
          onClick={() => navigate(ROLE_HOME.customer)}
        >
          Skip for now
        </Button>
      </form>
    </div>
  );
}
