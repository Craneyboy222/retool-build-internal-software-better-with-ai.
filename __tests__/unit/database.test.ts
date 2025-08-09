import { Pool } from 'pg';
import { createUser, createTool, createConnection, createLog } from '../src/database';

describe('Database Unit Tests', () => {
  let pool: Pool;

  beforeAll(() => {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });
  });

  afterAll(async () => {
    await pool.end();
  });

  test('createUser should insert a user into the database', async () => {
    const user = await createUser(pool, 'testuser', 'hashedpassword', 'admin');
    expect(user.username).toBe('testuser');
    expect(user.role).toBe('admin');
  });

  test('createTool should insert a tool into the database', async () => {
    const tool = await createTool(pool, 'Test Tool', 1);
    expect(tool.name).toBe('Test Tool');
    expect(tool.created_by).toBe(1);
  });

  test('createConnection should insert a connection into the database', async () => {
    const connection = await createConnection(pool, 1, 'SQL', { host: 'localhost' });
    expect(connection.tool_id).toBe(1);
    expect(connection.type).toBe('SQL');
  });

  test('createLog should insert a log into the database', async () => {
    const log = await createLog(pool, 1, 'Created tool');
    expect(log.tool_id).toBe(1);
    expect(log.action).toBe('Created tool');
  });
});