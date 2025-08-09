import request from 'supertest';
import app from '../app';
import { mockUser } from '../test-utils/mocks';

describe('User Integration', () => {
  it('should fetch user details', async () => {
    const response = await request(app).get(`/api/users/${mockUser.id}`);
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ id: mockUser.id, username: mockUser.username, role: mockUser.role });
  });
});