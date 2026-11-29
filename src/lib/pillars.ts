import type { IconName } from '../components/Icon';

export type PillarCategory = 'language' | 'framework' | 'database' | 'concept';

export interface PillarInfo {
  category: PillarCategory;
  label: string;
  shortLabel: string;
  icon: IconName;
}

export const PILLAR_DEFINITIONS: Record<PillarCategory, { label: string; icon: IconName }> = {
  language: { label: 'Programming Languages', icon: 'terminal' },
  framework: { label: 'Frameworks & Libraries', icon: 'layers' },
  database: { label: 'Databases', icon: 'database' },
  concept: { label: 'Methodologies & Concepts', icon: 'cpu' },
};

export function getPillar(tag: string): PillarInfo {
  const t = tag.toLowerCase().trim();

  // 1. Programming Languages
  if (
    [
      'typescript',
      'javascript',
      'python',
      'c#',
      'php',
      'sql',
      'c++ (arduino)',
      'c++',
      'arduino',
      'html5',
      'css3',
    ].includes(t)
  ) {
    return {
      category: 'language',
      label: 'Programming Language',
      shortLabel: 'Language',
      icon: 'terminal',
    };
  }

  // 3. Databases
  if (['postgresql', 'sqlite', 'mysql'].includes(t)) {
    return {
      category: 'database',
      label: 'Database',
      shortLabel: 'Database',
      icon: 'database',
    };
  }

  // 4. Methodologies & Concepts
  if (
    [
      'computer vision',
      'iot telemetry',
      'iot & hardware telemetry',
      'biometrics',
      'biometric identification',
      'factory & singleton patterns',
      'rest api architecture',
      'rbac',
      'role-based access control (rbac)',
      'repository & service pattern',
      'stored procedures & triggers',
      'real-time websockets',
      'websockets',
      'geospatial mapping (gis)',
      'oauth 2.0 & session security',
      'web crypto api (aes-gcm)',
      'content security policy (csp)',
      'wcag 2.1 aa',
      'web accessibility (wcag 2.1 aa)',
      'owasp security',
      'owasp security hardening',
      'data visualization',
      'design systems',
    ].includes(t)
  ) {
    return {
      category: 'concept',
      label: 'Methodology & Concept',
      shortLabel: 'Concept',
      icon: 'cpu',
    };
  }

  // 2. Frameworks & Libraries (Default for recognized tools & libraries)
  return {
    category: 'framework',
    label: 'Framework & Library',
    shortLabel: 'Framework',
    icon: 'layers',
  };
}
