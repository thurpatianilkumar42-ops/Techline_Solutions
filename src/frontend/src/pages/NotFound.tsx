import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Home } from "lucide-react";
import { motion } from "motion/react";

export function NotFoundPage() {
  return (
    <div
      className="min-h-[80vh] flex items-center justify-center px-4"
      data-ocid="notfound.page"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <div
          className="font-display font-bold text-[120px] leading-none mb-4 select-none"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.18 200), oklch(0.55 0.22 240))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            opacity: 0.6,
          }}
        >
          404
        </div>
        <h1 className="font-display font-bold text-2xl text-foreground mb-3">
          Page Not Found
        </h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          The page you're looking for doesn't exist or has been moved. Let's get
          you back on track.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/" data-ocid="notfound.home_button">
            <Button className="btn-gradient animate-click h-11 px-6 font-semibold font-display gap-2">
              <Home className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
          <Button
            variant="outline"
            className="animate-click h-11 px-6 font-semibold font-display gap-2 border-border hover:border-primary/50 hover:bg-primary/5"
            onClick={() => history.back()}
            data-ocid="notfound.back_button"
          >
            <ArrowLeft className="w-4 h-4" />
            Go Back
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
