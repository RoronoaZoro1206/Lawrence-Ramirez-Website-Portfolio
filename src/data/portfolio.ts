export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  artwork: 'interface' | 'structure' | 'systems';
  placeholder: boolean;
  url?: string;
  sourceUrl?: string;
};

// Replace these clearly labeled content slots with your own details.
// Never store secrets here: all frontend content is public after deployment.
export const profile = {
  name: '[Your name]',
  focus: '[Your programming focus]',
  introduction:
    '[A short introduction to who you are, what you build, and the problems you enjoy solving.]',
  about:
    '[Share your background, what drew you to programming, and the way you approach your work.]',
  approach:
    '[Add a little about your interests, your working style, or what you’re learning next.]',
  contact:
    '[Add a personal invitation to connect about projects, opportunities, or a shared interest in technology.]',
  email: undefined as string | undefined,
  socialLinks: [] as { label: string; url: string }[],
};

export const projects: Project[] = [
  {
    id: 'project-01',
    title: '[Featured project title]',
    description:
      '[Introduce the problem, your contribution, and what makes this project worth exploring.]',
    category: '[Project category]',
    technologies: ['[Technology]', '[Framework]', '[Tool]'],
    artwork: 'interface',
    placeholder: true,
  },
  {
    id: 'project-02',
    title: '[Second project title]',
    description: '[A short description of the idea and your approach.]',
    category: '[Project category]',
    technologies: ['[Technology]', '[Tool]'],
    artwork: 'structure',
    placeholder: true,
  },
  {
    id: 'project-03',
    title: '[Third project title]',
    description: '[A short description of what you built and learned.]',
    category: '[Project category]',
    technologies: ['[Technology]', '[Tool]'],
    artwork: 'systems',
    placeholder: true,
  },
];

export const skillGroups = [
  { label: 'Languages', items: ['[Language]', '[Language]'] },
  { label: 'Frameworks & libraries', items: ['[Framework]', '[Library]'] },
  { label: 'Tools & workflow', items: ['[Tool]', '[Tool]'] },
];
