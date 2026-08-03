"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Soup } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { bulkSizes, bulkStews, type BulkSize } from "@/lib/bulk-stews";
import { bulkStewLink } from "@/lib/whatsapp";
import { formatNaira } from "@/lib/utils";

/**
 * Seventeen stews across four sizes is 68 prices — too dense for a table on a
 * phone. Pick a size and the list shows one price per stew instead.
 */
export function BulkStews() {
  const [size, setSize] = React.useState<BulkSize>("2");

  return (
    <div>
      <div
        role="radiogroup"
        aria-label="Container size"
        className="mx-auto flex w-fit rounded-full bg-muted p-1"
      >
        {bulkSizes.map((option) => (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={size === option.value}
            onClick={() => setSize(option.value)}
            className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 sm:px-6 ${
              size === option.value ? "text-white" : "text-muted-foreground hover:text-ink"
            }`}
          >
            {size === option.value ? (
              <motion.span
                layoutId="bulk-size"
                className="absolute inset-0 rounded-full surface-ember"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            ) : null}
            <span className="relative">
              {option.value}
              <span className="ml-1 hidden sm:inline">litres</span>
              <span className="ml-0.5 sm:hidden">L</span>
            </span>
          </button>
        ))}
      </div>

      <ul className="mt-8 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-white">
        {bulkStews.map((stew) => {
          const price = stew.prices[size];
          return (
            <li
              key={stew.id}
              className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-brand-soft/40 sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="hidden size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand sm:grid">
                  <Soup className="size-[1.05rem]" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium">{stew.name}</p>
                  <p className="text-xs text-muted-foreground sm:hidden">
                    {size} litres
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                <span className="font-display text-base tabular-nums sm:text-lg">
                  {formatNaira(price)}
                </span>
                <a
                  href={bulkStewLink(stew.name, size, price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Order ${size} litres of ${stew.name} on WhatsApp`}
                  className="grid size-9 place-items-center rounded-full bg-success text-white transition-transform active:scale-95 hover:brightness-110"
                >
                  <WhatsAppIcon className="size-4" />
                </a>
              </div>
            </li>
          );
        })}
      </ul>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        Prices are per container. Tap the WhatsApp button beside any stew to
        confirm availability and arrange delivery.
      </p>
    </div>
  );
}
