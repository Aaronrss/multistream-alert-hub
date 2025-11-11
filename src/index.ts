import fastifyStatic from "@fastify/static";
import fastifyWs from "@fastify/websocket";
import { config as loadEnv } from "dotenv";
import Fastify from "fastify";
import { join } from "node:path";
import { overlayRoutes } from "./routes/overlay.js";
import { testRoutes } from "./routes/test.js";
import { registerWsHub } from "./wsHub.js";
// import { startTwitchEventSub } from "./connectors/twitch.eventsub.js";

loadEnv();

const app = Fastify({
  logger: { level: "info" }
});

await app.register(fastifyWs);
await app.register(fastifyStatic, {
  root: join(process.cwd(), "public"),
  prefix: "/static/"
});

const hub = registerWsHub(app);

// Rutas
await overlayRoutes(app);
await testRoutes(app, { broadcast: hub.broadcast });

// Health
app.get("/healthz", async () => ({ ok: true }));

// Conectores (Twitch: pendiente activar)
// await startTwitchEventSub(app, hub.broadcast);

const port = Number(process.env.PORT || 3000);
app.listen({ port, host: "0.0.0.0" })
  .then(() => app.log.info(`multistream-alert-hub up on :${port}`))
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
