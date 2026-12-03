import assert from 'node:assert/strict';
import test from 'node:test';
import { projects, skillGroups } from '../src/data/portfolio.ts';
import { safeWebUrl } from '../src/lib/links.ts';

test('portfolio no longer includes self-referential Light Editorial Developer Portfolio', () => {
  assert.equal(
    projects.some((p) => p.title === 'Light Editorial Developer Portfolio'),
    false,
  );
  assert.equal(
    projects.some((p) => p.url?.includes('Lawrence-Ramirez-Website-Portfolio')),
    false,
  );
});

test('portfolio contains all eight featured projects including CebuCare, PELEC2 Midterm, and Monthsary', () => {
  assert.equal(projects.length, 8);

  const cebuCare = projects.find((p) => p.id === 'project-06');
  assert.ok(cebuCare, 'CebuCare Medical Center project must exist');
  assert.ok(cebuCare.title.includes('CebuCare Medical Center'));
  assert.equal(cebuCare.image, '/images/CebuCare.png');
  assert.equal(cebuCare.imageWebp, '/images/CebuCare.webp');
  assert.equal(cebuCare.url, 'https://github.com/RoronoaZoro1206/CebuCare');
  assert.equal(cebuCare.sourceUrl, 'https://github.com/RoronoaZoro1206/CebuCare');
  assert.ok(safeWebUrl(cebuCare.url));
  assert.ok(cebuCare.technologies.includes('Factory & Singleton Patterns'));
  assert.ok(cebuCare.technologies.includes('Express'));
  assert.ok(cebuCare.technologies.includes('PostgreSQL'));

  const pelec2 = projects.find((p) => p.id === 'project-07');
  assert.ok(pelec2, 'PELEC2 Midterm project must exist');
  assert.ok(pelec2.title.includes('PELEC2 Midterm'));
  assert.equal(pelec2.image, '/images/Pelec2Midterm.png');
  assert.equal(pelec2.imageWebp, '/images/Pelec2Midterm.webp');
  assert.equal(pelec2.url, 'https://github.com/RoronoaZoro1206/PELEC2_Ramirez_Lawrence_Midterm');
  assert.equal(
    pelec2.sourceUrl,
    'https://github.com/RoronoaZoro1206/PELEC2_Ramirez_Lawrence_Midterm',
  );
  assert.ok(safeWebUrl(pelec2.url));
  assert.ok(pelec2.technologies.includes('HTML5'));
  assert.ok(pelec2.technologies.includes('CSS3'));
  assert.ok(pelec2.technologies.includes('JavaScript'));

  const monthsary = projects.find((p) => p.id === 'project-08');
  assert.ok(monthsary, 'Monthsary project must exist');
  assert.ok(monthsary.title.includes('Monthsary'));
  assert.equal(monthsary.image, '/images/Monthsary.png');
  assert.equal(monthsary.imageWebp, '/images/Monthsary.webp');
  assert.equal(monthsary.url, 'https://github.com/RoronoaZoro1206/monthsary');
  assert.equal(monthsary.sourceUrl, 'https://github.com/RoronoaZoro1206/monthsary');
  assert.ok(safeWebUrl(monthsary.url));
  assert.ok(monthsary.technologies.includes('TypeScript'));
  assert.ok(monthsary.technologies.includes('HTML5 Canvas'));
  assert.ok(monthsary.technologies.includes('Web Crypto API (AES-GCM)'));
  assert.ok(monthsary.technologies.includes('Web Accessibility (WCAG 2.1 AA)'));
});

test('SupremeShare project references the correct image asset', () => {
  const supremeShare = projects.find((p) => p.id === 'project-04');
  assert.ok(supremeShare, 'SupremeShare project should exist');
  assert.equal(supremeShare?.image, '/images/CtuSupremeShareSSG.png');
  assert.equal(supremeShare?.imageAlt, 'SupremeShare — SSG Equipment Borrowing Tracker System');
});

test('Stack & Methodologies and The toolkit exclude unverified or filler items', () => {
  const removedItems = [
    'SQL',
    'SQLite',
    'MySQL',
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

test('The toolkit contains the 4 remaining skill groups and excludes Methodologies & Architecture', () => {
  assert.equal(skillGroups.length, 4);
  assert.deepEqual(
    skillGroups.map((g) => g.label),
    [
      'Programming Languages',
      'Frameworks & Web Libraries',
      'AI, Vision, Hardware & Tooling',
      'Databases & Storage Engines',
    ],
  );
  assert.equal(
    skillGroups.some((g) => g.label === 'Methodologies & Architecture'),
    false,
  );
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
