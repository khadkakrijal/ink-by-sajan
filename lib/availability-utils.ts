export const STUDIO_TIMEZONE = "Australia/Darwin";

export function darwinDate(value: string | Date) {
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: STUDIO_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(value));

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function formatTime(value: string) {
  return new Intl.DateTimeFormat("en-AU", {
    timeZone: STUDIO_TIMEZONE,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(new Date(value));
}

export function formatAppointmentDate(value: string) {
  return new Intl.DateTimeFormat("en-AU", {
    timeZone: STUDIO_TIMEZONE,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function formatMonth(month: string) {
  return new Intl.DateTimeFormat("en-AU", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${month}-01T00:00:00Z`));
}

export function changeMonth(month: string, amount: number) {
  const [year, value] = month.split("-").map(Number);

  const date = new Date(Date.UTC(year, value - 1 + amount, 1));

  return date.toISOString().slice(0, 7);
}

export function getCalendarDays(month: string) {
  const [year, value] = month.split("-").map(Number);

  const firstDay = new Date(Date.UTC(year, value - 1, 1)).getUTCDay();

  const offset = (firstDay + 6) % 7;

  const totalDays = new Date(Date.UTC(year, value, 0)).getUTCDate();

  return {
    offset,
    days: Array.from(
      { length: totalDays },
      (_, index) => `${month}-${String(index + 1).padStart(2, "0")}`,
    ),
  };
}
