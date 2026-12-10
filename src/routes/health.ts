import type { FastifyPluginAsync } from "fastify";

const healthRoute: FastifyPluginAsync = async (app) => {
  app.get("/health", async () => {
    return {
        status: "ok",
        version: "1.1.0"
    };
  });
};

export default healthRoute;