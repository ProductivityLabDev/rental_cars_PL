import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { PortalPage } from "@/components/shared/PortalPage";
import { EmptyState } from "@/components/shared/EmptyState";
import { VehicleCard } from "@/components/fleet/VehicleCard";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { clearWishlist } from "@/store/wishlistSlice";
import { vehicles } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { PublicLayout } from "@/layouts/PublicLayout";

export default function Page() {
  const dispatch = useAppDispatch();
  const ids = useAppSelector((s) => s.wishlist.ids);
  const saved = vehicles.filter((v) => ids.includes(v.id));

  return (
    <PortalPage
      title="Wishlist"
      description="Your saved favourite vehicles."
      actions={
        saved.length > 0 ? (
          <Button
            type="button"
            variant="outline"
            className="rounded-xl"
            onClick={() => dispatch(clearWishlist())}
          >
            Clear all
          </Button>
        ) : undefined
      }
    >
      {saved.length === 0 ? (
        <EmptyState
          title="No favourites yet"
          description="Tap the heart on any vehicle to save it here."
          actionLabel="Browse fleet"
          actionTo="/fleet"
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {saved.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      )}
    </PortalPage>
  );
}

/** Public wishlist page (works without login — uses localStorage). */
export function PublicWishlistPage() {
  const dispatch = useAppDispatch();
  const ids = useAppSelector((s) => s.wishlist.ids);
  const saved = vehicles.filter((v) => ids.includes(v.id));

  return (
    <PublicLayout>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-1 flex items-center gap-2 text-sm font-medium text-accent">
              <Heart className="h-4 w-4 fill-current" /> Favourites
            </p>
            <h1 className="text-3xl font-semibold tracking-tight">Wishlist</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {saved.length} saved vehicle{saved.length === 1 ? "" : "s"}
            </p>
          </div>
          <div className="flex gap-2">
            {saved.length > 0 && (
              <Button
                type="button"
                variant="outline"
                className="rounded-xl"
                onClick={() => dispatch(clearWishlist())}
              >
                Clear all
              </Button>
            )}
            <Button asChild className="rounded-xl bg-accent hover:bg-accent/90">
              <Link to="/fleet">Browse fleet</Link>
            </Button>
          </div>
        </div>
        {saved.length === 0 ? (
          <EmptyState
            title="No favourites yet"
            description="Tap the heart on any vehicle card to save it here."
            actionLabel="Explore fleet"
            actionTo="/fleet"
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        )}
      </div>
    </PublicLayout>
  );
}
