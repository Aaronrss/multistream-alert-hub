// En el siguiente paso activaremos EventSub WebSocket con OAuth App
// y suscripciones: follow, subscribe, cheer, raid.
// Aquí dejaremos el “esqueleto”.

import type { FastifyInstance } from "fastify";
import type { AlertEvent } from "../wsHub.js";

export async function startTwitchEventSub(app: FastifyInstance, broadcast: (e: AlertEvent) => void) {
  const clientId = process.env.TWITCH_CLIENT_ID;
  const clientSecret = process.env.TWITCH_CLIENT_SECRET;
  const broadcasterId = process.env.TWITCH_BROADCASTER_ID;

  if (!clientId || !clientSecret || !broadcasterId) {
    app.log.warn("[twitch] TWITCH_* envs missing; skipping connector");
    return;
  }

  // TODO: Implementar OAuth App Token, abrir conexión EventSub WS,
  // suscribirse a topics del broadcaster, mapear mensajes → broadcast().
  // Mientras tanto, logueamos que está pendiente.
  app.log.info("[twitch] Connector placeholder initialized (pending implementation)");
}
