import Fastify from "fastify";

import healthRoute from "./routes/health.js";
import exhibitsRoute from "./routes/exhibits.js";

export function buildApp() {
  const app = Fastify({
    logger: true,
  });

  app.register(healthRoute);
  app.register(exhibitsRoute, { prefix: "/exhibits" });

  return app;
}