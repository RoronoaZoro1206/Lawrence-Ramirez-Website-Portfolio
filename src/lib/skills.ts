import type { Project } from '../data/portfolio.ts';

function matchesSingleTerm(project: Project, term: string): boolean {
  const normalized = term.toLowerCase().trim();
  if (!normalized) return false;

  if (normalized === 'git' || normalized === 'github') {
    return (
      project.sourceUrl?.toLowerCase().includes('github.com') === true ||
      project.url?.toLowerCase().includes('github.com') === true
    );
  }

  const variants = new Set<string>([normalized]);
  if (normalized.endsWith('s') && normalized.length > 4) {
    variants.add(normalized.slice(0, -1));
  }
  if (normalized.includes('biometric sdk')) {
    variants.add('biometric');
    variants.add('sdk');
  }

  for (const variant of variants) {
    const matcher =
      variant.length <= 3
        ? (text: string) =>
            new RegExp(`(^|[^a-z0-9#+.])(${variant.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})($|[^a-z0-9])`, 'i').test(
              text,
            )
        : (text: string) => text.toLowerCase().includes(variant);

    if (matcher(project.title)) return true;
    if (matcher(project.description)) return true;
    if (matcher(project.category)) return true;
    if (project.technologies.some(matcher)) return true;
    if (project.highlights?.some(matcher)) return true;
  }

  return false;
}

/**
 * Matches a portfolio project against either a free-text search query or a grouped pill tag
 * (such as "Python, FastAPI" or "REST APIs & Biometric SDKs").
 */
export function matchesProjectQuery(project: Project, query: string): boolean {
  const trimmed = query.trim();
  if (!trimmed) return true;

  if (matchesSingleTerm(project, trimmed)) {
    return true;
  }

  if (/[,&]/.test(trimmed)) {
    const terms = trimmed
      .split(/[,&]/)
      .map((part) => part.trim())
      .filter(Boolean);
    return terms.some((term) => matchesSingleTerm(project, term));
  }

  return false;
}

/**
 * Checks whether at least one project matches a curated skill pill for click-to-filter navigation.
 */
export function canFilterProjectsBySkill(projects: readonly Project[], skill: string): boolean {
  return projects.some((project) => matchesProjectQuery(project, skill));
}
