"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { cateringQuoteLink } from "@/lib/whatsapp";

interface QuoteFormValues {
  name: string;
  service: string;
  eventDate: string;
  guests: string;
  location: string;
  details: string;
}

const services = [
  "Outdoor Catering",
  "Corporate Catering",
  "Social Catering",
  "Lunch Packs",
  "Bulk Soup Orders",
  "Event Catering",
  "Grills",
];

export function CateringForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    defaultValues: {
      name: "",
      service: services[0],
      eventDate: "",
      guests: "",
      location: "",
      details: "",
    },
  });

  const onSubmit = (values: QuoteFormValues) => {
    window.open(cateringQuoteLink(values), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[2rem] border border-border bg-white p-7 shadow-soft sm:p-10"
    >
      <h3 className="font-display text-3xl">Request a catering quote</h3>
      <p className="mt-2 text-muted-foreground">
        Fill this in and we'll open WhatsApp with your details ready to send. We reply
        with a costed proposal, usually the same day.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="q-service">What do you need?</Label>
          <select
            id="q-service"
            {...register("service")}
            className="h-12 w-full rounded-xl border border-input bg-white px-4 text-base transition-colors focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-brand/15 focus-visible:outline-none"
          >
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="q-name">Your name</Label>
          <Input
            id="q-name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            placeholder="Enter your full name"
            {...register("name", { required: "Please tell us your name" })}
          />
          {errors.name ? (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="q-date">Event date</Label>
          <Input id="q-date" type="date" {...register("eventDate")} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="q-guests">Estimated guests</Label>
          <Input
            id="q-guests"
            inputMode="numeric"
            placeholder="Number of guests"
            {...register("guests")}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="q-location">Location</Label>
          <Input
            id="q-location"
            placeholder="Enter the event location"
            {...register("location")}
          />
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="q-details">Tell us more (optional)</Label>
          <Textarea
            id="q-details"
            placeholder="Tell us more about your event"
            {...register("details")}
          />
        </div>
      </div>

      <Button type="submit" size="lg" variant="success" className="mt-8 w-full">
        <WhatsAppIcon className="size-5" />
        Send on WhatsApp
      </Button>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        Nothing is stored on this website — your request opens directly in WhatsApp.
      </p>
    </form>
  );
}
