import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-all duration-300 ease-out disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-[1.1em] [&_svg]:shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-[0.97] overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "surface-ember text-white shadow-[0_10px_30px_-10px_rgba(245,124,0,0.75)] hover:shadow-[0_18px_40px_-12px_rgba(245,124,0,0.85)]",
        ink: "bg-ink text-white hover:bg-ink-soft shadow-soft",
        outline:
          "border border-border bg-transparent text-foreground hover:border-brand hover:text-brand",
        outlineLight:
          "border border-white/35 bg-white/5 text-white backdrop-blur-md hover:bg-white/15 hover:border-white/60",
        ghost: "bg-transparent hover:bg-muted text-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-border",
        success:
          "bg-success text-white hover:brightness-110 shadow-[0_10px_30px_-12px_rgba(46,125,50,0.7)]",
        link: "bg-transparent text-brand underline-offset-4 hover:underline rounded-none",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        default: "h-11 px-6 text-[0.95rem]",
        lg: "h-14 px-8 text-base",
        icon: "size-11",
        iconSm: "size-9",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
