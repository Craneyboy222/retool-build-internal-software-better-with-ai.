import Redis from 'ioredis';

const redis = new Redis();

class CacheService {
  async set(key: string, value: string, ttl?: number): Promise<void> {
    try {
      await redis.set(key, value, 'EX', ttl);
    } catch (error) {
      console.error('Error setting cache:', error);
      throw error;
    }
  }

  async get(key: string): Promise<string | null> {
    try {
      return await redis.get(key);
    } catch (error) {
      console.error('Error getting cache:', error);
      throw error;
    }
  }
}

export default new CacheService();