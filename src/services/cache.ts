import Redis from 'ioredis';

const redis = new Redis();

export const cache = {
  set: async (key: string, value: any, ttl: number) => {
    await redis.set(key, JSON.stringify(value), 'EX', ttl);
  },
  get: async (key: string) => {
    const data = await redis.get(key);
    return data ? JSON.parse(data) : null;
  },
  del: async (key: string) => {
    await redis.del(key);
  }
};

export default cache;