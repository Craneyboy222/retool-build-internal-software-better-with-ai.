import { login } from '../services/auth';
import { mockUser } from '../test-utils/mocks';

describe('Authentication Service', () => {
  it('should authenticate user with correct credentials', async () => {
    const result = await login(mockUser.username, 'correctPassword');
    expect(result).toHaveProperty('token');
  });

  it('should fail authentication with incorrect credentials', async () => {
    await expect(login(mockUser.username, 'wrongPassword')).rejects.toThrow('Invalid credentials');
  });
});