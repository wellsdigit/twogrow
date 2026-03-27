import { track } from "../lib/metrics";

type EventName = "page_view" | "cta_click" | "form_submit";

type Event = {
  name: EventName;
  payload?: Record<string, string | number | boolean | undefined>;
};

export function sendEvent(event: Event) {
  track({ name: event.name, payload: event.payload });
}
