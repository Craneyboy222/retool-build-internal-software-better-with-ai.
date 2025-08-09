import { getUserDetails } from '../services/user';
import { mockUser } from '../test-utils/mocks';

describe('User Service', () => {
  it('should retrieve user details', async () => {
    const userDetails = await getUserDetails(mockUser.id);
    expect(userDetails).toEqual({ id: mockUser.id, username: mockUser.username, role: mockUser.role });
  });

  it('should throw error if user not found', async () => {
    await expect(getUserDetails(999)).rejects.toThrow('User not found');
  });
});