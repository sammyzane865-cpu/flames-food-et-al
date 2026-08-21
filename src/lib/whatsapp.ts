import { site } from "@/lib/site";
import { formatNaira } from "@/lib/utils";
import type { CartLine } from "@/lib/cart-types";

const BASE = `https://wa.me/${site.phone.whatsapp}`;

/** Build a wa.me deep link with a pre-filled, URL-encoded message. */
export function waLink(message: string): string {
  return `${BASE}?text=${encodeURIComponent(message)}`;
}

/** Generic "Order Now" tap — no cart yet. */
export const orderNowLink = waLink(
  `Hello ${site.name}, I'd like to place an order. Please share what's available today.`,
);

/** Enquiry about a single dish, straight from a menu card. */
export function dishEnquiryLink(name: string, price: number): string {
  return waLink(
    `Hello ${site.name}, I'd like to order ${name} (${formatNaira(price)}). Is it available?`,
  );
}

export interface CheckoutDetails {
  customerName?: string;
  phoneNumber?: string;
  deliveryAddress?: string;
  note?: string;
}

/**
 * The full order message. Mirrors the format agreed with the client:
 * greeting, itemised list, total, then the customer's details.
 */
export function buildOrderMessage(
  lines: CartLine[],
  total: number,
  details: CheckoutDetails = {},
  packs = 0,
): string {
  const items = lines
    .map(
      (line) =>
        `• ${line.name} ×${line.quantity} — ${formatNaira(line.price * line.quantity)}`,
    )
    .join("\n");

  return [
    `Hello ${site.name},`,
    `I'd like to place an order.`,
    ``,
    `Items:`,
    items,
    ...(packs > 0
      ? [
          `• ${site.packaging.label} ×${packs} — ${formatNaira(
            packs * site.packaging.price,
          )}`,
        ]
      : []),
    ``,
    `Total: ${formatNaira(total)}`,
    ``,
    `Customer Name: ${details.customerName?.trim() || ""}`,
    `Phone Number: ${details.phoneNumber?.trim() || ""}`,
    `Delivery Address: ${details.deliveryAddress?.trim() || ""}`,
    ...(details.note?.trim() ? ["", `Note: ${details.note.trim()}`] : []),
    ``,
    `Please prepare my order.`,
  ].join("\n");
}

export function orderLink(
  lines: CartLine[],
  total: number,
  details?: CheckoutDetails,
  packs = 0,
): string {
  return waLink(buildOrderMessage(lines, total, details, packs));
}

export interface CateringEnquiry {
  service?: string;
  name?: string;
  eventDate?: string;
  guests?: string;
  location?: string;
  details?: string;
}

/** Catering quote request — used by every "Request Catering Quote" CTA. */
export function cateringQuoteLink(enquiry: CateringEnquiry = {}): string {
  const message = [
    `Hello ${site.name},`,
    `I'd like to request a catering quote.`,
    ``,
    `Service: ${enquiry.service ?? ""}`,
    `Name: ${enquiry.name ?? ""}`,
    `Event date: ${enquiry.eventDate ?? ""}`,
    `Estimated guests: ${enquiry.guests ?? ""}`,
    `Location: ${enquiry.location ?? ""}`,
    ...(enquiry.details ? ["", `Details: ${enquiry.details}`] : []),
    ``,
    `Please send me a quote. Thank you.`,
  ].join("\n");
  return waLink(message);
}

/** Bulk stews are sold by the litre and quoted per order. */
export function bulkStewLink(name: string, litres: string, price: number): string {
  return waLink(
    [
      `Hello ${site.name},`,
      `I'd like to order bulk ${name}.`,
      ``,
      `Size: ${litres} litres`,
      `Price listed: ${formatNaira(price)}`,
      ``,
      `Delivery date: `,
      `Delivery address: `,
      ``,
      `Please confirm availability. Thank you.`,
    ].join("\n"),
  );
}

export interface ContactMessage {
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  message: string;
}

/** Contact form submits straight into WhatsApp — no backend required. */
export function contactLink(payload: ContactMessage): string {
  const message = [
    `Hello ${site.name},`,
    ``,
    `Name: ${payload.name}`,
    `Phone: ${payload.phone}`,
    ...(payload.email ? [`Email: ${payload.email}`] : []),
    ...(payload.subject ? [`Subject: ${payload.subject}`] : []),
    ``,
    payload.message,
  ].join("\n");
  return waLink(message);
}
