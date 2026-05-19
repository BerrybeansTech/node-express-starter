const request = require('supertest');
const app = require('../../src/app');

describe('Express Application API Tests (Integration)', () => {
  it('should be defined', () => {
    expect(app).toBeDefined();
  });

  it('should return 404 for an unknown API route', async () => {
    const response = await request(app).get('/api/unknown-route-for-testing');
    expect(response.status).toBe(404);
  });
});
