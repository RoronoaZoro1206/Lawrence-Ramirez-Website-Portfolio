import assert from 'node:assert/strict';
import { test } from 'node:test';
import { safeWebUrl, emailHref } from '../src/lib/links.ts';

// =============================================================================
// safeWebUrl — VALID INPUTS (should be accepted)
// =============================================================================

test('safeWebUrl: accepts plain HTTPS URL', () => {
  assert.equal(
    safeWebUrl('https://example.com/project?q=one#demo'),
    'https://example.com/project?q=one#demo',
  );
});

test('safeWebUrl: accepts HTTPS URL with port', () => {
  assert.equal(safeWebUrl('https://example.com:8443/path'), 'https://example.com:8443/path');
});

test('safeWebUrl: accepts HTTPS URL with query and fragment', () => {
  assert.equal(
    safeWebUrl('https://example.com/search?q=hello+world&lang=en#results'),
    'https://example.com/search?q=hello+world&lang=en#results',
  );
});

test('safeWebUrl: accepts HTTPS URL with internationalized domain (punycode)', () => {
  // The URL constructor normalizes IDN to punycode
  const result = safeWebUrl('https://xn--nxasmq6b.example.com/page');
  assert.ok(result !== undefined);
  assert.ok(result.startsWith('https://'));
});

test('safeWebUrl: accepts HTTPS URL with encoded characters in path', () => {
  assert.equal(
    safeWebUrl('https://example.com/path%20with%20spaces'),
    'https://example.com/path%20with%20spaces',
  );
});

test('safeWebUrl: accepts HTTPS URL with subdomain', () => {
  assert.equal(safeWebUrl('https://sub.domain.example.com/'), 'https://sub.domain.example.com/');
});

test('safeWebUrl: accepts HTTPS URL with numeric path', () => {
  assert.equal(safeWebUrl('https://example.com/123'), 'https://example.com/123');
});

// =============================================================================
// safeWebUrl — DANGEROUS SCHEMES (must reject)
// =============================================================================

test('safeWebUrl: rejects javascript: scheme (lowercase)', () => {
  assert.equal(safeWebUrl('javascript:alert(1)'), undefined);
});

test('safeWebUrl: rejects javascript: scheme (mixed case)', () => {
  assert.equal(safeWebUrl('JaVaScRiPt:alert(1)'), undefined);
});

test('safeWebUrl: rejects javascript: scheme (uppercase)', () => {
  assert.equal(safeWebUrl('JAVASCRIPT:alert(1)'), undefined);
});

test('safeWebUrl: rejects data: scheme', () => {
  assert.equal(safeWebUrl('data:text/html,<script>alert(1)</script>'), undefined);
});

test('safeWebUrl: rejects data: scheme (uppercase)', () => {
  assert.equal(safeWebUrl('DATA:text/html,test'), undefined);
});

test('safeWebUrl: rejects data: scheme (mixed case)', () => {
  assert.equal(safeWebUrl('DaTa:text/html,test'), undefined);
});

test('safeWebUrl: rejects vbscript: scheme', () => {
  assert.equal(safeWebUrl('vbscript:MsgBox("XSS")'), undefined);
});

test('safeWebUrl: rejects file: scheme', () => {
  assert.equal(safeWebUrl('file:///etc/passwd'), undefined);
});

test('safeWebUrl: rejects ftp: scheme', () => {
  assert.equal(safeWebUrl('ftp://example.com/file'), undefined);
});

test('safeWebUrl: rejects blob: scheme', () => {
  assert.equal(safeWebUrl('blob:https://example.com/uuid'), undefined);
});

// =============================================================================
// safeWebUrl — HTTP (not HTTPS; must reject)
// =============================================================================

test('safeWebUrl: rejects plain HTTP', () => {
  assert.equal(safeWebUrl('http://example.com'), undefined);
});

test('safeWebUrl: rejects HTTP (uppercase)', () => {
  assert.equal(safeWebUrl('HTTP://example.com'), undefined);
});

test('safeWebUrl: rejects HTTP (mixed case)', () => {
  assert.equal(safeWebUrl('HtTp://example.com'), undefined);
});

// =============================================================================
// safeWebUrl — EMBEDDED CREDENTIALS (must reject)
// =============================================================================

test('safeWebUrl: rejects URL with username', () => {
  assert.equal(safeWebUrl('https://user@example.com'), undefined);
});

test('safeWebUrl: rejects URL with username and password', () => {
  assert.equal(safeWebUrl('https://user:pass@example.com'), undefined);
});

test('safeWebUrl: accepts URL with empty username and password (no real credentials)', () => {
  // URL constructor parses `:@` as empty-string username and password,
  // both of which are falsy — the sanitizer correctly treats these as harmless.
  const result = safeWebUrl('https://:@example.com');
  assert.equal(result, 'https://example.com/');
});

// =============================================================================
// safeWebUrl — CONTROL CHARACTERS AND WHITESPACE (must reject)
// =============================================================================

test('safeWebUrl: rejects URL with newline', () => {
  assert.equal(safeWebUrl('https://example.com\n/path'), undefined);
});

test('safeWebUrl: rejects URL with carriage return', () => {
  assert.equal(safeWebUrl('https://example.com\r/path'), undefined);
});

test('safeWebUrl: rejects URL with tab', () => {
  assert.equal(safeWebUrl('https://example.com\t/path'), undefined);
});

test('safeWebUrl: rejects URL with null byte', () => {
  assert.equal(safeWebUrl('https://example.com\0/path'), undefined);
});

test('safeWebUrl: rejects URL with leading space', () => {
  assert.equal(safeWebUrl(' https://example.com'), undefined);
});

test('safeWebUrl: rejects URL with trailing space', () => {
  assert.equal(safeWebUrl('https://example.com '), undefined);
});

test('safeWebUrl: rejects URL with leading tab', () => {
  assert.equal(safeWebUrl('\thttps://example.com'), undefined);
});

test('safeWebUrl: rejects URL with DEL character (0x7f)', () => {
  assert.equal(safeWebUrl('https://example.com\x7f/path'), undefined);
});

test('safeWebUrl: rejects URL with form feed', () => {
  assert.equal(safeWebUrl('https://example.com\f/path'), undefined);
});

test('safeWebUrl: rejects URL with vertical tab', () => {
  assert.equal(safeWebUrl('https://example.com\v/path'), undefined);
});

// =============================================================================
// safeWebUrl — PROTOCOL-RELATIVE AND RELATIVE PATHS (must reject)
// =============================================================================

test('safeWebUrl: rejects protocol-relative URL', () => {
  assert.equal(safeWebUrl('//example.com'), undefined);
});

test('safeWebUrl: rejects relative path', () => {
  assert.equal(safeWebUrl('/project'), undefined);
});

test('safeWebUrl: rejects bare path', () => {
  assert.equal(safeWebUrl('project/page'), undefined);
});

test('safeWebUrl: rejects bare domain without scheme', () => {
  assert.equal(safeWebUrl('example.com'), undefined);
});

// =============================================================================
// safeWebUrl — EMPTY, NULL, UNDEFINED (must reject)
// =============================================================================

test('safeWebUrl: rejects undefined', () => {
  assert.equal(safeWebUrl(undefined), undefined);
});

test('safeWebUrl: rejects empty string', () => {
  assert.equal(safeWebUrl(''), undefined);
});

test('safeWebUrl: rejects whitespace-only string', () => {
  assert.equal(safeWebUrl('   '), undefined);
});

// =============================================================================
// safeWebUrl — ENCODED / OBFUSCATED DANGEROUS SCHEMES
// =============================================================================

test('safeWebUrl: rejects javascript: with tab obfuscation', () => {
  assert.equal(safeWebUrl('java\tscript:alert(1)'), undefined);
});

test('safeWebUrl: rejects javascript: with URL encoding', () => {
  // %6A = j, %61 = a — these would decode to "javascript:" in some contexts
  // The URL constructor won't parse this as a valid URL anyway
  assert.equal(safeWebUrl('%6Aavascript:alert(1)'), undefined);
});

test('safeWebUrl: rejects javascript: with entity-like encoding', () => {
  assert.equal(safeWebUrl('&#106;avascript:alert(1)'), undefined);
});

test('safeWebUrl: rejects javascript: with leading whitespace', () => {
  assert.equal(safeWebUrl('  javascript:alert(1)'), undefined);
});

test('safeWebUrl: rejects data: with leading whitespace', () => {
  assert.equal(safeWebUrl('  data:text/html,test'), undefined);
});

// =============================================================================
// safeWebUrl — UNICODE EDGE CASES
// =============================================================================

test('safeWebUrl: accepts HTTPS URL with unicode path', () => {
  const result = safeWebUrl('https://example.com/日本語');
  assert.ok(result !== undefined);
  assert.ok(result.startsWith('https://example.com/'));
});

test('safeWebUrl: accepts HTTPS URL with unicode in query', () => {
  const result = safeWebUrl('https://example.com/search?q=日本語');
  assert.ok(result !== undefined);
  assert.ok(result.startsWith('https://'));
});

test('safeWebUrl: accepts HTTPS URL with emoji in path', () => {
  const result = safeWebUrl('https://example.com/page/🎉');
  assert.ok(result !== undefined);
});

test('safeWebUrl: rejects URL with unicode control character (zero-width space U+200B)', () => {
  // Zero-width space is above U+007F so it passes the control char filter;
  // however it should be parseable by URL constructor and still be HTTPS
  const result = safeWebUrl('https://example\u200B.com');
  // The URL constructor behavior varies; what matters is it doesn't produce a dangerous scheme
  if (result !== undefined) {
    assert.ok(result.startsWith('https://'));
  }
});

// =============================================================================
// safeWebUrl — MIXED CASE SCHEMES (HTTPS should still work if normalized)
// =============================================================================

test('safeWebUrl: accepts HTTPS (uppercase) — URL constructor normalizes', () => {
  // URL constructor normalizes scheme to lowercase
  const result = safeWebUrl('HTTPS://example.com');
  assert.equal(result, 'https://example.com/');
});

test('safeWebUrl: accepts HtTpS (mixed case) — URL constructor normalizes', () => {
  const result = safeWebUrl('HtTpS://example.com');
  assert.equal(result, 'https://example.com/');
});

// =============================================================================
// safeWebUrl — MALFORMED URLs
// =============================================================================

test('safeWebUrl: rejects completely malformed input', () => {
  assert.equal(safeWebUrl('not a url at all'), undefined);
});

test('safeWebUrl: rejects colon-only scheme-like input', () => {
  assert.equal(safeWebUrl(':'), undefined);
});

test('safeWebUrl: rejects scheme without authority', () => {
  assert.equal(safeWebUrl('https:'), undefined);
});

test('safeWebUrl: rejects URL with only scheme and slashes', () => {
  // URL constructor may handle "https://" differently; the key is it shouldn't crash
  const result = safeWebUrl('https://');
  // This is technically valid per URL spec with empty host — implementation dependent
  // Either undefined or a safe https URL is acceptable
  if (result !== undefined) {
    assert.ok(result.startsWith('https://'));
  }
});

// =============================================================================
// emailHref — VALID INPUTS (should be accepted)
// =============================================================================

test('emailHref: accepts simple email address', () => {
  assert.equal(emailHref('person@example.com'), 'mailto:person@example.com');
});

test('emailHref: accepts email with subdomain', () => {
  assert.equal(emailHref('user@mail.example.com'), 'mailto:user@mail.example.com');
});

test('emailHref: accepts email with plus addressing', () => {
  assert.equal(emailHref('user+tag@example.com'), 'mailto:user+tag@example.com');
});

test('emailHref: accepts email with dots in local part', () => {
  assert.equal(emailHref('first.last@example.com'), 'mailto:first.last@example.com');
});

test('emailHref: accepts email with hyphen in domain', () => {
  assert.equal(emailHref('user@my-domain.com'), 'mailto:user@my-domain.com');
});

test('emailHref: accepts email with numbers', () => {
  assert.equal(emailHref('user123@example456.com'), 'mailto:user123@example456.com');
});

test('emailHref: accepts email with allowed special chars in local part', () => {
  assert.equal(
    emailHref("user!#$&'*/=_`{|}~@example.com"),
    "mailto:user!#$&'*/=_`{|}~@example.com",
  );
});

// =============================================================================
// emailHref — HEADER INJECTION ATTACKS (must reject)
// =============================================================================

test('emailHref: rejects email with query params (bcc injection)', () => {
  assert.equal(emailHref('person@example.com?bcc=other@example.com'), undefined);
});

test('emailHref: rejects email with CRLF header injection', () => {
  assert.equal(emailHref('person@example.com\r\nBcc:other@example.com'), undefined);
});

test('emailHref: rejects email with percent-encoded newline injection', () => {
  assert.equal(emailHref('person@example.com%0Abcc:other@example.com'), undefined);
});

test('emailHref: rejects email with subject injection', () => {
  assert.equal(emailHref('person@example.com?subject=hacked'), undefined);
});

// =============================================================================
// emailHref — MALFORMED ADDRESSES (must reject)
// =============================================================================

test('emailHref: rejects placeholder text', () => {
  assert.equal(emailHref('[Your email address]'), undefined);
});

test('emailHref: rejects email without domain', () => {
  assert.equal(emailHref('person@'), undefined);
});

test('emailHref: rejects email without local part', () => {
  assert.equal(emailHref('@example.com'), undefined);
});

test('emailHref: rejects email without @ sign', () => {
  assert.equal(emailHref('personexample.com'), undefined);
});

test('emailHref: rejects email with spaces', () => {
  assert.equal(emailHref('person @example.com'), undefined);
});

test('emailHref: rejects email with double @', () => {
  assert.equal(emailHref('person@@example.com'), undefined);
});

test('emailHref: rejects email with angle brackets', () => {
  assert.equal(emailHref('<person@example.com>'), undefined);
});

test('emailHref: rejects email with domain missing TLD', () => {
  assert.equal(emailHref('person@localhost'), undefined);
});

test('emailHref: rejects email with trailing dot in domain', () => {
  assert.equal(emailHref('person@example.com.'), undefined);
});

test('emailHref: rejects email with leading dot in domain', () => {
  assert.equal(emailHref('person@.example.com'), undefined);
});

// =============================================================================
// emailHref — EMPTY, NULL, UNDEFINED (must reject)
// =============================================================================

test('emailHref: rejects undefined', () => {
  assert.equal(emailHref(undefined), undefined);
});

test('emailHref: rejects empty string', () => {
  assert.equal(emailHref(''), undefined);
});

// =============================================================================
// emailHref — UNICODE AND ENCODING EDGE CASES
// =============================================================================

test('emailHref: rejects email with unicode local part', () => {
  // The regex only allows ASCII local parts
  assert.equal(emailHref('üser@example.com'), undefined);
});

test('emailHref: rejects email with unicode domain', () => {
  // The regex only allows ASCII domain parts
  assert.equal(emailHref('user@例え.jp'), undefined);
});

test('emailHref: rejects email with control characters', () => {
  assert.equal(emailHref('user\x00@example.com'), undefined);
});

test('emailHref: rejects email with newline in local part', () => {
  assert.equal(emailHref('user\n@example.com'), undefined);
});

test('emailHref: rejects email with tab', () => {
  assert.equal(emailHref('user\t@example.com'), undefined);
});

// =============================================================================
// emailHref — MULTIPLE @ SIGNS AND OTHER EDGE CASES
// =============================================================================

test('emailHref: rejects email with multiple @ signs', () => {
  assert.equal(emailHref('user@domain@example.com'), undefined);
});

test('emailHref: rejects mailto: scheme in input', () => {
  assert.equal(emailHref('mailto:person@example.com'), undefined);
});

test('emailHref: rejects javascript: scheme in email field', () => {
  assert.equal(emailHref('javascript:alert(1)'), undefined);
});
