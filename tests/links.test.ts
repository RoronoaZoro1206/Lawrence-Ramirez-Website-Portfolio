import assert from 'node:assert/strict';
import { test } from 'node:test';
import { safeWebUrl, emailHref } from '../src/lib/links.ts';

test('project links accept only absolute HTTPS destinations without credentials', () => {
  assert.equal(
    safeWebUrl('https://example.com/project?q=one#demo'),
    'https://example.com/project?q=one#demo',
  );
  for (const value of [
    undefined,
    '',
    'javascript:alert(1)',
    'data:text/html,test',
    '//example.com',
    '/project',
    'http://example.com',
    'https://user:pass@example.com',
    'https://example.com\n/path',
  ]) {
    assert.equal(safeWebUrl(value), undefined);
  }
});

test('email links do not allow injected headers or placeholder addresses', () => {
  assert.equal(emailHref('person@example.com'), 'mailto:person@example.com');
  for (const value of [
    undefined,
    '',
    '[Your email address]',
    'person@example.com?bcc=other@example.com',
    'person@example.com\r\nBcc:other@example.com',
    'person@example.com%0Abcc:other@example.com',
  ]) {
    assert.equal(emailHref(value), undefined);
  }
});
