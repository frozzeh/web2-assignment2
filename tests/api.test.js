const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../app');
const Profile = require('../models/profileModel');
let server;
let url;

before(async () => {
    await new Promise(resolve => {
        server = app.listen(0, '127.0.0.1', resolve);
    });
    url = 'http://127.0.0.1:' + server.address().port;
});

after(async () => {
    await new Promise(resolve => server.close(resolve));
});

async function request(method, path, body) {
    const options = { method };
    if (body !== undefined) {
        options.headers = { 'Content-Type': 'application/json' };
        options.body = typeof body === 'string' ? body : JSON.stringify(body);
    }
    const response = await fetch(url + path, options);
    return { status: response.status, body: await response.json() };
}

const profile = {
    name: 'Alex Morgan',
    email: 'alex@example.com',
    title: 'Developer',
    biography: 'Building APIs.',
    skills: ['JavaScript']
};

test('Profile API: all CRUD operations', async () => {
    let result = await request('GET', '/api/profiles');
    assert.equal(result.status, 200);
    assert.ok(Array.isArray(result.body));

    result = await request('POST', '/api/profiles', profile);
    assert.equal(result.status, 201);
    const id = result.body.id;
    assert.equal(result.body.name, profile.name);

    result = await request('GET', '/api/profiles/' + id);
    assert.equal(result.status, 200);
    assert.equal(result.body.id, id);

    result = await request('PUT', '/api/profiles/' + id, {
        ...profile, title: 'Backend Developer', skills: ['Node.js']
    });
    assert.equal(result.status, 200);
    assert.equal(result.body.title, 'Backend Developer');
    assert.deepEqual(result.body.skills, ['Node.js']);

    result = await request('DELETE', '/api/profiles/' + id);
    assert.equal(result.status, 200);

    result = await request('GET', '/api/profiles/' + id);
    assert.equal(result.status, 404);
});

test('Invalid input, missing profile and unknown route', async () => {
    assert.equal((await request('POST', '/api/profiles', {})).status, 400);
    assert.equal((await request('POST', '/api/profiles', {...profile, email: 'bad'})).status, 400);
    assert.equal((await request('POST', '/api/profiles', {...profile, skills: [7]})).status, 400);
    assert.equal((await request('POST', '/api/profiles', '{bad')).status, 400);
    assert.equal((await request('PUT', '/api/profiles/1', {})).status, 400);
    assert.equal((await request('PUT', '/api/profiles/9999', profile)).status, 404);
    assert.equal((await request('DELETE', '/api/profiles/9999')).status, 404);
    assert.equal((await request('GET', '/api/unknown')).status, 404);
});

test('Centralized handler returns 500 for unexpected errors', async () => {
    const original = Profile.getAll;
    Profile.getAll = () => { throw new Error('Simulated model failure in test'); };
    try {
        const result = await request('GET', '/api/profiles');
        assert.equal(result.status, 500);
        assert.deepEqual(result.body, { error: 'Internal server error' });
    } finally {
        Profile.getAll = original;
    }
});
