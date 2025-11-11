import type { AlertEvent } from "./wsHub.ts";

export function nowEvent(partial: Omit<AlertEvent, "ts">): AlertEvent {
  return { ...partial, ts: Date.now() };
}

// Ejemplos de builders:
export const testFollow = (name: string): AlertEvent =>
  nowEvent({ platform: "test", type: "follow", user: { name } });

export const twitchFollow = (name: string, id?: string): AlertEvent =>
  nowEvent({ platform: "twitch", type: "follow", user: { name, id } });
