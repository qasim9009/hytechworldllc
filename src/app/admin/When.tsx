"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};

/** When something came in, the way a mail app says it: a time today, then a day, then a date. */
function say(at: string, timeZone: string | undefined, full: boolean) {
  const moment = new Date(at);
  const as = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-US", { timeZone, ...options }).format(moment);
  const time = as({ hour: "numeric", minute: "2-digit" });
  const date = as({ month: "short", day: "numeric" });

  const day = new Intl.DateTimeFormat("en-CA", { timeZone });
  const daysAgo = Math.round((Date.parse(day.format()) - Date.parse(day.format(moment))) / 86.4e6);

  if (full) return `${daysAgo === 0 ? "today" : daysAgo === 1 ? "yesterday" : date} at ${time}`;
  if (daysAgo === 0) return time;
  if (daysAgo === 1) return "Yesterday";
  if (daysAgo < 7) return as({ weekday: "long" });
  return date;
}

/** The server writes it in the company's own time. The phone then puts it in the time it has. */
export function When({ at, full = false }: { at: string; full?: boolean }) {
  const timeZone = useSyncExternalStore(
    never,
    () => undefined,
    () => "America/New_York",
  );

  // Phones and servers don't all put the same kind of space before "PM". That is no mistake.
  return (
    <time dateTime={at} suppressHydrationWarning>
      {say(at, timeZone, full)}
    </time>
  );
}
