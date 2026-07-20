import { Link } from "react-router-dom";
import { Heart, Star } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import type { Vehicle } from "@/types";
import { formatCurrency, cnStatus } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleCompare, toggleWishlist } from "@/store/wishlistSlice";
import { cn } from "@/lib/utils";

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const dispatch = useAppDispatch();
  const wishlist = useAppSelector((s) => s.wishlist.ids);
  const compare = useAppSelector((s) => s.wishlist.compareIds);
  const liked = wishlist.includes(vehicle.id);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition hover:shadow-premium"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={vehicle.images[0]}
          alt={vehicle.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <Badge className={cn("absolute left-3 top-3 capitalize", cnStatus(vehicle.availability))}>
          {vehicle.availability.replaceAll("_", " ")}
        </Badge>
        <button
          type="button"
          aria-label={liked ? "Remove from favourites" : "Add to favourites"}
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-slate-700 shadow transition hover:scale-105"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            dispatch(toggleWishlist(vehicle.id));
            toast.success(
              liked ? "Removed from favourites" : "Saved to favourites — open Wishlist",
              {
                onClick: () => {
                  window.location.assign("/wishlist");
                },
              },
            );
          }}
        >
          <Heart className={cn("h-4 w-4", liked && "fill-red-500 text-red-500")} />
        </button>
      </div>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">{vehicle.category}</p>
            <h3 className="font-semibold leading-snug">{vehicle.name}</h3>
          </div>
          <div className="flex items-center gap-1 text-sm">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {vehicle.rating}
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          {vehicle.specs.transmission} · {vehicle.specs.seats} seats · {vehicle.specs.fuelType}
        </p>
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-xl font-semibold">{formatCurrency(vehicle.pricePerDay)}</p>
            <p className="text-xs text-muted-foreground">per day</p>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-xl"
              onClick={() => dispatch(toggleCompare(vehicle.id))}
            >
              {compare.includes(vehicle.id) ? "Compared" : "Compare"}
            </Button>
            <Button asChild size="sm" className="rounded-xl bg-accent hover:bg-accent/90">
              <Link to={`/fleet/${vehicle.id}`}>Details</Link>
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
