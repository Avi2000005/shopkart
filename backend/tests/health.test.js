const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const app = require("../src/server");

test("Health API should return status 200", async () => {

    const response = await request(app)
        .get("/api/health");

    assert.equal(response.status, 200);
});

test("Health API should return success response", async () => {

    const response = await request(app)
        .get("/api/health");

    assert.equal(response.body.status, "success");

    assert.equal(
        response.body.message,
        "Server is healthy"
    );
});