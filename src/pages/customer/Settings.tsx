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
  language: z.string().min(1, "Required"),
  currency: z.string().min(1, "Required"),
  alerts: z.string().min(1, "Required"),
  sms: z.string().min(1, "Required"),
});

type FormValues = z.infer<typeof schema>;

export default function Page() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  return (
    <PortalPage title="Settings" description="Communication and rental preferences.">
      <form
        className="max-w-2xl space-y-4 rounded-2xl border bg-card p-6 shadow-sm"
        onSubmit={handleSubmit(() => { toast.success("Saved successfully (mock)"); reset(); })}
      >
        <div className="space-y-2">
          <Label htmlFor="language">Language</Label>
          <Input id="language" className="rounded-xl" {...register("language")} />
          {errors.language && <p className="text-xs text-destructive">{errors.language?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="currency">Currency</Label>
          <Input id="currency" className="rounded-xl" {...register("currency")} />
          {errors.currency && <p className="text-xs text-destructive">{errors.currency?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="alerts">Email alerts</Label>
          <Input id="alerts" className="rounded-xl" {...register("alerts")} />
          {errors.alerts && <p className="text-xs text-destructive">{errors.alerts?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="sms">SMS alerts</Label>
          <Input id="sms" className="rounded-xl" {...register("sms")} />
          {errors.sms && <p className="text-xs text-destructive">{errors.sms?.message}</p>}
        </div>
        <Button type="submit" className="rounded-xl bg-accent hover:bg-accent/90">Save</Button>
      </form>
    </PortalPage>
  );
}
