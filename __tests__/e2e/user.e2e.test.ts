import { test, expect } from '@playwright/test';

// User end-to-end tests

test.describe('User Management Tests', () => {
  test('should retrieve user details', async ({ request }) => {
    const response = await request.get('/api/users/1');
    expect(response.status()).toBe(200);
    const userDetails = await response.json();
    expect(userDetails.username).toBe('validUser');
  });

  test('should prevent unauthorized access to user details', async ({ request }) => {
    const response = await request.get('/api/users/2', { headers: { Authorization: 'Bearer invalidToken' }});
    expect(response.status()).toBe(401);
  });
});