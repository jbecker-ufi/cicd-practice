import type { FastifyPluginAsync } from "fastify";
import type { TypeBoxTypeProvider } from "@fastify/type-provider-typebox";
import { CreateExhibitSchema } from "../schemas/exhibit.js";
import { createExhibit, getExhibits } from "../data/exhibits.js";

const exhibitsRoute: FastifyPluginAsync = async (app) => {
  const server = app.withTypeProvider<TypeBoxTypeProvider>();

  server.get("/", async () => {
    return getExhibits();
  });

  server.post("/", {
    schema: {
      body: CreateExhibitSchema,
    },
  }, async (request, reply) => {
    const exhibit = createExhibit(request.body);

    return reply.code(201).send(exhibit);
  });
};

export default exhibitsRoute;