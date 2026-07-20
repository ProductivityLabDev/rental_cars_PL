import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { PortalPage } from "@/components/shared/PortalPage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().min(1, "Required"),
  email: z.string().min(1, "Required"),
  phone: z.string().min(1, "Required"),
  emergency: z.string().min(1, "Required"),
  notes: z.string().min(1, "Required"),
});

type FormValues = z.infer<typeof schema>;

export default function Page() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  return (
    <PortalPage title="Profile" description="Personal information and emergency contact.">
      <form
        className="max-w-2xl space-y-4 rounded-2xl border bg-card p-6 shadow-sm"
        onSubmit={handleSubmit(() => { toast.success("Saved successfully (mock)"); reset(); })}
      >
        <div className="space-y-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" className="rounded-xl" {...register("name")} />
          {errors.name && <p className="text-xs text-destructive">{errors.name?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" className="rounded-xl" {...register("email")} />
          {errors.email && <p className="text-xs text-destructive">{errors.email?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" className="rounded-xl" {...register("phone")} />
          {errors.phone && <p className="text-xs text-destructive">{errors.phone?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="emergency">Emergency contact</Label>
          <Input id="emergency" className="rounded-xl" {...register("emergency")} />
          {errors.emergency && <p className="text-xs text-destructive">{errors.emergency?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="notes">Preferences</Label>
          <Textarea id="notes" className="rounded-xl" {...register("notes")} />
          {errors.notes && <p className="text-xs text-destructive">{errors.notes?.message}</p>}
        </div>
        <Button type="submit" className="rounded-xl bg-accent hover:bg-accent/90">Save</Button>
      </form>
    </PortalPage>
  );
}
