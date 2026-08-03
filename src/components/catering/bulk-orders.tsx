"use client";

import * as React from "react";
import { bulkGroups, bulkSizes, type BulkGroupId } from "@/lib/bulk-orders";
import { bulkStewLink } from "@/lib/whatsapp";

/**
 * All four sizes visible at once, the way the client's own price list presents
 * them — so people can compare without tapping. Each price is the order link
 * for that size, which removes the need for a size selector entirely.
 */
export function BulkOrders() {
  const [group, setGroup] = React.useState<BulkGroupId>("soups");
  const active = bulkGroups.find((entry) => entry.id === group) ?? bulkGroups[0];

  return (
    <div>
      <div
        role="radiogroup"
        aria-label="Range"
        className="mx-auto flex w-full max-w-sm rounded-full border border-border bg-white p-1"
      >
        {bulkGroups.map((entry) => (
          <button
            key={entry.id}
            type="button"
            role="radio"
            aria-checked={group === entry.id}
            onClick={() => setGroup(entry.id)}
            className={`flex-1 rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200 ${
              group === entry.id
                ? "bg-brand-soft text-ink"
                : "text-muted-foreground hover:text-ink"
            }`}
          >
            {entry.label}
            <span className="ml-1.5 text-xs text-muted-foreground tabular-nums">
              {entry.items.length}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border bg-muted/60">
              <th
                scope="col"
                className="px-3 py-3 text-[0.7rem] font-semibold tracking-wider text-muted-foreground uppercase sm:px-5 sm:text-xs"
              >
                {group === "soups" ? "Soup" : "Stew"}
              </th>
              {bulkSizes.map((size) => (
                <th
                  key={size.value}
                  scope="col"
                  className="px-1 py-3 text-center text-[0.7rem] font-semibold tracking-wider text-muted-foreground uppercase sm:px-3 sm:text-xs"
                >
                  {size.value}L
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {active.items.map((item) => (
              <tr
                key={`${group}-${item.id}`}
                className="border-b border-border transition-colors last:border-b-0 hover:bg-brand-soft/40"
              >
                <th
                  scope="row"
                  className="px-3 py-2.5 text-left text-[0.8rem] font-medium sm:px-5 sm:py-3 sm:text-base"
                >
                  {item.name}
                </th>
                {bulkSizes.map((size) => (
                  <td key={size.value} className="px-1 py-2.5 sm:px-3 sm:py-3">
                    <a
                      href={bulkStewLink(
                        item.name,
                        size.value,
                        item.prices[size.value],
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Order ${size.value} litres of ${item.name} for ₦${item.prices[size.value].toLocaleString("en-NG")} on WhatsApp`}
                      className="block rounded-lg py-1 text-center text-[0.72rem] tabular-nums transition-colors hover:bg-brand hover:text-white sm:text-sm"
                    >
                      {item.prices[size.value].toLocaleString("en-NG")}
                    </a>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        Prices in naira, per container. Tap any price to order that size on
        WhatsApp.
      </p>
    </div>
  );
}
