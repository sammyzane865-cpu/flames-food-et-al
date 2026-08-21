"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DishVisual } from "@/components/shared/dish-visual";
import { useCart } from "@/components/cart/cart-provider";
import type { MenuItem } from "@/lib/menu";
import { cn, formatNaira } from "@/lib/utils";

export function MenuCard({ item, index = 0 }: { item: MenuItem; index?: number }) {
  const { add, lines, setQuantity } = useCart();
  const [variant, setVariant] = React.useState(item.variants?.[0]?.label ?? null);
  const [expanded, setExpanded] = React.useState(false);

  /**
   * Long descriptions are clamped on phones so the two-up grid stays scannable,
   * with a tap to open them. Measuring the rendered height would be exact but
   * needs a layout pass; character count is close enough and avoids the flicker.
   */
  const isLong = item.description.length > 90;

  const price =
    item.variants?.find((option) => option.label === variant)?.price ?? item.price;

  /** Cart lines are keyed per size, so switching size is a different line. */
  const lineId = variant ? `${item.id}:${variant}` : item.id;
  const inCart = lines.find((line) => line.id === lineId)?.quantity ?? 0;

  const handleAdd = () =>
    add({
      id: lineId,
      name: variant ? `${item.name} (${variant})` : item.name,
      price,
      category: item.category,
      packed: item.packed,
    });

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white transition-all duration-200 hover:border-brand/40 hover:shadow-soft">
      <div className="relative overflow-hidden">
        <DishVisual
          name={item.name}
          seed={item.id}
          src={item.image}
          fit={item.fit}
          rounded="rounded-none"
          className="aspect-[4/3] w-full"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          priority={index < 3}
        />
        {item.tags?.length ? (
          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-2 sm:top-4 sm:left-4">
            {item.tags.slice(0, 1).map((tag) => (
              <Badge
                key={tag}
                variant="glass"
                className="px-2 py-0.5 text-[0.6rem] sm:px-3 sm:py-1 sm:text-xs"
              >
                {tag}
              </Badge>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-3.5 sm:p-6">
        <h3 className="font-display text-base leading-snug sm:text-xl sm:leading-tight">
          {item.name}
        </h3>
        <p
          className={cn(
            "mt-1.5 text-xs leading-relaxed text-muted-foreground sm:mt-2 sm:text-sm",
            isLong && !expanded && "line-clamp-2 sm:line-clamp-none",
          )}
        >
          {item.description}
        </p>
        {isLong ? (
          <button
            type="button"
            onClick={() => setExpanded((open) => !open)}
            aria-expanded={expanded}
            className="mt-1 w-fit text-[0.7rem] font-semibold text-brand transition-colors hover:text-brand-strong sm:hidden"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        ) : null}

        {item.variants ? (
          /* Full width, split evenly — the old fit-content pill overflowed the
             card in the two-up mobile grid and clipped the Large option. */
          <div
            className="mt-3 flex w-full rounded-full bg-muted p-1 sm:mt-4"
            role="radiogroup"
            aria-label={`${item.name} size`}
          >
            {item.variants.map((option) => (
              <button
                key={option.label}
                type="button"
                role="radio"
                aria-checked={variant === option.label}
                onClick={() => setVariant(option.label)}
                className={`flex-1 rounded-full px-2 py-1.5 text-xs font-medium transition-colors duration-200 sm:px-3 sm:text-sm ${
                  variant === option.label
                    ? "bg-white text-ink shadow-soft"
                    : "text-muted-foreground hover:text-ink"
                }`}
              >
                <span className="block leading-tight">{option.label}</span>
                <span
                  className={`block text-[0.65rem] leading-tight tabular-nums sm:text-xs ${
                    variant === option.label
                      ? "text-muted-foreground"
                      : "text-muted-foreground/70"
                  }`}
                >
                  {formatNaira(option.price)}
                </span>
              </button>
            ))}
          </div>
        ) : null}

        <div className="mt-auto pt-3.5 sm:pt-5">
          <p className="font-display text-lg leading-none tabular-nums sm:text-2xl">
            {formatNaira(price)}
            {item.unit ? (
              <span className="ml-1 block font-sans text-[0.65rem] font-normal text-muted-foreground sm:ml-1.5 sm:inline sm:text-xs">
                {item.unit}
              </span>
            ) : null}
          </p>

          {/* One control: adds the dish, then becomes its quantity stepper. */}
          <div className="mt-3 sm:mt-4">
            <AnimatePresence mode="wait" initial={false}>
              {inCart === 0 ? (
                <motion.div
                  key="add"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Button onClick={handleAdd} size="sm" className="w-full sm:h-11">
                    <Plus className="size-4" />
                    Add to Cart
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="stepper"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="flex h-9 items-center justify-between rounded-full surface-ember px-1 text-white sm:h-11"
                >
                  <button
                    type="button"
                    onClick={() => setQuantity(lineId, inCart - 1)}
                    aria-label={`Remove one ${item.name}`}
                    className="grid size-7 place-items-center rounded-full transition-colors hover:bg-white/20 sm:size-9"
                  >
                    <Minus className="size-3.5 sm:size-4" />
                  </button>
                  <span
                    aria-live="polite"
                    className="text-sm font-semibold tabular-nums sm:text-base"
                  >
                    {inCart} in order
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(lineId, inCart + 1)}
                    aria-label={`Add another ${item.name}`}
                    className="grid size-7 place-items-center rounded-full transition-colors hover:bg-white/20 sm:size-9"
                  >
                    <Plus className="size-3.5 sm:size-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </article>
  );
}

export function MenuEmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="col-span-full flex flex-col items-center py-20 text-center">
      <div className="grid size-16 place-items-center rounded-full bg-brand-soft text-brand">
        <ShoppingBag className="size-7" />
      </div>
      <p className="mt-5 font-display text-2xl">Nothing matches that search</p>
      <p className="mt-2 max-w-sm text-muted-foreground">
        Try a different dish name, or clear the filters to see the whole menu.
      </p>
      <Button variant="outline" className="mt-6" onClick={onReset}>
        Clear filters
      </Button>
    </div>
  );
}
