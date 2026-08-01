import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-brand-soft text-brand-strong",
        ink: "border-transparent bg-ink text-white",
        outline: "border-border text-muted-foreground",
        gold: "border-transparent bg-gold/25 text-[#8a6100]",
        glass: "border-white/25 bg-white/10 text-white backdrop-blur-md",
        success: "border-transparent bg-success/12 text-success",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

function Badge({
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
