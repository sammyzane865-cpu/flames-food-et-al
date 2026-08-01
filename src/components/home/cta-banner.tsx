import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { site } from "@/lib/site";
import { orderNowLink } from "@/lib/whatsapp";

export function CtaBanner() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-page">
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] surface-ember px-7 py-16 text-center noise sm:px-12 lg:rounded-[2.5rem] lg:py-24">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -left-16 size-80 rounded-full bg-white/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -bottom-24 size-80 rounded-full bg-ink/20 blur-3xl"
          />

          <p className="relative text-[0.7rem] font-semibold tracking-[0.32em] text-white/80 uppercase">
            Hungry yet?
          </p>
          <h2 className="relative mx-auto mt-5 max-w-2xl text-4xl leading-[1.06] font-medium text-white sm:text-5xl lg:text-6xl">
            Your order is one message away
          </h2>
          <p className="relative mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
            Build your order here, or just message us on WhatsApp and we'll take it from
            there. No apps, no accounts.
          </p>

          <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" variant="ink" className="w-full sm:w-auto">
              <a href={orderNowLink} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-5" />
                Order on WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outlineLight"
              className="w-full border-white/50 sm:w-auto"
            >
              <Link href="/menu">
                View Menu
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          </div>

          <a
            href={`tel:${site.phone.tel}`}
            className="relative mt-8 inline-flex items-center gap-2 text-sm font-medium text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            <Phone className="size-4" />
            Or call {site.phone.display}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
