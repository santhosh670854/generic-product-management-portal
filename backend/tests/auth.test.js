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
