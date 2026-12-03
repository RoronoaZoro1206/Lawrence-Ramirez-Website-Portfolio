import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import {
  certifications,
  type EducationItem,
  type ExperienceItem,
  education,
  experiences,
  profile,
  projects,
  skillGroups,
} from '../src/data/portfolio.ts';
import { isInteractiveCursorTarget, stepCursorPosition } from '../src/lib/motion.ts';
import { safeWebUrl } from '../src/lib/links.ts';
import {
  buildSafeMailtoUrl,
  EMAIL_MAX_LENGTH,
  MESSAGE_MAX_LENGTH,
  NAME_MAX_LENGTH,
  resolveContactEndpoint,
  sanitizeContactInput,
  SUBJECT_MAX_LENGTH,
  submitContactForm,
  validateContactForm,
} from '../src/lib/contact.ts';
import { absolutizeSocialMeta, resolveProductionOrigin } from '../src/lib/social-meta.ts';
import {
  getTabDocumentTitle,
  getTabHref,
  isInPageAnchorHash,
  isValidTabId,
  readHistoryTab,
  resolveTabForHistoryEntry,
  normalizeTabToken,
  resolveTabFromLocation,
  TAB_IDS,
  TAB_ITEMS,
} from '../src/lib/router.ts';

// =============================================================================
// SECTION DATA CONTRACTS (Home, Portfolio, Experience, Skills, Education, Contacts)
// =============================================================================

test('sections data: Home, Portfolio, Experience, Skills, Education, and Contacts data contracts are valid and honest', () => {
  assert.equal(profile.name, 'Lawrence Ramirez');
  assert.ok(profile.focus.includes('BSIT Student'));
  assert.ok(profile.focus.includes('Full-Stack'));
  assert.ok(profile.introduction.includes('Cebu Technological University'));
  assert.ok(profile.about.includes('Bachelor of Science in Information Technology'));
  assert.ok(profile.contact.includes('internships'));
  assert.equal(projects.length, 8);
  assert.equal(
    projects.some((p) => p.placeholder),
    false,
    'Featured projects must not be placeholders',
  );
  assert.equal(
    experiences.length,
    0,
    'Formal work experiences must remain empty while currently a full-time BSIT student',
  );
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
    'Methodologies & Architecture skill group must be removed',
  );
  assert.ok(education.length >= 1);
  assert.equal(profile.email, 'lawrenceramirez626@gmail.com');
  assert.ok(profile.socialLinks.length >= 6);
  for (const link of profile.socialLinks) {
    assert.ok(safeWebUrl(link.url), `Social link "${link.label}" must have a valid HTTPS URL`);
  }
});

test('Experience tab excludes mock/placeholder work entries, renders student readiness state with CTAs, and preserves ExperienceItem schema', () => {
  assert.equal(
    experiences.some((exp) => exp.placeholder),
    false,
    'No mock or placeholder work entries may remain in experiences',
  );

  // Verify ExperienceItem type contract remains ready for future internship/industry roles
  const futureRoleSample: ExperienceItem = {
    id: 'experience-01',
    role: 'Software Engineering Intern',
    organization: 'Example Engineering Team',
    period: '2027',
    location: 'Cebu City, Philippines',
    summary: 'Full-stack web and AI systems engineering internship.',
    highlights: ['Built production web modules with TypeScript and PostgreSQL.'],
    technologies: ['TypeScript', 'React 19', 'PostgreSQL'],
  };
  assert.equal(futureRoleSample.placeholder, undefined);

  const experienceComponentSource = readFileSync(
    resolve(process.cwd(), 'src', 'components', 'Experience.tsx'),
    'utf8',
  );
  assert.ok(
    experienceComponentSource.includes(
      'Formal Work Experience: Not Yet Available — Currently a Student',
    ),
    'Experience component must clearly state student work-experience status',
  );
  assert.ok(
    experienceComponentSource.includes('Cebu Technological University – Main Campus (2023 – 2027)'),
    'Experience component must reference BSIT program at CTU Main Campus (2023 – 2027)',
  );
  assert.ok(
    experienceComponentSource.includes(
      'OJT / internships, junior software roles, and collaborative engineering projects',
    ),
    'Experience component must highlight openness to OJT/internships, junior roles, and collaborations',
  );
  assert.ok(experienceComponentSource.includes('href="#portfolio"'));
  assert.ok(experienceComponentSource.includes('href="#education"'));
  assert.ok(experienceComponentSource.includes('href="#contacts"'));
  assert.ok(
    experienceComponentSource.includes('items.map'),
    'Chronological experience ledger rendering path must stay intact for future roles',
  );

  const indexHtml = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
  assert.ok(
    indexHtml.includes(
      '<title>Lawrence Ramirez — BSIT Student &amp; Aspiring Full-Stack / AI Systems Engineer</title>',
    ),
    'index.html title must reflect BSIT student & aspiring Full-Stack / AI Systems Engineer framing',
  );
  assert.equal(
    indexHtml.includes('Timeline coming soon'),
    false,
    'index.html must not contain stale placeholder text',
  );
});

test('Education entries exclude mock placeholder records and contain verified CTU and DVRMNHS data and seal assets in reverse-chronological order', () => {
  assert.equal(education.length, 2, 'Education should contain CTU and DVRMNHS records');

  for (const edu of education) {
    assert.ok(edu.id.startsWith('education-'));
    assert.ok(edu.degree.length > 0);
    assert.ok(edu.institution.length > 0);
    assert.ok(edu.period.length > 0);
    assert.ok(edu.location.length > 0);
    assert.ok(edu.summary.length > 0);
    assert.ok(edu.highlights.length >= 3);
    assert.notEqual(edu.placeholder, true, 'Mock placeholder education entries must be removed');
  }

  // 1. Cebu Technological University - Main Campus (first entry, 2023 – 2027)
  const ctu = education[0];
  assert.equal(ctu.institution, 'Cebu Technological University - Main Campus');
  assert.equal(ctu.period, '2023 – 2027');
  assert.equal(ctu.location, 'Cebu City, Philippines');
  assert.ok(
    safeWebUrl(ctu.mapUrl)?.startsWith('https://www.google.com/maps/'),
    'CTU Main Campus must have a valid HTTPS Google Maps URL',
  );
  assert.ok(ctu.mapUrl?.includes('Cebu+Technological+University'));
  assert.ok(ctu.mapUrl?.includes('M.J.+Cuenco'));
  assert.ok(ctu.degree.includes('Bachelor of Science in Information Technology'));
  assert.equal(ctu.honors, 'CHED TDP-TES Scholar');
  assert.equal(ctu.gpa, '1.48 Current GWA');
  assert.ok(ctu.scholarship?.includes('CHED TDP-TES Scholar'));
  assert.equal(ctu.logo, '/ctu-logo.png');
  assert.equal(ctu.logoWebp, '/ctu-logo.webp');
  assert.equal(ctu.logoAlt, 'Cebu Technological University Official Seal');

  const ctuHighlights = ctu.highlights.join(' | ');
  assert.ok(ctuHighlights.includes('1.48'));
  assert.ok(ctuHighlights.includes('CHED TDP-TES'));
  assert.ok(
    ctuHighlights.includes('production software systems and AI builds showcased in this portfolio'),
  );

  const ctuPngPath = resolve(process.cwd(), 'public', 'ctu-logo.png');
  const ctuWebpPath = resolve(process.cwd(), 'public', 'ctu-logo.webp');
  const ctuJpgPath = resolve(process.cwd(), 'public', 'ctu-logo.jpg');
  assert.equal(existsSync(ctuPngPath), true, 'public/ctu-logo.png must exist');
  assert.equal(existsSync(ctuWebpPath), true, 'public/ctu-logo.webp must exist');
  assert.equal(existsSync(ctuJpgPath), true, 'public/ctu-logo.jpg must exist');
  assert.ok(statSync(ctuPngPath).size > 1000);
  assert.ok(statSync(ctuWebpPath).size > 1000);

  // 2. Don Vicente Rama Memorial National High School (second entry, 2017 – 2023)
  const dvrmnhs = education[1];
  assert.equal(dvrmnhs.institution, 'Don Vicente Rama Memorial National High School');
  assert.equal(dvrmnhs.period, '2017 – 2023');
  assert.ok(dvrmnhs.location.includes('Cebu City, PH'));
  assert.ok(dvrmnhs.location.includes('DepEd - Cebu City'));
  assert.ok(
    safeWebUrl(dvrmnhs.mapUrl)?.startsWith('https://www.google.com/maps/'),
    'DVRMNHS must have a valid HTTPS Google Maps URL',
  );
  assert.ok(dvrmnhs.mapUrl?.includes('Don+Vicente+Rama'));
  assert.ok(dvrmnhs.mapUrl?.includes('Basak+San+Nicolas'));
  assert.equal(dvrmnhs.track, 'STEM (Science, Technology, Engineering, and Mathematics)');
  assert.ok(dvrmnhs.specialProgram?.includes('SPFL'));
  assert.ok(dvrmnhs.specialProgram?.includes('Special Program in Foreign Language'));
  assert.ok(dvrmnhs.specialProgram?.includes('Spanish Language'));
  assert.ok(dvrmnhs.specialProgram?.includes('2017 – 2020'));
  assert.equal(dvrmnhs.honors, 'With High Honors');
  assert.equal(dvrmnhs.gpa, '97.3% General Average');
  assert.ok(dvrmnhs.jhsGpa?.includes('96.5% General Average'));
  assert.equal(dvrmnhs.logo, '/dvrmnhs-logo.png');
  assert.equal(dvrmnhs.logoWebp, '/dvrmnhs-logo.webp');
  assert.equal(dvrmnhs.logoAlt, 'Don Vicente Rama Memorial National High School Official Seal');

  const combinedHighlights = dvrmnhs.highlights.join(' | ');
  assert.ok(combinedHighlights.includes('With High Honors'));
  assert.ok(combinedHighlights.includes('97.3% General Average'));
  assert.ok(combinedHighlights.includes('96.5% General Average'));
  assert.ok(combinedHighlights.includes('Life Science Category Research Presentation'));
  assert.ok(combinedHighlights.includes('SPFL'));
  assert.ok(combinedHighlights.includes('Spanish Language'));
  assert.ok(combinedHighlights.includes('2017 – 2020'));
  assert.ok(combinedHighlights.includes('Consistent Honor Student'));

  const pngPath = resolve(process.cwd(), 'public', 'dvrmnhs-logo.png');
  const webpPath = resolve(process.cwd(), 'public', 'dvrmnhs-logo.webp');
  assert.equal(existsSync(pngPath), true, 'public/dvrmnhs-logo.png must exist');
  assert.equal(existsSync(webpPath), true, 'public/dvrmnhs-logo.webp must exist');
  assert.ok(statSync(pngPath).size > 1000);
  assert.ok(statSync(webpPath).size > 1000);

  // Verify EducationItem contract supports entries without a logo cleanly
  const entryWithoutLogo: EducationItem = {
    id: 'education-no-logo',
    degree: 'B.S. in Information Technology',
    institution: 'University Example',
    period: '2023 – Present',
    location: 'Cebu City, PH',
    summary: 'Undergraduate degree program.',
    highlights: ['Academic coursework'],
  };
  assert.equal(entryWithoutLogo.logo, undefined);
});

test('Certifications entries contain verified Cisco Networking Academy Introduction to Cybersecurity credential and certificate assets', () => {
  assert.ok(certifications.length >= 1);

  const cisco = certifications.find((c) => c.title === 'Introduction to Cybersecurity');
  assert.ok(cisco, 'Cisco Introduction to Cybersecurity certification must exist');
  assert.equal(cisco.issuer, 'Cisco Networking Academy');
  assert.equal(cisco.recipient, 'Lawrence Ramirez');
  assert.equal(cisco.issuedDate, '05 May 2026');
  assert.equal(cisco.credentialId, 'fda401a8-5c7c-4dc7-adc1-81a9ca5eea90');
  assert.ok(cisco.signatory?.includes('Lynn Bloomer'));
  assert.equal(cisco.image, '/certificates/cisco-introduction-to-cybersecurity.png');
  assert.equal(cisco.imageWebp, '/certificates/cisco-introduction-to-cybersecurity.webp');
  assert.ok(cisco.imageAlt.includes('Introduction to Cybersecurity'));
  assert.ok(cisco.highlights.length >= 3);

  const certPngPath = resolve(
    process.cwd(),
    'public',
    'certificates',
    'cisco-introduction-to-cybersecurity.png',
  );
  const certWebpPath = resolve(
    process.cwd(),
    'public',
    'certificates',
    'cisco-introduction-to-cybersecurity.webp',
  );
  assert.equal(existsSync(certPngPath), true, 'Certificate PNG must exist');
  assert.equal(existsSync(certWebpPath), true, 'Certificate WebP must exist');
  assert.ok(statSync(certPngPath).size > 10000);
  assert.ok(statSync(certWebpPath).size > 5000);
});

// =============================================================================
// CONTACT FORM SANITIZATION & VALIDATION
// =============================================================================

test('sanitizeContactInput strips CRLF from single-line fields and normalizes message newlines', () => {
  const result = sanitizeContactInput({
    name: '  Jane\r\nDoe  ',
    email: ' jane@example.com ',
    subject: 'Hello\nWorld\tTest',
    message: 'Line 1\r\nLine 2\u0000\u0007',
  });

  assert.equal(result.name, 'Jane Doe');
  assert.equal(result.email, 'jane@example.com');
  assert.equal(result.subject, 'Hello World Test');
  assert.equal(result.message, 'Line 1\nLine 2');
});

test('validateContactForm rejects empty required fields', () => {
  const result = validateContactForm({
    name: '   ',
    email: '',
    subject: '',
    message: '   ',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.equal(result.errors.subject, undefined);
  assert.ok(result.errors.message);
});

test('validateContactForm enforces length boundaries and email format', () => {
  const shortResult = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'x'.repeat(SUBJECT_MAX_LENGTH + 1),
    message: 'Too short',
  });

  assert.equal(shortResult.valid, false);
  assert.ok(shortResult.errors.name?.includes('at least'));
  assert.ok(shortResult.errors.email?.includes('valid email'));
  assert.ok(shortResult.errors.subject?.includes(`${SUBJECT_MAX_LENGTH}`));
  assert.ok(shortResult.errors.message?.includes('at least'));

  const longResult = validateContactForm({
    name: 'N'.repeat(NAME_MAX_LENGTH + 1),
    email: `${'a'.repeat(EMAIL_MAX_LENGTH)}@example.com`,
    subject: 'Valid subject',
    message: 'M'.repeat(MESSAGE_MAX_LENGTH + 1),
  });

  assert.equal(longResult.valid, false);
  assert.ok(longResult.errors.name);
  assert.ok(longResult.errors.email);
  assert.equal(longResult.errors.subject, undefined);
  assert.ok(longResult.errors.message);
});

test('validateContactForm rejects header-injection CRLF characters in name, email, and subject', () => {
  const result = validateContactForm({
    name: 'Attacker\r\nBcc: victim@example.com',
    email: 'attacker@example.com\nCc: victim@example.com',
    subject: 'Hello\r\nSubject: Injected',
    message: 'This is a valid message body with enough characters.',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.equal(result.errors.message, undefined);
});

test('validateContactForm accepts valid input with or without optional subject', () => {
  const withoutSubject = validateContactForm({
    name: 'Lawrence Visitor',
    email: 'visitor@example.com',
    subject: '',
    message: 'Hello Lawrence, I would love to discuss a full-stack role.',
  });
  assert.equal(withoutSubject.valid, true);
  assert.deepEqual(withoutSubject.errors, {});

  const withSubject = validateContactForm({
    name: 'Lawrence Visitor',
    email: 'visitor@example.com',
    subject: 'Software Engineering Inquiry',
    message: 'Hello Lawrence, I would love to discuss a full-stack role.',
  });
  assert.equal(withSubject.valid, true);
  assert.deepEqual(withSubject.errors, {});
});

// =============================================================================
// ENDPOINT & MAILTO SECURITY BOUNDARIES
// =============================================================================

test('resolveContactEndpoint allows safe relative paths and strict HTTPS URLs only', () => {
  assert.equal(resolveContactEndpoint('/api/contact'), '/api/contact');
  assert.equal(
    resolveContactEndpoint('https://api.example.com/v1/contact'),
    'https://api.example.com/v1/contact',
  );
  assert.equal(resolveContactEndpoint(''), undefined);
  assert.equal(resolveContactEndpoint('//evil.example.com/contact'), undefined);
  assert.equal(resolveContactEndpoint('/api/../secret'), undefined);
  assert.equal(resolveContactEndpoint('http://api.example.com/contact'), undefined);
  assert.equal(resolveContactEndpoint('javascript:alert(1)'), undefined);
  assert.equal(resolveContactEndpoint('https://user:pass@example.com/contact'), undefined);
});

test('buildSafeMailtoUrl encodes subject and body and rejects invalid recipient', () => {
  const url = buildSafeMailtoUrl('lawrenceramirez626@gmail.com', {
    name: 'Jane Doe',
    email: 'jane@example.com',
    subject: '',
    message: 'Interested in collaborating on a computer vision system.',
  });

  assert.ok(url?.startsWith('mailto:lawrenceramirez626@gmail.com?subject='));
  assert.ok(url?.includes(encodeURIComponent('Portfolio Inquiry from Jane Doe')));
  assert.ok(url?.includes(encodeURIComponent('Email: jane@example.com')));

  const invalidRecipient = buildSafeMailtoUrl('invalid-email?bcc=evil@example.com', {
    name: 'Jane Doe',
    email: 'jane@example.com',
    subject: 'Hi',
    message: 'Interested in collaborating on a computer vision system.',
  });
  assert.equal(invalidRecipient, undefined);
});

// =============================================================================
// ASYNC SUBMISSION FLOWS
// =============================================================================

test('submitContactForm returns validation_error on invalid payload without calling fetch or mailto', async () => {
  let called = false;
  const result = await submitContactForm(
    { name: '', email: 'bad', subject: '', message: 'short' },
    {
      endpoint: 'https://api.example.com/contact',
      fetchImpl: async () => {
        called = true;
        return new Response('{}', { status: 200 });
      },
      onMailtoFallback: () => {
        called = true;
      },
    },
  );

  assert.equal(result.ok, false);
  assert.equal(result.status, 'validation_error');
  assert.equal(called, false);
});

test('submitContactForm POSTs JSON to configured HTTPS endpoint and handles success and failure', async () => {
  let capturedBody = '';
  const successResult = await submitContactForm(
    {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      subject: 'Analytical Engine Architecture',
      message: 'We would like to discuss your distributed systems and edge AI portfolio.',
    },
    {
      endpoint: 'https://api.example.com/contact',
      fetchImpl: async (_input, init) => {
        capturedBody = String(init?.body ?? '');
        return new Response(JSON.stringify({ ok: true }), { status: 200 });
      },
    },
  );

  assert.equal(successResult.ok, true);
  if (successResult.ok) {
    assert.equal(successResult.mode, 'endpoint');
  }
  const parsed = JSON.parse(capturedBody);
  assert.equal(parsed.name, 'Ada Lovelace');
  assert.equal(parsed.email, 'ada@example.com');
  assert.equal(parsed.subject, 'Analytical Engine Architecture');

  const serverErrorResult = await submitContactForm(
    {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      subject: 'Analytical Engine Architecture',
      message: 'We would like to discuss your distributed systems and edge AI portfolio.',
    },
    {
      endpoint: 'https://api.example.com/contact',
      fetchImpl: async () => new Response('Server Error', { status: 503 }),
    },
  );
  assert.equal(serverErrorResult.ok, false);
  assert.equal(serverErrorResult.status, 'error');

  const networkErrorResult = await submitContactForm(
    {
      name: 'Ada Lovelace',
      email: 'ada@example.com',
      subject: 'Analytical Engine Architecture',
      message: 'We would like to discuss your distributed systems and edge AI portfolio.',
    },
    {
      endpoint: 'https://api.example.com/contact',
      fetchImpl: async () => {
        throw new Error('Network unreachable');
      },
    },
  );
  assert.equal(networkErrorResult.ok, false);
  assert.equal(networkErrorResult.status, 'error');
});

test('submitContactForm falls back to safe mailto draft when no endpoint is configured', async () => {
  let dispatchedMailto = '';
  const result = await submitContactForm(
    {
      name: 'Grace Hopper',
      email: 'grace@example.com',
      subject: '',
      message: 'Reaching out regarding full-stack engineering opportunities in Cebu.',
    },
    {
      endpoint: '',
      recipientEmail: 'lawrenceramirez626@gmail.com',
      onMailtoFallback: (url) => {
        dispatchedMailto = url;
      },
    },
  );

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.mode, 'mailto');
    assert.ok(result.mailtoUrl?.startsWith('mailto:lawrenceramirez626@gmail.com?'));
  }
  assert.ok(dispatchedMailto.startsWith('mailto:lawrenceramirez626@gmail.com?'));
});

// =============================================================================
// TAB-BASED PAGE ROUTER & URL/HISTORY RESOLUTION
// =============================================================================

test('TAB_ITEMS defines all six isolated tab pages in navigation order', () => {
  assert.deepEqual(TAB_IDS, ['home', 'portfolio', 'experience', 'skills', 'education', 'contacts']);
  assert.deepEqual(
    TAB_ITEMS.map((item) => item.label),
    ['Home', 'Portfolio', 'Experience', 'Skills', 'Education', 'Contacts'],
  );
  for (const item of TAB_ITEMS) {
    assert.equal(isValidTabId(item.id), true);
    assert.equal(getTabHref(item.id), `#${item.id}`);
  }
  assert.equal(isValidTabId('unknown'), false);
});

test('normalizeTabToken resolves canonical tab names, legacy aliases, and rejects unsafe inputs', () => {
  assert.equal(normalizeTabToken('home'), 'home');
  assert.equal(normalizeTabToken('#portfolio'), 'portfolio');
  assert.equal(normalizeTabToken('/experience/'), 'experience');
  assert.equal(normalizeTabToken('SKILLS'), 'skills');
  assert.equal(normalizeTabToken('#education'), 'education');
  assert.equal(normalizeTabToken('contacts'), 'contacts');

  // Legacy anchor aliases
  assert.equal(normalizeTabToken('#hero'), 'home');
  assert.equal(normalizeTabToken('#work'), 'portfolio');
  assert.equal(normalizeTabToken('#about'), 'skills');
  assert.equal(normalizeTabToken('#contact'), 'contacts');

  // Invalid or unsafe inputs
  assert.equal(normalizeTabToken(''), undefined);
  assert.equal(normalizeTabToken(null), undefined);
  assert.equal(normalizeTabToken('javascript:alert(1)'), undefined);
  assert.equal(normalizeTabToken('education\r\n'), undefined);
  assert.equal(normalizeTabToken('nonexistent-tab'), undefined);
});

test('resolveTabFromLocation defaults to home and resolves hash, query, and pathname routes', () => {
  assert.equal(resolveTabFromLocation({ pathname: '/', hash: '', search: '' }), 'home');
  assert.equal(
    resolveTabFromLocation({ pathname: '/', hash: '#education', search: '' }),
    'education',
  );
  assert.equal(
    resolveTabFromLocation({ pathname: '/', hash: '#portfolio', search: '' }),
    'portfolio',
  );
  assert.equal(
    resolveTabFromLocation({ pathname: '/', hash: '#experience', search: '' }),
    'experience',
  );
  assert.equal(resolveTabFromLocation({ pathname: '/', hash: '#skills', search: '' }), 'skills');
  assert.equal(
    resolveTabFromLocation({ pathname: '/', hash: '#contacts', search: '' }),
    'contacts',
  );
  assert.equal(resolveTabFromLocation({ pathname: '/', hash: '#work', search: '' }), 'portfolio');
  assert.equal(
    resolveTabFromLocation({ pathname: '/', hash: '', search: '?tab=education' }),
    'education',
  );
  assert.equal(resolveTabFromLocation({ pathname: '/contacts', hash: '', search: '' }), 'contacts');
  assert.equal(
    resolveTabFromLocation({ pathname: '/unknown', hash: '#invalid', search: '?tab=bad' }),
    'home',
  );
});

test('isInPageAnchorHash separates in-page anchors from tab routes so they never reset the active tab', () => {
  // In-page fragments (skip link target, arbitrary anchors) are not tab routes
  assert.equal(isInPageAnchorHash('#main'), true);
  assert.equal(isInPageAnchorHash('#contact-title'), true);
  assert.equal(isInPageAnchorHash('main'), true);

  // Tab routes, legacy aliases, and empty hashes are handled by the tab router
  for (const item of TAB_ITEMS) {
    assert.equal(isInPageAnchorHash(item.href), false);
  }
  assert.equal(isInPageAnchorHash('#work'), false);
  assert.equal(isInPageAnchorHash('#contact'), false);
  assert.equal(isInPageAnchorHash(''), false);
  assert.equal(isInPageAnchorHash('#'), false);
  assert.equal(isInPageAnchorHash(undefined), false);
  assert.equal(isInPageAnchorHash(null), false);
});

test('getTabDocumentTitle gives every tab page its own document title', () => {
  assert.equal(
    getTabDocumentTitle('home'),
    'Lawrence Ramirez — BSIT Student & Aspiring Full-Stack / AI Systems Engineer',
  );
  assert.equal(getTabDocumentTitle('portfolio'), 'Portfolio — Lawrence Ramirez');
  assert.equal(getTabDocumentTitle('experience'), 'Experience — Lawrence Ramirez');
  assert.equal(getTabDocumentTitle('skills'), 'Skills — Lawrence Ramirez');
  assert.equal(getTabDocumentTitle('education'), 'Education — Lawrence Ramirez');
  assert.equal(getTabDocumentTitle('contacts'), 'Contacts — Lawrence Ramirez');
  assert.equal(new Set(TAB_IDS.map(getTabDocumentTitle)).size, TAB_IDS.length);
});

test('project screenshots ship an optimized WebP next to the PNG fallback', () => {
  for (const project of projects) {
    assert.ok(project.image, `${project.id} must keep its PNG fallback`);
    assert.ok(project.imageWebp, `${project.id} must reference a WebP screenshot`);
    assert.match(project.imageWebp, /^\/images\/[A-Za-z0-9-]+\.webp$/);
    const pngPath = resolve(process.cwd(), 'public', project.image.replace(/^\//, ''));
    const webpPath = resolve(process.cwd(), 'public', project.imageWebp.replace(/^\//, ''));
    assert.equal(existsSync(webpPath), true, `${project.imageWebp} must exist in public/`);
    assert.ok(
      statSync(webpPath).size < statSync(pngPath).size,
      `${project.imageWebp} must be smaller than its PNG fallback`,
    );
    assert.ok(statSync(webpPath).size < 200 * 1024, `${project.imageWebp} must stay under 200 KiB`);
  }
});

const SOCIAL_HTML = [
  '<head>',
  '<meta property="og:image" content="/lawrence-profile.png" />',
  '<meta name="twitter:image" content="/lawrence-profile.png" />',
  '<link rel="icon" type="image/svg+xml" href="/favicon.svg" />',
  '</head>',
].join('\n');

test('resolveProductionOrigin accepts plain hostnames only', () => {
  assert.equal(resolveProductionOrigin('my-site.com'), 'https://my-site.com');
  assert.equal(
    resolveProductionOrigin('Lawrence-Portfolio.vercel.app'),
    'https://lawrence-portfolio.vercel.app',
  );
  assert.equal(resolveProductionOrigin(undefined), undefined);
  assert.equal(resolveProductionOrigin(''), undefined);
  assert.equal(resolveProductionOrigin('https://my-site.com'), undefined);
  assert.equal(resolveProductionOrigin('my-site.com/path'), undefined);
  assert.equal(resolveProductionOrigin('user:pass@my-site.com'), undefined);
  assert.equal(resolveProductionOrigin('my-site.com" onload="x'), undefined);
  assert.equal(resolveProductionOrigin('localhost'), undefined);
});

test('absolutizeSocialMeta makes sharing images absolute and adds canonical tags only for a valid production host', () => {
  const html = absolutizeSocialMeta(SOCIAL_HTML, 'my-site.com');
  assert.ok(
    html.includes(
      '<meta property="og:image" content="https://my-site.com/lawrence-profile.png" />',
    ),
  );
  assert.ok(
    html.includes(
      '<meta name="twitter:image" content="https://my-site.com/lawrence-profile.png" />',
    ),
  );
  assert.ok(html.includes('<meta property="og:url" content="https://my-site.com/" />'));
  assert.ok(html.includes('<link rel="canonical" href="https://my-site.com/" />'));
  // Non-social relative references stay untouched
  assert.ok(html.includes('href="/favicon.svg"'));

  // Without a valid host (local builds) the document is returned unchanged
  assert.equal(absolutizeSocialMeta(SOCIAL_HTML, undefined), SOCIAL_HTML);
  assert.equal(absolutizeSocialMeta(SOCIAL_HTML, 'javascript:alert(1)'), SOCIAL_HTML);
});

test('resolveTabForHistoryEntry restores the tab recorded on a history entry, even for non-tab hashes', () => {
  const loc = (hash: string, state: unknown = null) => ({ pathname: '/', search: '', hash, state });

  // Back/Forward to an entry such as /#main must show the tab recorded on that entry
  assert.equal(resolveTabForHistoryEntry(loc('#main', { tab: 'home' }), 'portfolio'), 'home');
  assert.equal(resolveTabForHistoryEntry(loc('#main', { tab: 'education' }), 'home'), 'education');
  // A recorded tab wins over the hash
  assert.equal(
    resolveTabForHistoryEntry(loc('#portfolio', { tab: 'portfolio' }), 'home'),
    'portfolio',
  );

  // A fresh in-page fragment navigation (no recorded tab) keeps the current tab
  assert.equal(resolveTabForHistoryEntry(loc('#main'), 'education'), 'education');
  assert.equal(resolveTabForHistoryEntry(loc('#contact-title', {}), 'contacts'), 'contacts');

  // Without a recorded tab, tab routes still resolve from the URL
  assert.equal(resolveTabForHistoryEntry(loc('#skills'), 'home'), 'skills');
  assert.equal(resolveTabForHistoryEntry(loc(''), 'skills'), 'home');

  // Invalid or hostile recorded state is ignored
  assert.equal(resolveTabForHistoryEntry(loc('#contacts', { tab: 'bogus' }), 'home'), 'contacts');
  assert.equal(readHistoryTab({ tab: '__proto__' }), undefined);
  assert.equal(readHistoryTab('portfolio'), undefined);
  assert.equal(readHistoryTab(null), undefined);
  assert.equal(readHistoryTab({ tab: 'experience' }), 'experience');
});

/** Reads pixel dimensions from a PNG (IHDR) or WebP (VP8, VP8L, VP8X) file header. */
function imageSize(path: string): { width: number; height: number } {
  const b = readFileSync(path);
  if (b.toString('ascii', 1, 4) === 'PNG') {
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  assert.equal(b.toString('ascii', 0, 4), 'RIFF', `${path} is not a RIFF file`);
  assert.equal(b.toString('ascii', 8, 12), 'WEBP', `${path} is not a WebP file`);
  const chunk = b.toString('ascii', 12, 16);
  if (chunk === 'VP8X') {
    return { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
  }
  if (chunk === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  assert.equal(chunk, 'VP8 ', `${path} has an unknown WebP chunk ${chunk}`);
  return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
}

test('project WebP screenshots keep the full resolution of their PNG originals', () => {
  for (const project of projects) {
    assert.ok(project.image && project.imageWebp, `${project.id} needs both screenshot formats`);
    const png = imageSize(resolve(process.cwd(), 'public', project.image.replace(/^\//, '')));
    const webp = imageSize(resolve(process.cwd(), 'public', project.imageWebp.replace(/^\//, '')));
    assert.deepEqual(
      webp,
      png,
      `${project.imageWebp} must not be downscaled from ${project.image}`,
    );
  }
});

test('CursorFollower tracks 1:1 with zero delay by default, supports optional smoothing, detects interactive controls, and keeps native cursor visible', () => {
  const target = { x: 420, y: 280 };

  // Default stepCursorPosition snaps 1:1 immediately with zero trailing lag
  const immediate = stepCursorPosition({ x: 0, y: 0 }, target);
  assert.equal(immediate.settled, true);
  assert.deepEqual(immediate.point, target);

  // Optional custom smoothing (< 1) still converges monotonically when requested
  let current = { x: 0, y: 0 };
  const smoothedFirst = stepCursorPosition(current, target, 16.667, 0.25);
  assert.equal(smoothedFirst.settled, false);
  assert.ok(smoothedFirst.point.x > 0 && smoothedFirst.point.x < target.x);

  current = smoothedFirst.point;
  let settled = false;
  for (let i = 0; i < 60; i += 1) {
    const step = stepCursorPosition(current, target, 16.667, 0.25);
    current = step.point;
    if (step.settled) {
      settled = true;
      break;
    }
  }
  assert.equal(settled, true);
  assert.deepEqual(current, target);

  // Interactive target helper handles null/non-DOM targets and closest() matches safely
  assert.equal(isInteractiveCursorTarget(null), false);
  assert.equal(isInteractiveCursorTarget(undefined), false);
  assert.equal(isInteractiveCursorTarget('button'), false);
  assert.equal(isInteractiveCursorTarget({ closest: () => null }), false);
  assert.equal(isInteractiveCursorTarget({ closest: () => ({ tagName: 'A' }) }), true);

  // Native OS/browser cursor must remain visible (no cursor: none) and theme tokens must exist
  const globalCss = readFileSync(resolve(process.cwd(), 'src', 'styles', 'global.css'), 'utf8');
  assert.equal(
    /cursor\s*:\s*none/i.test(globalCss),
    false,
    'global.css must never hide the native browser cursor',
  );

  const tokensCss = readFileSync(resolve(process.cwd(), 'src', 'styles', 'tokens.css'), 'utf8');
  assert.ok(tokensCss.includes('--cursor-ring-color:'));
  assert.ok(tokensCss.includes('--cursor-ring-hover-color:'));
  assert.ok(tokensCss.includes('--cursor-ring-hover-bg:'));
});
