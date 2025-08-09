import { rest } from 'msw';

// Mock server handlers
export const handlers = [
  rest.post('/api/users/login', (req, res, ctx) => {
    const { username, password } = req.body;
    if (username === 'validUser' && password === 'validPassword') {
      return res(ctx.json({ token: 'validAuthToken' }));
    }
    return res(ctx.status(401), ctx.json({ error: 'Invalid credentials' }));
  }),
  // Add more handlers as needed
];