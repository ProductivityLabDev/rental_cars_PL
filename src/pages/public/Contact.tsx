import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { toast } from "react-toastify";
import { PublicLayout } from "@/layouts/PublicLayout";
import { SectionHeading } from "@/components/shared/PageChrome";
import { BranchMap } from "@/components/shared/BranchMap";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { branches } from "@/data/mock";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

export default function Contact() {
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", subject: "", message: "" },
  });

  const onSubmit = () => {
    toast.success("Message sent! We'll reply within one business day.");
    form.reset();
  };

  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          description="Branches, concierge support, and enterprise inquiries."
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <form
            className="space-y-4 rounded-2xl border bg-card p-6 shadow-sm"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" className="rounded-xl" {...form.register("name")} />
              {form.formState.errors.name && (
                <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" className="rounded-xl" {...form.register("email")} />
              {form.formState.errors.email && (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone (optional)</Label>
              <Input id="phone" type="tel" className="rounded-xl" {...form.register("phone")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" className="rounded-xl" {...form.register("subject")} />
              {form.formState.errors.subject && (
                <p className="text-xs text-destructive">{form.formState.errors.subject.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" className="min-h-32 rounded-xl" {...form.register("message")} />
              {form.formState.errors.message && (
                <p className="text-xs text-destructive">{form.formState.errors.message.message}</p>
              )}
            </div>
            <Button type="submit" className="rounded-xl bg-accent hover:bg-accent/90">
              Send message
            </Button>
          </form>

          <div className="space-y-6">
            <BranchMap branches={branches} height={280} />

            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" className="rounded-xl">
                <a href="mailto:hello@drivelux.com">
                  <Mail className="mr-2 h-4 w-4" /> hello@drivelux.com
                </a>
              </Button>
              <Button asChild variant="outline" className="rounded-xl">
                <a href="tel:+14152001000">
                  <Phone className="mr-2 h-4 w-4" /> +1 415 200 1000
                </a>
              </Button>
              <Button asChild className="rounded-xl bg-emerald-600 hover:bg-emerald-700">
                <a href="https://wa.me/14152001000" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp
                </a>
              </Button>
            </div>

            {branches.map((b) => (
              <div key={b.id} className="rounded-2xl border bg-card p-5">
                <h3 className="font-semibold">{b.name}</h3>
                <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  {b.address}, {b.city}
                </p>
                <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" /> {b.phone}
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{b.hours}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}
