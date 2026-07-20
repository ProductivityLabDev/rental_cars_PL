import { Link, NavLink, Navigate, Outlet, useNavigate } from "react-router-dom";
import { Menu, LogOut, Bell } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logout } from "@/store/authSlice";
import type { UserRole } from "@/types";
import { cn } from "@/lib/utils";
import { ROLE_HOME } from "@/lib/roles";

export type NavItem = { to: string; label: string; end?: boolean };

export function PortalLayout({
  title,
  nav,
  basePath,
}: {
  title: string;
  nav: NavItem[];
  basePath: string;
}) {
  const user = useAppSelector((s) => s.auth.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  if (!user) return <Navigate to="/auth/login" replace />;

  const NavList = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="space-y-1 p-3">
      {nav.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.end}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              "block rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
              isActive && "bg-accent/10 text-accent",
            )
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="flex min-h-screen">
        <aside className="hidden w-64 shrink-0 border-r bg-card lg:flex lg:flex-col">
          <div className="border-b p-4">
            <Logo />
            <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">{title}</p>
          </div>
          <div className="flex-1 overflow-y-auto">
            <NavList />
          </div>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-40 flex h-16 items-center justify-between gap-3 border-b bg-background/80 px-4 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <Sheet open={open} onOpenChange={setOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-xl lg:hidden" aria-label="Open menu">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72 p-0">
                  <div className="border-b p-4">
                    <Logo />
                  </div>
                  <NavList onNavigate={() => setOpen(false)} />
                </SheetContent>
              </Sheet>
              <Link to={basePath} className="font-semibold lg:hidden">
                {title}
              </Link>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" size="icon" className="rounded-xl" aria-label="Notifications">
                <Link to={`${basePath}/notifications`}>
                  <Bell className="h-4 w-4" />
                </Link>
              </Button>
              <ThemeToggle />
              <div className="hidden items-center gap-2 sm:flex">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback>{user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="text-sm leading-tight">
                  <p className="font-medium">{user.name}</p>
                  <p className="text-xs text-muted-foreground capitalize">{user.role.replaceAll("_", " ")}</p>
                </div>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="rounded-xl"
                aria-label="Log out"
                onClick={() => {
                  dispatch(logout());
                  navigate("/auth/login");
                }}
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

export function ProtectedRoute({
  roles,
  children,
}: {
  roles: UserRole[];
  children?: ReactNode;
}) {
  const user = useAppSelector((s) => s.auth.user);
  if (!user) return <Navigate to="/auth/login" replace />;
  if (!roles.includes(user.role)) {
    return <Navigate to={ROLE_HOME[user.role]} replace />;
  }
  return children ? <>{children}</> : <Outlet />;
}
