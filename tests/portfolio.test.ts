import assert from 'node:assert/strict';
import test from 'node:test';
import { projects, skillGroups } from '../src/data/portfolio.ts';
import { safeWebUrl } from '../src/lib/links.ts';
import { canFilterProjectsBySkill, matchesProjectQuery } from '../src/lib/skills.ts';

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
  const removedFromProjectsAndToolkit = [
    'SQL',
    'SQLite',
    'MySQL',
    'TimescaleDB',
    'Tri-Tool AI Knowledge System',
    'Hardware Integration',
    'Inventory Tracking',
    'Government Informatics',
  ];

  const allToolkitItems = skillGroups.flatMap((g) => g.items);
  const allProjectTech = projects.flatMap((p) => p.technologies);

  for (const removed of removedFromProjectsAndToolkit) {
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

  // Low-level granular packages, drivers, and unverified languages must be excluded from #skills toolkit
  const excludedToolkitBloat = [
    'Go',
    'Radix UI',
    'SQLAlchemy',
    'Entity Framework Core',
    'Npgsql',
    'node-postgres (pg)',
    'Helmet',
    'Service Worker',
    'HTML5 Canvas',
    'Pydantic',
    'Alembic',
    'BCrypt.Net',
    'PySerial',
    'Leaflet.js',
    'Recharts',
    'Chart.js',
    'PHPMailer',
    'PhpSpreadsheet',
    'EPPlus',
    'Axe-Core',
    'Pytest',
    'Playwright',
  ];
  const combinedToolkitText = allToolkitItems.join(' | ');
  for (const bloat of excludedToolkitBloat) {
    const matcher = new RegExp(
      `(^|[,&\\s|])${bloat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[,&\\s|])`,
      'i',
    );
    assert.equal(
      matcher.test(combinedToolkitText),
      false,
      `Skills toolkit must exclude low-level or unverified item: ${bloat}`,
    );
  }
});

test('The toolkit organizes verified skills into 4 high-level cards without Methodologies & Architecture', () => {
  assert.equal(skillGroups.length, 4);
  assert.deepEqual(
    skillGroups.map((g) => g.label),
    ['Frontend', 'Backend & Databases', 'Mobile, AI & IoT', 'Tools & Practices'],
  );
  assert.deepEqual(
    skillGroups.map((g) => g.icon),
    ['code', 'server', 'smartphone', 'wrench'],
  );
  assert.equal(
    skillGroups.some((g) => g.label === 'Methodologies & Architecture'),
    false,
  );
});

test('grouped toolkit pills and filterable items match featured projects cleanly via matchesProjectQuery', () => {
  for (const group of skillGroups) {
    assert.ok(group.items.length > 0, `Skill group ${group.label} should not be empty`);
    assert.equal(
      new Set(group.items).size,
      group.items.length,
      `Skill group ${group.label} should not contain duplicate items`,
    );

    const filterableInGroup = group.items.filter((item) => canFilterProjectsBySkill(projects, item));
    assert.ok(
      filterableInGroup.length >= 1,
      `Skill card "${group.label}" should have at least one filterable pill`,
    );

    for (const item of filterableInGroup) {
      const matchingProjects = projects.filter((p) => matchesProjectQuery(p, item));
      assert.ok(
        matchingProjects.length >= 1,
        `Interactive pill "${item}" in "${group.label}" must match at least one project`,
      );
    }
  }

  // Verify grouped multi-term pill matching behavior explicitly
  assert.equal(
    projects.filter((p) => matchesProjectQuery(p, 'HTML5, CSS3, JavaScript, TypeScript')).length,
    8,
  );
  assert.equal(
    projects.filter((p) => matchesProjectQuery(p, 'React, Tailwind CSS')).length,
    2,
  );
  assert.equal(projects.filter((p) => matchesProjectQuery(p, 'Python, FastAPI')).length, 1);
  assert.equal(projects.filter((p) => matchesProjectQuery(p, 'C#, ASP.NET Core')).length, 2);
  assert.equal(projects.filter((p) => matchesProjectQuery(p, 'PHP')).length, 2);
  assert.equal(projects.filter((p) => matchesProjectQuery(p, 'PostgreSQL, Firebase')).length, 6);
  assert.equal(projects.filter((p) => matchesProjectQuery(p, 'Scikit-learn')).length, 1);
  assert.equal(projects.filter((p) => matchesProjectQuery(p, 'Git, GitHub')).length, 8);
  assert.equal(
    projects.filter((p) => matchesProjectQuery(p, 'REST APIs & Biometric SDKs')).length,
    2,
  );
  assert.equal(canFilterProjectsBySkill(projects, 'React Native, Expo'), false);
  assert.equal(canFilterProjectsBySkill(projects, 'Vercel'), false);
  assert.equal(canFilterProjectsBySkill(projects, 'Figma'), false);
});
