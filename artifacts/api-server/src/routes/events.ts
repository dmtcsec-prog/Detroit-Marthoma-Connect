import { Router } from "express";
import { ReplitConnectors } from "@replit/connectors-sdk";

const router = Router();

function categorizeEvent(title: string): string {
  const lower = title.toLowerCase();
  if (
    lower.includes("sunday school") ||
    lower.includes("holy qurbana") ||
    lower.includes("qurbana")
  ) {
    return "Sunday";
  }
  if (
    lower.includes("prayer") ||
    lower.includes("fasting") ||
    lower.includes("bible")
  ) {
    return "Weekly";
  }
  return "Special";
}

function guessEventType(
  title: string,
): "service" | "event" | "meeting" {
  const lower = title.toLowerCase();
  if (lower.includes("qurbana") || lower.includes("service") || lower.includes("worship")) {
    return "service";
  }
  if (lower.includes("prayer") || lower.includes("school") || lower.includes("meeting") || lower.includes("fellowship")) {
    return "meeting";
  }
  return "event";
}

const DMTC_ZOOM = "https://us02web.zoom.us/j/81166791004?pwd=NU40ZGZmL2hSa29BSEhKMGZ4MTRqQT09";

function extractZoomLink(description?: string, location?: string): string | undefined {
  const text = `${description ?? ""} ${location ?? ""}`;
  const match = text.match(/https?:\/\/[^\s"<>]+zoom\.us\/j\/[^\s"<>]+/);
  return match?.[0];
}

function isOnlinePrayerEvent(title: string, description?: string, location?: string): boolean {
  const text = `${title} ${description ?? ""} ${location ?? ""}`.toLowerCase();
  return (
    text.includes("online") ||
    text.includes("intercessory") ||
    (text.includes("prayer") && !text.includes("in-person"))
  );
}

const TZ = "America/Detroit";

function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: TZ });
}

function formatTime(start: { dateTime?: string; date?: string }, end: { dateTime?: string; date?: string }): string {
  if (!start.dateTime) return "All Day";
  const s = new Date(start.dateTime);
  const e = end.dateTime ? new Date(end.dateTime) : null;
  const opts: Intl.DateTimeFormatOptions = { hour: "numeric", minute: "2-digit", hour12: true, timeZone: TZ };
  const startStr = s.toLocaleTimeString("en-US", opts);
  if (!e) return startStr;
  const endStr = e.toLocaleTimeString("en-US", opts);
  return `${startStr} – ${endStr}`;
}

router.get("/events", async (req, res) => {
  try {
    const connectors = new ReplitConnectors();

    const calListRes = await connectors.proxy("google-calendar", "/calendar/v3/users/me/calendarList", {
      method: "GET",
    });

    if (!calListRes.ok) {
      const text = await calListRes.text();
      res.status(502).json({ error: "Failed to fetch calendar list", detail: text });
      return;
    }

    const calList = (await calListRes.json()) as { items?: Array<{ id: string; summary: string }> };
    const calendars = calList.items ?? [];

    const target = calendars.find(
      (c) =>
        c.summary.toLowerCase().includes("detroit mar thoma") ||
        c.summary.toLowerCase().includes("detroit marthoma")
    );

    if (!target) {
      res.status(404).json({
        error: "Calendar not found",
        available: calendars.map((c) => c.summary),
      });
      return;
    }

    const calendarId = encodeURIComponent(target.id);
    const now = new Date();
    const timeMin = encodeURIComponent(now.toISOString());
    const threeMonthsLater = new Date(now);
    threeMonthsLater.setMonth(threeMonthsLater.getMonth() + 3);
    const timeMax = encodeURIComponent(threeMonthsLater.toISOString());

    const eventsRes = await connectors.proxy(
      "google-calendar",
      `/calendar/v3/calendars/${calendarId}/events?timeMin=${timeMin}&timeMax=${timeMax}&singleEvents=true&orderBy=startTime&maxResults=50`,
      { method: "GET" }
    );

    if (!eventsRes.ok) {
      const text = await eventsRes.text();
      res.status(502).json({ error: "Failed to fetch events", detail: text });
      return;
    }

    const eventsData = (await eventsRes.json()) as {
      items?: Array<{
        id: string;
        summary: string;
        description?: string;
        location?: string;
        start: { dateTime?: string; date?: string };
        end: { dateTime?: string; date?: string };
      }>;
    };

    const items = eventsData.items ?? [];

    const events = items.map((item) => {
      const dateStr = item.start.dateTime ?? item.start.date ?? "";
      return {
        id: item.id,
        title: item.summary ?? "Untitled",
        date: formatDate(dateStr),
        time: formatTime(item.start, item.end),
        location: item.location,
        description: item.description?.replace(/<[^>]+>/g, "").trim(),
        type: guessEventType(item.summary ?? ""),
        category: categorizeEvent(item.summary ?? ""),
        link: extractZoomLink(item.description, item.location) ??
          (isOnlinePrayerEvent(item.summary ?? "", item.description, item.location)
            ? DMTC_ZOOM
            : undefined),
      };
    });

    res.json({ events, calendarName: target.summary });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: "Internal server error", detail: message });
  }
});

export default router;
