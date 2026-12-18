const { test } = require("node:test");
const assert = require("node:assert");
const request = require("supertest");
const app = require("../app");

test("GET / should return the application homepage", async () => {
  const response = await request(app).get("/");

  assert.strictEqual(response.status, 200);
  assert.match(response.text, /Hello from my Dockerized Node.js Application!/);
});

test("GET /health should return healthy status", async () => {
  const response = await request(app).get("/health");

  assert.strictEqual(response.status, 200);
  assert.deepStrictEqual(response.body, { status: "healthy" });
});
