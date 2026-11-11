import assert from 'node:assert/strict';
import test from 'node:test';
import { projects, skillGroups } from '../src/data/portfolio.ts';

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

test('SupremeShare project references the correct image asset', () => {
  const supremeShare = projects.find((p) => p.id === 'project-04');
  assert.ok(supremeShare, 'SupremeShare project should exist');
  assert.equal(supremeShare?.image, '/images/CtuSupremeShareSSG.png');
  assert.equal(supremeShare?.imageAlt, 'SupremeShare — SSG Equipment Borrowing Tracker System');
});

test('Stack & Methodologies and The toolkit exclude unverified or filler items', () => {
  const removedItems = [
    'Firebase',
    'TimescaleDB',
    'Tri-Tool AI Knowledge System',
    'Hardware Integration',
    'Inventory Tracking',
    'Government Informatics',
  ];

  const allToolkitItems = skillGroups.flatMap((g) => g.items);
  const allProjectTech = projects.flatMap((p) => p.technologies);

  for (const removed of removedItems) {
    assert.equal(
      allToolkitItems.includes(removed),
      false,
      `Toolkit should not include unverified/filler item: ${removed}`,
    );
    assert.equal(
      allProjectTech.includes(removed),
      false,
      `Project Stack & Methodologies should not include unverified/filler item: ${removed}`,
    );
  }
});

test('every item in The toolkit matches at least one featured project filter', () => {
  for (const group of skillGroups) {
    assert.ok(group.items.length > 0, `Skill group ${group.label} should not be empty`);
    assert.equal(
      new Set(group.items).size,
      group.items.length,
      `Skill group ${group.label} should not contain duplicate items`,
    );

    for (const item of group.items) {
      const q = item.toLowerCase().trim();
      const matchesProject = projects.some((project) => {
        const inTitle = project.title.toLowerCase().includes(q);
        const inDesc = project.description.toLowerCase().includes(q);
        const inCategory = project.category.toLowerCase().includes(q);
        const inTech = project.technologies.some((t) => t.toLowerCase().includes(q));
        const inHighlights = project.highlights?.some((h) => h.toLowerCase().includes(q)) ?? false;
        return inTitle || inDesc || inCategory || inTech || inHighlights;
      });
      assert.equal(
        matchesProject,
        true,
        `Toolkit item "${item}" in "${group.label}" must match at least one project when clicked`,
      );
    }
  }
});
