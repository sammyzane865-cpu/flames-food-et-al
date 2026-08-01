"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartButton } from "@/components/cart/cart-button";
import { Logo } from "@/components/shared/logo";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { navLinks, site } from "@/lib/site";
import { OpenStatus } from "@/components/shared/open-status";
import { orderNowLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();

  /**
   * Three states, driven by the dark banner (#site-hero) on each page:
   *
   *   "over"   — resting at the top of the banner. No surface at all.
   *   "hidden" — scrolling through the banner. The bar lifts out of view.
   *   "pill"   — the banner is behind you and white content has arrived,
   *              so the bar drops back in as a solid pill.
   */
  const [state, setState] = React.useState<"over" | "hidden" | "pill">("over");
  const solid = state === "pill";

  React.useEffect(() => {
    const hero = document.getElementById("site-hero");

    /** No dark banner on this page — the pill is simply always there. */
    if (!hero) {
      setState("pill");
      return;
    }

    const onScroll = () => {
      const y = window.scrollY;
      const heroBottom = hero.offsetTop + hero.offsetHeight;
      /** Swap a little before the true edge so the pill meets the white. */
      const revealAt = Math.max(heroBottom - 140, 120);

      if (y >= revealAt) setState("pill");
      else if (y > 24) setState("hidden");
      else setState("over");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const tone = solid ? "light" : "dark";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {/* Fixed shell — holds the inset so the pill never touches the edges */}
      <header
        className={cn(
          "fixed inset-x-0 z-50 transition-all duration-300 ease-out",
          solid ? "top-2 sm:top-3" : "top-4 sm:top-6",
          state === "hidden"
            ? "pointer-events-none -translate-y-[140%] opacity-0"
            : "translate-y-0 opacity-100",
        )}
      >
        <div className="mx-auto w-full max-w-6xl px-3 sm:px-5 lg:px-6">
          <nav
            aria-label="Primary"
            className={cn(
              "flex items-center justify-between gap-4 rounded-full border transition-all duration-300 ease-out",
              "h-16 pr-2 pl-4 sm:pr-2.5 sm:pl-6 lg:h-[4.5rem]",
              solid
                ? "border-border/70 glass shadow-[0_10px_34px_-14px_rgba(17,17,17,0.28)]"
                : "border-transparent bg-transparent shadow-none backdrop-blur-none",
            )}
          >
            <Logo tone={tone} priority />

            <ul className="hidden items-center gap-1 lg:flex">
              {navLinks.map((link) => {
                const active =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative px-3.5 py-2 text-[0.95rem] font-medium transition-colors duration-200",
                        solid
                          ? active
                            ? "text-brand"
                            : "text-ink/75 hover:text-ink"
                          : active
                            ? "text-gold"
                            : "text-white/80 hover:text-white",
                      )}
                    >
                      {link.label}
                      {active ? (
                        <motion.span
                          layoutId="nav-active"
                          className={cn(
                            "absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full",
                            solid ? "bg-brand" : "bg-gold",
                          )}
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <OpenStatus
                showDetail={false}
                tone={solid ? "light" : "dark"}
                className="hidden xl:inline-flex"
              />

              <a
                href={`tel:${site.phone.tel}`}
                aria-label={`Call ${site.name} on ${site.phone.display}`}
                className={cn(
                  "hidden size-11 place-items-center rounded-full border transition-colors duration-200 xl:grid",
                  solid
                    ? "border-border bg-white text-ink hover:border-brand hover:text-brand"
                    : "border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
                )}
              >
                <Phone className="size-[1.05rem]" />
              </a>

              <CartButton tone={tone} className="hidden lg:grid" />

              <Button asChild size="sm" className="sm:h-11 sm:px-6 sm:text-[0.95rem]">
                <a href={orderNowLink} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-[1.05rem]" />
                  Order Now
                </a>
              </Button>

            </div>
          </nav>
        </div>
      </header>

    </>
  );
}
