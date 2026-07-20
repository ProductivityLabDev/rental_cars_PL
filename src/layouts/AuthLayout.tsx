import { Link, Outlet } from "react-router-dom";
import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";

export function AuthLayout() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="relative hidden gradient-hero lg:flex flex-col justify-between p-10 text-white">
        <Logo light />
        <div>
          <h1 className="text-4xl font-semibold leading-tight">
            Luxury mobility,
            <br />
            <span className="text-gradient">enterprise ready.</span>
          </h1>
          <p className="mt-4 max-w-md text-slate-300">
            Sign in to manage bookings, fleet, contracts, and analytics across DriveLux.
          </p>
        </div>
        <p className="text-sm text-slate-400">Demo accounts available on the login screen.</p>
      </div>
      <div className="flex flex-col">
        <div className="flex items-center justify-between p-4 lg:justify-end">
          <div className="lg:hidden">
            <Logo />
          </div>
          <ThemeToggle />
        </div>
        <div className="flex flex-1 items-center justify-center px-4 pb-10">
          <div className="w-full max-w-md">
            <Outlet />
            <p className="mt-8 text-center text-sm text-muted-foreground">
              <Link to="/" className="text-accent hover:underline">
                ← Back to website
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
