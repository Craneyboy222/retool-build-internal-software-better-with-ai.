import { User } from '../models/user';
import { Role } from '../models/role';

class AdminService {
  async assignRole(userId: number, role: Role): Promise<void> {
    try {
      const user = await User.findByPk(userId);
      if (!user) {
        throw new Error('User not found');
      }
      user.role = role;
      await user.save();
    } catch (error) {
      console.error('Error assigning role:', error);
      throw error;
    }
  }

  async listUsers(): Promise<User[]> {
    try {
      return await User.findAll();
    } catch (error) {
      console.error('Error listing users:', error);
      throw error;
    }
  }
}

export default new AdminService();