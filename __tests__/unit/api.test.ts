import request from 'supertest';
import app from '../app';

describe('API Endpoints', () => {
  it('GET /api/tools should return list of tools', async () => {
    const response = await request(app).get('/api/tools');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBeTruthy();
  });

  it('POST /api/tools should create a new tool', async () => {
    const response = await request(app)
      .post('/api/tools')
      .send({ name: 'New Tool' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });
});