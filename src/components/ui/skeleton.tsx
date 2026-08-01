import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "animate-shimmer rounded-xl bg-gradient-to-r from-muted via-border to-muted",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
