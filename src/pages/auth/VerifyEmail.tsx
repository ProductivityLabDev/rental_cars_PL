import { Link, useNavigate } from "react-router-dom";
import { Mail, CheckCircle2 } from "lucide-react";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";

export default function VerifyEmail() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent">
        <Mail className="h-8 w-8" />
      </div>

      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Verify your email</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          We sent a confirmation link to your inbox. Click the link to activate
          your DriveLux account.
        </p>
      </div>

      <div className="rounded-xl border bg-muted/40 p-4 text-left text-sm">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <p className="text-muted-foreground">
            Check your spam folder if you don&apos;t see the email within a few
            minutes. The link expires in 24 hours.
          </p>
        </div>
      </div>

      <Button
        className="w-full rounded-xl bg-accent hover:bg-accent/90"
        onClick={() => {
          toast.success("Email verified");
          navigate("/customer");
        }}
      >
        I&apos;ve verified my email
      </Button>

      <Button
        variant="outline"
        className="w-full rounded-xl"
        onClick={() => toast.info("Verification email resent")}
      >
        Resend email
      </Button>

      <p className="text-sm text-muted-foreground">
        <Link to="/auth/login" className="text-accent hover:underline">
          Skip for now
        </Link>
      </p>
    </div>
  );
}
