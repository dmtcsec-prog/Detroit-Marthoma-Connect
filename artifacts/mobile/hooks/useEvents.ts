import { useEffect, useState, useCallback } from "react";
import { getApiUrl } from "@/lib/api";

export interface AppEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location?: string;
  description?: string;
  type?: "service" | "event" | "meeting";
  category?: string;
  link?: string;
  allDay?: boolean;
  start?: string;
  end?: string;
}

export function useEvents() {
  const [events, setEvents] = useState<AppEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = useCallback(async () => {
    setLoading(true);
    setError(null);
    const url = `${getApiUrl()}/events`;
    try {
      const res = await fetch(url);
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? `HTTP ${res.status}`);
      }
      const data = (await res.json()) as { events: AppEvent[] };
      setEvents(data.events);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to load events";
      setError(`${msg}\n(${url})`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchEvents();
  }, [fetchEvents]);

  return { events, loading, error, refetch: fetchEvents };
}
