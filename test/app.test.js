const test = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");

test("Homepage should return 200", async () => {
    const server = app.listen(0);

    try {
        const response = await fetch(
            `http://127.0.0.1:${server.address().port}/`
        );

        assert.equal(response.status, 200);

        const body = await response.json();
        assert.equal(body.status, "running");
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});

test("Health endpoint should return healthy", async () => {
    const server = app.listen(0);

    try {
        const response = await fetch(
            `http://127.0.0.1:${server.address().port}/health`
        );

        assert.equal(response.status, 200);

        const body = await response.json();
        assert.equal(body.status, "healthy");
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});
