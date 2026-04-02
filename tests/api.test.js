const request = require('supertest');
const app = require('../src/index');

describe('API', () => {
  it('GET /api/health', async () => {
    const r = await request(app).get('/api/health');
    expect(r.status).toBe(200);
    expect(r.body.status).toBe('ok');
  });
  it('GET /api/users', async () => {
    const r = await request(app).get('/api/users');
    expect(r.status).toBe(200);
    expect(Array.isArray(r.body)).toBe(true);
  });
  it('POST /api/users validation', async () => {
    const r = await request(app).post('/api/users').send({});
    expect(r.status).toBe(400);
  });
});
