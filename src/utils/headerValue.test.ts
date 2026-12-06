import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { safeHeaderValue } from './headerValue';

describe('safeHeaderValue', () => {
  it('accepts ordinary token values', () => {
    assert.equal(safeHeaderValue('abc.DEF-123_xyz=', 'X-Test'), 'abc.DEF-123_xyz=');
  });

  it('rejects CR, LF and other control characters', () => {
    for (const bad of ['a\r\nX-Evil: 1', 'a\nb', 'a\rb', 'a\x00b', 'a\x7Fb']) {
      assert.throws(() => safeHeaderValue(bad, 'X-Test'));
    }
  });

  it('rejects empty and non-string values', () => {
    assert.throws(() => safeHeaderValue('', 'X-Test'));
    assert.throws(() => safeHeaderValue(undefined, 'X-Test'));
  });
});
