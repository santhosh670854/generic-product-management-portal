import test from 'node:test';
import assert from 'node:assert/strict';

process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';

const authService = (await import('../src/services/auth.service.js')).default;

test('hashPassword and comparePassword work for admin credentials', async () => {
  const password = 'admin123';
  const hash = await authService.hashPassword(password);

  assert.notEqual(hash, password);
  assert.equal(await authService.comparePassword(password, hash), true);
  assert.equal(await authService.comparePassword('wrong-password', hash), false);
});

test('validateRegistrationPayload normalizes and validates new user data', () => {
  assert.throws(() => authService.validateRegistrationPayload({ name: '', email: '', password: 'short' }), /Name, email and password are required/);

  const payload = authService.validateRegistrationPayload({ name: ' Jane ', email: ' JANE@EXAMPLE.com ', password: 'StrongPass123!' });

  assert.equal(payload.name, 'Jane');
  assert.equal(payload.email, 'jane@example.com');
  assert.equal(payload.password, 'StrongPass123!');
});

test('default admin credentials can log in to the admin portal', async () => {
  const result = await authService.login('santhosh', 'skvr143sv', true);

  assert.equal(result.user.role, 'ADMIN');
  assert.equal(result.user.email, 'santhosh@admin.local');
  assert.match(result.token, /.+/);
});
