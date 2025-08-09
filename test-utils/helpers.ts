export const createMockUser = (username: string, role: string) => ({
  username,
  password_hash: 'hashedpassword',
  role,
});

export const createMockTool = (name: string, created_by: number) => ({
  name,
  created_by,
  created_at: new Date(),
});