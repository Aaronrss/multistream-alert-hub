import type { FastifyInstance } from "fastify";
import { testFollow } from "../normalizer.js";

export async function testRoutes(app: FastifyInstance, opts: { broadcast: (e: any) => void }) {
  // GET /test?name=xRhinow
  app.get("/test", async (req, reply) => {
    const name = (req.query as any).name || "Viewer";
    opts.broadcast(testFollow(name));
    return { ok: true, sent: { type: "follow", name } };
  });

  // POST /test  { "type": "follow", "name": "xRhinow" }
  app.post("/test", async (req, reply) => {
    const body = req.body as any;
    const name = body?.name || "Viewer";
    const type = body?.type || "follow";
    opts.broadcast({ platform: "test", type, user: { name }, ts: Date.now() });
    return { ok: true };
  });
}
