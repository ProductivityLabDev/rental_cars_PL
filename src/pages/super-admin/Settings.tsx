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
  smtp: z.string().min(1, "Required"),
  apiKey: z.string().min(1, "Required"),
  theme: z.string().min(1, "Required"),
  languages: z.string().min(1, "Required"),
  currencies: z.string().min(1, "Required"),
});

type FormValues = z.infer<typeof schema>;

export default function Page() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  return (
    <PortalPage title="Platform Settings" description="SMTP, API keys, themes, languages, currencies.">
      <form
        className="max-w-2xl space-y-4 rounded-2xl border bg-card p-6 shadow-sm"
        onSubmit={handleSubmit(() => { toast.success("Saved successfully (mock)"); reset(); })}
      >
        <div className="space-y-2">
          <Label htmlFor="smtp">SMTP UI</Label>
          <Input id="smtp" className="rounded-xl" {...register("smtp")} />
          {errors.smtp && <p className="text-xs text-destructive">{errors.smtp?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="apiKey">API Keys UI</Label>
          <Input id="apiKey" className="rounded-xl" {...register("apiKey")} />
          {errors.apiKey && <p className="text-xs text-destructive">{errors.apiKey?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="theme">Default theme</Label>
          <Input id="theme" className="rounded-xl" {...register("theme")} />
          {errors.theme && <p className="text-xs text-destructive">{errors.theme?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="languages">Languages</Label>
          <Input id="languages" className="rounded-xl" {...register("languages")} />
          {errors.languages && <p className="text-xs text-destructive">{errors.languages?.message}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="currencies">Currencies</Label>
          <Input id="currencies" className="rounded-xl" {...register("currencies")} />
          {errors.currencies && <p className="text-xs text-destructive">{errors.currencies?.message}</p>}
        </div>
        <Button type="submit" className="rounded-xl bg-accent hover:bg-accent/90">Save</Button>
      </form>
    </PortalPage>
  );
}
