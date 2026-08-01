"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { MenuCard, MenuEmptyState } from "@/components/menu/menu-card";
import { categories, menu, type CategoryId } from "@/lib/menu";
import { site } from "@/lib/site";
import { Truck } from "lucide-react";

type Filter = CategoryId | "all";

export function MenuBrowser() {
  const [filter, setFilter] = React.useState<Filter>("all");
  const [query, setQuery] = React.useState("");

  /** Deep links like /menu#drinks select the category. */
  React.useEffect(() => {
    const hash = window.location.hash.replace("#", "") as CategoryId;
    if (hash && categories.some((category) => category.id === hash)) {
      setFilter(hash);
    }
  }, []);

  const normalised = query.trim().toLowerCase();

  const visible = React.useMemo(
    () =>
      menu.filter((item) => {
        const matchesCategory = filter === "all" || item.category === filter;
        const matchesQuery =
          !normalised ||
          item.name.toLowerCase().includes(normalised) ||
          item.description.toLowerCase().includes(normalised);
        return matchesCategory && matchesQuery;
      }),
    [filter, normalised],
  );

  /** Everything matching the search, before the category filter is applied —
      so the chip counts tell you where your results actually are. */
  const matchingQuery = React.useMemo(
    () =>
      menu.filter(
        (item) =>
          !normalised ||
          item.name.toLowerCase().includes(normalised) ||
          item.description.toLowerCase().includes(normalised),
      ),
    [normalised],
  );

  const countIn = (id: Filter) =>
    id === "all"
      ? matchingQuery.length
      : matchingQuery.filter((item) => item.category === id).length;

  const searching = normalised.length > 0;
  const activeCategory = categories.find((category) => category.id === filter);

  const reset = () => {
    setFilter("all");
    setQuery("");
  };

  return (
    <div>
      {/* Category filter + search */}
      <div className="border-b border-border pb-5">
        <div className="mx-auto max-w-xl">
          {/* The icons are positioned against this wrapper only — keeping the
              result count outside it stops them being dragged off-centre. */}
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search the menu…"
              aria-label="Search the menu"
              /* The browser adds its own clear button to search inputs, which
                 would sit alongside ours. Hidden so there is only one. */
              className="h-12 w-full rounded-full border border-border bg-white pr-11 pl-11 text-sm transition-colors focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-brand/15 focus-visible:outline-none [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            ) : null}
          </div>

          {searching ? (
            <p
              aria-live="polite"
              className="mt-3 text-center text-sm text-muted-foreground"
            >
              {matchingQuery.length === 0
                ? "No dishes match that search"
                : `${matchingQuery.length} ${matchingQuery.length === 1 ? "dish" : "dishes"} match “${query.trim()}”`}
            </p>
          ) : null}
        </div>

        <div
          role="tablist"
          aria-label="Menu categories"
          className="no-scrollbar mt-5 -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:justify-center lg:overflow-visible"
        >
          <FilterChip
            active={filter === "all"}
            onClick={() => setFilter("all")}
            label="All"
            count={countIn("all")}
          />
          {categories.map((category) => (
            <FilterChip
              key={category.id}
              active={filter === category.id}
              onClick={() => setFilter(category.id)}
              label={category.name}
              count={countIn(category.id)}
            />
          ))}
        </div>
      </div>

      <div
        className={`mt-6 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-sm text-muted-foreground ${
          searching ? "hidden" : "flex"
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <Truck className="size-4 text-brand" aria-hidden />
          {site.delivery.areas}
        </span>
        <span aria-hidden className="hidden sm:inline">
          ·
        </span>
        <span>{site.delivery.minimum}</span>
        <span aria-hidden className="hidden sm:inline">
          ·
        </span>
        <span>{site.delivery.note}</span>
      </div>

      {activeCategory && !searching ? (
        <motion.p
          key={activeCategory.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-10 max-w-xl font-display text-xl text-muted-foreground italic"
        >
          {activeCategory.blurb}
        </motion.p>
      ) : null}

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
        {visible.length === 0 ? (
          <MenuEmptyState onReset={reset} />
        ) : (
          <AnimatePresence mode="popLayout">
            {visible.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: 0.5,
                  delay: Math.min((index % 3) * 0.07, 0.14),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <MenuCard item={item} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-300 ${
        active ? "text-white" : "text-muted-foreground hover:text-ink"
      }`}
    >
      {active ? (
        <motion.span
          layoutId="menu-filter-pill"
          className="absolute inset-0 rounded-full surface-ember shadow-[0_8px_22px_-10px_rgba(245,124,0,0.9)]"
          transition={{ type: "spring", stiffness: 380, damping: 32 }}
        />
      ) : (
        <span className="absolute inset-0 rounded-full border border-border bg-white" />
      )}
      <span className="relative">
        {label}
        <span
          className={`ml-2 text-xs tabular-nums ${active ? "text-white/70" : "text-muted-foreground/70"}`}
        >
          {count}
        </span>
      </span>
    </button>
  );
}
