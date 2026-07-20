import { useNavigate, useSearchParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { toast } from "react-toastify";
import { useAppDispatch } from "@/store/hooks";
import { setUser } from "@/store/authSlice";
import { ROLE_HOME } from "@/lib/roles";
import { demoUsers } from "@/data/mock";
import { Button } from "@/components/ui/button";

export default function SocialCallback() {
  const [params] = useSearchParams();
  const provider = params.get("provider") ?? "google";
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const label = provider === "apple" ? "Apple" : "Google";
  const Icon = provider === "apple" ? FaApple : FcGoogle;

  function handleContinue() {
    const user = demoUsers[0];
    dispatch(setUser(user));
    toast.success(`Signed in with ${label}`);
    navigate(ROLE_HOME.customer);
  }

  return (
    <div className="space-y-6 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600">
        <CheckCircle2 className="h-8 w-8" />
      </div>

      <div>
        <div className="mb-3 flex items-center justify-center gap-2">
          <Icon className="h-5 w-5" />
          <span className="text-sm font-medium text-muted-foreground">
            {label} authentication
          </span>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">
          Successfully connected
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Your {label} account has been linked. Continue to access your
          DriveLux dashboard.
        </p>
      </div>

      <Button
        className="w-full rounded-xl bg-accent hover:bg-accent/90"
        onClick={handleContinue}
      >
        Continue to DriveLux
      </Button>
    </div>
  );
}
