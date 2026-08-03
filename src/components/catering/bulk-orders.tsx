"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Soup } from "lucide-react";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import {
  bulkGroups,
  bulkSizes,
  type BulkGroupId,
  type BulkSize,
} from "@/lib/bulk-orders";
import { bulkStewLink } from "@/lib/whatsapp";
import { formatNaira } from "@/lib/utils";

/**
 * Forty items across four sizes is 160 prices — far too dense for a table on a
 * phone. Pick a range and a size, and the list shows one price per item.
 */
export function BulkOrders() {
  const [group, setGroup] = React.useState<BulkGroupId>("soups");
  const [size, setSize] = React.useState<BulkSize>("2");

  const active = bulkGroups.find((entry) => entry.id === group) ?? bulkGroups[0];

  return (
    <div>
      <div className="flex flex-col items-center gap-3">
        <div
          role="radiogroup"
          aria-label="Range"
          className="flex w-full max-w-sm rounded-full border border-border bg-white p-1"
        >
          {bulkGroups.map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="radio"
              aria-checked={group === entry.id}
              onClick={() => setGroup(entry.id)}
              className={`relative flex-1 rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                group === entry.id ? "text-ink" : "text-muted-foreground hover:text-ink"
              }`}
            >
              {group === entry.id ? (
                <motion.span
                  layoutId="bulk-group"
                  className="absolute inset-0 rounded-full bg-brand-soft"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="relative">
                {entry.label}
                <span className="ml-1.5 text-xs text-muted-foreground tabular-nums">
                  {entry.items.length}
                </span>
              </span>
            </button>
          ))}
        </div>

        <div
          role="radiogroup"
          aria-label="Container size"
          className="flex rounded-full bg-muted p-1"
        >
          {bulkSizes.map((option) => (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={size === option.value}
              onClick={() => setSize(option.value)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 sm:px-6 ${
                size === option.value
                  ? "text-white"
                  : "text-muted-foreground hover:text-ink"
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
      </div>

      <ul className="mt-8 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-white">
        {active.items.map((item, index) => {
          const price = item.prices[size];
          return (
            <motion.li
              key={`${group}-${item.id}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4, margin: "0px 0px -40px 0px" }}
              transition={{
                duration: 0.4,
                /* Rows land in quick succession rather than one long cascade. */
                delay: Math.min(index * 0.025, 0.2),
                ease: "easeOut",
              }}
              className="flex items-center justify-between gap-3 p-4 transition-colors hover:bg-brand-soft/40 sm:p-5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="hidden size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand sm:grid">
                  <Soup className="size-[1.05rem]" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-medium">{item.name}</p>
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
                  href={bulkStewLink(item.name, size, price)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Order ${size} litres of ${item.name} on WhatsApp`}
                  className="grid size-9 place-items-center rounded-full bg-success text-white transition-transform hover:brightness-110 active:scale-95"
                >
                  <WhatsAppIcon className="size-4" />
                </a>
              </div>
            </motion.li>
          );
        })}
      </ul>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        Prices are per container. Tap the WhatsApp button beside any item to
        confirm availability and arrange delivery.
      </p>
    </div>
  );
}
