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
  company: z.string().min(1, "Required"),
  tax: z.string().min(1, "Required"),
  currency: z.string().min(1, "Required"),
  hours: z.string().min(1, "Required"),
  smtp: z.string().min(1, "Required"),
});

type FormValues = z.infer<typeof schema>;

export default function Page() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  return (
    <PortalPage title="Settings" description="Company, taxes, languages, and notification settings.">
      <form
        className="max-w-2xl space-y-4 rounded-2xl border bg-card p-6 shadow-sm"
        onSubmit={handleSubmit(() => { toast.success("Saved successfully (mock)"); reset(); })}
      >
        <div className="space-y-2">
          <Label htmlFor="company">Company name</Label>
          <Input id="company" className="rounded-xl" {...register("company")} />
          {errors.company && <p className="text-xs text-destructive">{errors.company?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="tax">Default tax %</Label>
          <Input id="tax" className="rounded-xl" {...register("tax")} />
          {errors.tax && <p className="text-xs text-destructive">{errors.tax?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="currency">Currency</Label>
          <Input id="currency" className="rounded-xl" {...register("currency")} />
          {errors.currency && <p className="text-xs text-destructive">{errors.currency?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="hours">Business hours</Label>
          <Input id="hours" className="rounded-xl" {...register("hours")} />
          {errors.hours && <p className="text-xs text-destructive">{errors.hours?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="smtp">SMTP host UI</Label>
          <Input id="smtp" className="rounded-xl" {...register("smtp")} />
          {errors.smtp && <p className="text-xs text-destructive">{errors.smtp?.message}</p>}
        </div>
        <Button type="submit" className="rounded-xl bg-accent hover:bg-accent/90">Save</Button>
      </form>
    </PortalPage>
  );
}
