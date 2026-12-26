const test = require('node:test');
const assert = require('node:assert/strict');
const canPlayRanked = require('./ranked');

test('level 9 is locked', () => {
  assert.equal(canPlayRanked(9), false);
});

test('level 10 is unlocked', () => {
  assert.equal(canPlayRanked(10), true);
});

test('level 11 is unlocked', () => {
  assert.equal(canPlayRanked(11), true);
});