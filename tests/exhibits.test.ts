import { beforeEach, describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { resetExhibits } from "../src/data/exhibits.js";

describe("Exhibits API", () => {
  beforeEach(() => {
    resetExhibits();
  });

  it("creates an exhibit and retrieves it", async () => {
    const app = buildApp();

    const response = await app.inject({
      method: "POST",
      url: "/exhibits",
      payload: {
        title: "World Today",
        description: "An interactive news experience",
        active: true,
      },
    });

    expect(response.statusCode).toBe(201);

    const createdExhibit = response.json();

    expect(createdExhibit).toMatchObject({
      title: "World Today",
      description: "An interactive news experience",
      active: true,
    });

    expect(createdExhibit.id).toEqual(expect.any(String));

    const listResponse = await app.inject({
      method: "GET",
      url: "/exhibits",
    });

    expect(listResponse.json()).toEqual([createdExhibit]);

    await app.close();
  });

  it("rejects an exhibit with an invalid body", async () => {
    const app = buildApp();

    const response = await app.inject({
        method: "POST",
        url: "/exhibits",
        payload: {
        title: "",
        description: "An interactive experience",
        active: true,
        },
    });

    expect(response.statusCode).toBe(400);

    await app.close();
  });
});