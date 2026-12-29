import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "../index.js";

describe("Library API", () => {
  it("should return the welcome message", async () => {
    const response = await request(app).get("/");

    expect(response.status).toBe(200);
    expect(response.text).toBe("Welcome to the Library API!");
  });

  it("should not expose the Express framework header", async () => {
    const response = await request(app).get("/");

    expect(response.headers["x-powered-by"]).toBeUndefined();
  });
});