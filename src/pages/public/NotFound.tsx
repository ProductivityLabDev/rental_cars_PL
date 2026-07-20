import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, Car, ArrowLeft } from "lucide-react";
import { PublicLayout } from "@/layouts/PublicLayout";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PublicLayout>
      <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-8xl font-bold text-accent">404</p>
          <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
          <p className="mt-2 text-muted-foreground">
            The page you are looking for does not exist or has been moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild className="rounded-xl bg-accent hover:bg-accent/90 gap-2">
              <Link to="/">
                <Home className="h-4 w-4" /> Back to home
              </Link>
            </Button>
            <Button asChild variant="outline" className="rounded-xl gap-2">
              <Link to="/fleet">
                <Car className="h-4 w-4" /> Browse fleet
              </Link>
            </Button>
          </div>
          <Button asChild variant="ghost" className="mt-4 gap-2 text-muted-foreground">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" /> Go back
            </Link>
          </Button>
        </motion.div>
      </div>
    </PublicLayout>
  );
}
