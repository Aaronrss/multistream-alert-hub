import type { FastifyInstance } from "fastify";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function overlayRoutes(app: FastifyInstance) {
  app.get("/overlay", async (_req, reply) => {
    const html = await readFile(join(process.cwd(), "public", "overlay.html"), "utf8");
    reply.type("text/html").send(html);
  });
}
