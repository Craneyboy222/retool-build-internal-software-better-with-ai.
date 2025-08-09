import request from 'supertest';
import app from '../src/app';

describe('API Integration Tests', () => {
  test('GET /api/tools should return a list of tools', async () => {
    const response = await request(app).get('/api/tools');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/tools should create a new tool', async () => {
    const response = await request(app)
      .post('/api/tools')
      .send({ name: 'Integration Test Tool', created_by: 1 });
    expect(response.status).toBe(201);
    expect(response.body.name).toBe('Integration Test Tool');
  });

  test('POST /api/users/login should authenticate a user', async () => {
    const response = await request(app)
      .post('/api/users/login')
      .send({ username: 'testuser', password: 'password' });
    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
  });
});