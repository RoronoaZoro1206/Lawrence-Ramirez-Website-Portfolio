import assert from 'node:assert/strict';
import test from 'node:test';
import { projects } from '../src/data/portfolio.ts';

test('portfolio no longer includes Light Editorial Developer Portfolio', () => {
  assert.equal(
    projects.some((p) => p.title === 'Light Editorial Developer Portfolio'),
    false,
  );
  assert.equal(
    projects.some((p) => p.id === 'project-06'),
    false,
  );
});

test('portfolio retains five remaining projects', () => {
  assert.equal(projects.length, 5);
});
