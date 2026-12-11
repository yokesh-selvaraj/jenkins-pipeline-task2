
const { test, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../app');

let server;
let baseUrl;

before(async () => {
    server = app.listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    const port = server.address().port;
    baseUrl = `http://localhost:${port}`;
});

after(async () => {
    await new Promise(resolve => server.close(resolve));
});

test('Health endpoint should return OK', async () => {
    const response = await fetch(`${baseUrl}/health`);

    assert.strictEqual(response.status, 200);

    const data = await response.json();

    assert.strictEqual(data.status, 'OK');
});

