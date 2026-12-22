import * as Calendar from "expo-calendar";

/**
 * Parses a value that may be a date-only string ("2026-06-15") or a full
 * ISO datetime ("2026-06-15T18:00:00-04:00"). Date-only values are built from
 * their calendar parts at local midnight so no timezone shift is applied.
 */
function parseEventDate(value: string): Date {
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (dateOnly) {
    const [, year, month, day] = dateOnly;
    return new Date(Number(year), Number(month) - 1, Number(day));
  }
  return new Date(value);
}

export interface CalendarEventInput {
  title: string;
  start: string;
  end: string;
  allDay?: boolean;
  location?: string;
  description?: string;
  link?: string;
}

/**
 * Opens the OS-native "add to calendar" dialog so the user can save a church
 * event to whichever calendar they choose (Google, Apple, Outlook, etc.).
 * On iOS this presents the system event editor; on Android it fires an INSERT
 * intent handled by the user's calendar app.
 */
export async function addEventToCalendar(event: CalendarEventInput): Promise<void> {
  const startDate = parseEventDate(event.start);
  let endDate = parseEventDate(event.end);

  if (isNaN(startDate.getTime())) {
    throw new Error("This event has an invalid start date.");
  }
  if (isNaN(endDate.getTime())) {
    endDate = new Date(startDate.getTime());
  }

  // Guard against a non-positive duration (e.g. missing/equal bounds): default
  // to a one-hour block for timed events, or the next day for all-day events.
  if (endDate.getTime() <= startDate.getTime()) {
    endDate = new Date(
      startDate.getTime() + (event.allDay ? 24 * 60 * 60 * 1000 : 60 * 60 * 1000),
    );
  }

  const notes = [event.description, event.link].filter(Boolean).join("\n\n");

  await Calendar.createEventInCalendarAsync({
    title: event.title,
    startDate,
    endDate,
    allDay: event.allDay ?? false,
    location: event.location,
    notes: notes || undefined,
    url: event.link,
  });
}
