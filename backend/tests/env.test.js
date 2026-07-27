import test from 'node:test';
import assert from 'node:assert/strict';

const importEnvModule = async () => {
  const uniqueId = Date.now() + Math.random().toString(36).slice(2);
  return import(`../src/config/env.js?test=${uniqueId}`);
};

test('env module requires JWT_SECRET from environment', async () => {
  delete process.env.JWT_SECRET;

  await assert.rejects(importEnvModule(), /JWT_SECRET/);
});
