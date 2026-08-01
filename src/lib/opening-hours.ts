import { site, type ScheduleEntry } from "@/lib/site";

export interface OpenState {
  isOpen: boolean;
  /** e.g. "Open now" / "Closed" */
  label: string;
  /** e.g. "until 9:00 PM" / "opens Monday 8:00 AM" */
  detail: string;
}

/** "21:00" -> "9:00 PM" */
export function formatTime(time: string): string {
  const [hourText, minute] = time.split(":");
  const hour = Number(hourText);
  const suffix = hour >= 12 ? "PM" : "AM";
  const display = hour % 12 === 0 ? 12 : hour % 12;
  return `${display}:${minute} ${suffix}`;
}

export interface OpeningRow {
  day: string;
  /** Pre-formatted, e.g. "9:00 AM – 9:00 PM" or "Closed". */
  hours: string;
  closed: boolean;
}

/** Display rows for the footer and contact page. */
export const openingRows: OpeningRow[] = site.schedule.map((entry) =>
  entry.closed || !entry.open || !entry.close
    ? { day: entry.label, hours: "Closed", closed: true }
    : {
        day: entry.label,
        hours: `${formatTime(entry.open)} – ${formatTime(entry.close)}`,
        closed: false,
      },
);

const DAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

/** Current weekday + minutes-since-midnight, in the restaurant's own timezone. */
function nowInLagos(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: site.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const weekdayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
    get("weekday"),
  );
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));

  return { day: weekdayIndex, minutes };
}

function toMinutes(time: string): number {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
}

/** The trading shift for a weekday, or undefined if they're shut that day. */
function shiftForDay(day: number): ScheduleEntry | undefined {
  const entry = site.schedule.find((item) => item.days.includes(day));
  if (!entry || entry.closed || !entry.open || !entry.close) return undefined;
  return entry;
}

/**
 * Whether the kitchen is open right now, and the most useful thing to say
 * about it. Always computed against Lagos time, whatever the visitor's clock.
 */
export function getOpenState(date: Date = new Date()): OpenState {
  const { day, minutes } = nowInLagos(date);
  const today = shiftForDay(day);

  if (today?.open && today?.close) {
    const opens = toMinutes(today.open);
    const closes = toMinutes(today.close);

    if (minutes >= opens && minutes < closes) {
      return {
        isOpen: true,
        label: "Open now",
        detail: `until ${formatTime(today.close)}`,
      };
    }

    if (minutes < opens) {
      return {
        isOpen: false,
        label: "Closed",
        detail: `opens ${formatTime(today.open)}`,
      };
    }
  }

  /** Closed for the day — find the next day that has a shift. */
  for (let step = 1; step <= 7; step += 1) {
    const nextDay = (day + step) % 7;
    const shift = shiftForDay(nextDay);
    if (shift?.open) {
      const when = step === 1 ? "tomorrow" : DAY_NAMES[nextDay];
      return {
        isOpen: false,
        label: "Closed",
        detail: `opens ${when} ${formatTime(shift.open)}`,
      };
    }
  }

  return { isOpen: false, label: "Closed", detail: "" };
}
