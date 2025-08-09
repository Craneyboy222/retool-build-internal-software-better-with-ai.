import request from 'supertest';
import app from '../app';
import { mockUser } from '../test-utils/mocks';

describe('Authentication Integration', () => {
  it('should login a user and return a token', async () => {
    const response = await request(app)
      .post('/api/users/login')
      .send({ username: mockUser.username, password: 'correctPassword' });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});