import test from 'node:test';
import assert from 'node:assert/strict';
import authService from '../src/services/auth.service.js';

test('hashPassword and comparePassword work for admin credentials', async () => {
  const password = 'admin123';
  const hash = await authService.hashPassword(password);

  assert.notEqual(hash, password);
  assert.equal(await authService.comparePassword(password, hash), true);
  assert.equal(await authService.comparePassword('wrong-password', hash), false);
});
