import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import { FcGoogle } from "react-icons/fc";
import { FaApple } from "react-icons/fa";
import { useAppDispatch } from "@/store/hooks";
import { demoLogin, setUser } from "@/store/authSlice";
import { ROLE_HOME, ROLE_LABELS } from "@/lib/roles";
import { demoUsers } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { UserRole } from "@/types";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(4, "Password must be at least 4 characters"),
});

type FormValues = z.infer<typeof schema>;

const roles: UserRole[] = [
  "customer",
  "rental_agent",
  "fleet_manager",
  "admin",
  "super_admin",
];

export default function Login() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  function handleSuccess(role: UserRole) {
    toast.success(`Welcome back, ${ROLE_LABELS[role]}!`);
    navigate(ROLE_HOME[role]);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign in to your DriveLux account
        </p>
      </div>

      <form
        className="space-y-4"
        onSubmit={form.handleSubmit((values) => {
          const matched =
            demoUsers.find(
              (u) => u.email.toLowerCase() === values.email.toLowerCase(),
            ) ?? demoUsers[0];
          dispatch(
            setUser({
              ...matched,
              email: values.email,
            }),
          );
          handleSuccess(matched.role);
        })}
      >
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            className="rounded-xl"
            type="email"
            placeholder="you@example.com"
            {...form.register("email")}
          />
          {form.formState.errors.email && (
            <p className="text-xs text-destructive">
              {form.formState.errors.email.message}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            className="rounded-xl"
            type="password"
            placeholder="••••••••"
            {...form.register("password")}
          />
          {form.formState.errors.password && (
            <p className="text-xs text-destructive">
              {form.formState.errors.password.message}
            </p>
          )}
        </div>
        <div className="flex items-center justify-between text-sm">
          <Link
            to="/auth/forgot-password"
            className="text-accent hover:underline"
          >
            Forgot password?
          </Link>
          <Link
            to="/auth/register"
            className="text-muted-foreground hover:text-foreground"
          >
            Create account
          </Link>
        </div>
        <Button
          type="submit"
          className="w-full rounded-xl bg-accent hover:bg-accent/90"
        >
          Sign in
        </Button>
      </form>

      <div className="grid gap-2">
        <Button
          type="button"
          variant="outline"
          className="w-full rounded-xl"
          onClick={() => navigate("/auth/social-callback?provider=google")}
        >
          <FcGoogle className="mr-2 h-4 w-4" />
          Continue with Google
        </Button>
        <Button
          type="button"
          variant="outline"
          className="w-full rounded-xl"
          onClick={() => navigate("/auth/social-callback?provider=apple")}
        >
          <FaApple className="mr-2 h-4 w-4" />
          Continue with Apple
        </Button>
      </div>

      <div className="flex items-center gap-3 text-xs text-muted-foreground">
        <div className="h-px flex-1 bg-border" />
        Demo portals
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {roles.map((role) => (
          <Button
            key={role}
            type="button"
            variant="outline"
            className="rounded-xl text-xs"
            onClick={() => {
              dispatch(demoLogin(role));
              handleSuccess(role);
            }}
          >
            {ROLE_LABELS[role]}
          </Button>
        ))}
      </div>
    </div>
  );
}
