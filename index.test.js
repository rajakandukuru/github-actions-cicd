const request = require('supertest');
const app = require('./index');

describe('GET /', () => {
  it('should return 200 healthy', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toBe('healthy');
  });
});
