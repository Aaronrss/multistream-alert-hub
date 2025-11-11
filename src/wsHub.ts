import type { FastifyInstance } from "fastify";

export type AlertEvent = {
  platform: "twitch" | "youtube" | "kick" | "tiktok" | "test";
  type: "follow" | "sub" | "bits" | "raid" | "member" | "superchat" | "gift" | "like" | "test";
  user: { id?: string; name: string };
  metadata?: Record<string, unknown>;
  ts: number;
};

export function registerWsHub(app: FastifyInstance) {
  const clients = new Set<WebSocket>();

  app.get("/alerts", { websocket: true }, (connection, req) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const token = url.searchParams.get("token");
    const expected = process.env.CLIENT_TOKEN;
    if (!expected || token !== expected) {
      connection.socket.close(4403, "Forbidden");
      return;
    }

    clients.add(connection.socket);
    connection.socket.onclose = () => clients.delete(connection.socket);
  });

  function broadcast(event: AlertEvent) {
    const payload = JSON.stringify(event);
    for (const ws of clients) {
      if (ws.readyState === ws.OPEN) {
        ws.send(payload);
      }
    }
  }

  return { broadcast };
}
