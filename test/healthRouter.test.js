import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import initHealthRouter from "../src/route/healthRouter.js";

test("GET /healthz returns 200 with exact JSON status ok", async () => {
  const app = express();
  initHealthRouter(app);

  const server = app.listen(0, "127.0.0.1");
  try {
    const address = server.address();
    const response = await fetch(
      "http://127.0.0.1:" + address.port + "/healthz"
    );
    assert.equal(response.status, 200);
    assert.equal(
      response.headers.get("content-type"),
      "application/json; charset=utf-8"
    );
    const body = await response.json();
    assert.deepEqual(body, { status: "ok" });
    assert.equal(Object.keys(body).length, 1);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });
  }
});
