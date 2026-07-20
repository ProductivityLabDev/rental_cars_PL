import { Link, NavLink, Outlet } from "react-router-dom";
import { Menu, X, Search, Heart } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/shared/Logo";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { Button } from "@/components/ui/button";
import { useAppSelector } from "@/store/hooks";
import { ROLE_HOME } from "@/lib/roles";
import { cn } from "@/lib/utils";

const links = [
  { to: "/fleet", label: "Fleet" },
  { to: "/pricing", label: "Pricing" },
  { to: "/locations", label: "Locations" },
  { to: "/memberships", label: "Memberships" },
  { to: "/offers", label: "Offers" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export function PublicLayout({ children }: { children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const user = useAppSelector((s) => s.auth.user);
  const wishlistCount = useAppSelector((s) => s.wishlist.ids.length);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground",
                    isActive && "bg-muted text-foreground",
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="icon" className="relative rounded-xl">
              <Link to="/wishlist" aria-label="Favourites wishlist">
                <Heart className={cn("h-4 w-4", wishlistCount > 0 && "fill-red-500 text-red-500")} />
                {wishlistCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon" className="rounded-xl hidden sm:inline-flex">
              <Link to="/fleet" aria-label="Search vehicles">
                <Search className="h-4 w-4" />
              </Link>
            </Button>
            <ThemeToggle />
            {user ? (
              <Button asChild className="rounded-xl bg-accent hover:bg-accent/90 hidden sm:inline-flex">
                <Link to={ROLE_HOME[user.role]}>Dashboard</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" className="rounded-xl hidden sm:inline-flex">
                  <Link to="/auth/login">Sign in</Link>
                </Button>
                <Button asChild className="rounded-xl bg-accent hover:bg-accent/90">
                  <Link to="/booking">Book now</Link>
                </Button>
              </>
            )}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="rounded-xl lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        {open && (
          <div className="border-t px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted"
                  onClick={() => setOpen(false)}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/wishlist"
                className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                Favourites {wishlistCount > 0 ? `(${wishlistCount})` : ""}
              </Link>
              <Link
                to="/auth/login"
                className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-muted"
                onClick={() => setOpen(false)}
              >
                Sign in
              </Link>
            </div>
          </div>
        )}
      </header>
      <main>{children ?? <Outlet />}</main>
      <footer className="border-t bg-slate-950 text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
          <div className="md:col-span-1">
            <Logo light />
            <p className="mt-4 text-sm text-slate-400">
              Premium car rental for travelers, executives, and enterprise fleets.
            </p>
          </div>
          {[
            {
              title: "Explore",
              items: [
                ["Fleet", "/fleet"],
                ["Pricing", "/pricing"],
                ["Locations", "/locations"],
                ["Offers", "/offers"],
              ],
            },
            {
              title: "Company",
              items: [
                ["About", "/about"],
                ["Blog", "/blog"],
                ["Careers", "/about"],
                ["Contact", "/contact"],
              ],
            },
            {
              title: "Legal",
              items: [
                ["Privacy", "/privacy"],
                ["Terms", "/terms"],
                ["FAQ", "/faq"],
                ["Support", "/contact"],
              ],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold text-white">{col.title}</h4>
              <ul className="mt-4 space-y-2 text-sm">
                {col.items.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} DriveLux Mobility Inc. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
