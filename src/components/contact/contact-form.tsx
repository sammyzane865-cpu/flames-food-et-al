"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { WhatsAppIcon } from "@/components/shared/brand-icons";
import { contactLink, type ContactMessage } from "@/lib/whatsapp";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactMessage>({
    defaultValues: { name: "", phone: "", email: "", subject: "", message: "" },
  });

  const onSubmit = (values: ContactMessage) => {
    window.open(contactLink(values), "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[2rem] border border-border bg-white p-7 shadow-soft sm:p-10"
    >
      <h2 className="font-display text-3xl">Send us a message</h2>
      <p className="mt-2 text-muted-foreground">
        Questions, feedback, reservations or a quick order — this opens WhatsApp with
        your message ready to send.
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="c-name">Full name *</Label>
          <Input
            id="c-name"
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
          <Label htmlFor="c-phone">Phone number *</Label>
          <Input
            id="c-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            placeholder="Enter your phone number"
            {...register("phone", {
              required: "We need a number to reply to",
              minLength: { value: 7, message: "That number looks too short" },
            })}
          />
          {errors.phone ? (
            <p className="text-sm text-destructive">{errors.phone.message}</p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="c-email">Email (optional)</Label>
          <Input
            id="c-email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email address"
            {...register("email")}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="c-subject">Subject</Label>
          <Input
            id="c-subject"
            placeholder="Enter a subject"
            {...register("subject")}
          />
        </div>

        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="c-message">Message *</Label>
          <Textarea
            id="c-message"
            aria-invalid={Boolean(errors.message)}
            placeholder="Type your message here"
            className="min-h-32"
            {...register("message", { required: "Please write a short message" })}
          />
          {errors.message ? (
            <p className="text-sm text-destructive">{errors.message.message}</p>
          ) : null}
        </div>
      </div>

      <Button type="submit" size="lg" variant="success" className="mt-8 w-full">
        <WhatsAppIcon className="size-5" />
        Send via WhatsApp
      </Button>
    </form>
  );
}
