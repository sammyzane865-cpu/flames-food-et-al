export default function Loading() {
  return (
    <div className="grid min-h-[70svh] place-items-center">
      <div className="flex flex-col items-center gap-4">
        <span className="relative grid size-14 place-items-center">
          <span className="size-8 animate-pulse rounded-full surface-ember" />
        </span>
        <p className="text-sm tracking-[0.2em] text-muted-foreground uppercase">
          Plating up…
        </p>
      </div>
    </div>
  );
}
