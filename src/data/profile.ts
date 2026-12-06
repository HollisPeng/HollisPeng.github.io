export const profile = {
  name: 'Hollis Peng',
  statement: 'Computer Science student at CUHK, interested in generative AI.',
  status: 'Studying energy-based models and variational methods',
  description:
    'Personal website of Hollis Peng, a Computer Science student at CUHK interested in generative AI and currently studying energy-based models and variational methods.',
  email: 'hmhollispeng@gmail.com',
  github: 'https://github.com/HollisPeng',
  source: 'https://github.com/HollisPeng/HollisPeng.github.io',
  about:
    'I study Computer Science at The Chinese University of Hong Kong. My interest is in generative AI, and I am currently studying energy-based models and variational methods. This site records some of the things I am working on.',
  college: 'United College, The Chinese University of Hong Kong',
  currently: [
    'Studying generative AI through energy-based models and variational methods.',
    'Building and refining personal projects.',
    'Learning Python, Java, probability, and discrete mathematics.',
  ],
};

export const navigation = [
  { label: 'Models', href: '/models' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'GitHub', href: profile.github },
  { label: 'Email', href: `mailto:${profile.email}` },
];

// Ordered by relevance to research on energy-based models and variational methods,
// with skills still being learned placed after established ones.
export type Skill = { name: string; learning?: boolean };
export type SkillAccent = 'blue' | 'green' | 'yellow' | 'red';

export const skills: {
  category: string;
  accent: SkillAccent;
  items: Skill[];
}[] = [
  {
    category: 'Mathematics',
    accent: 'blue',
    items: [
      { name: 'Calculus' },
      { name: 'Linear Algebra' },
      { name: 'Probability', learning: true },
      { name: 'Discrete Mathematics', learning: true },
    ],
  },
  {
    category: 'Programming',
    accent: 'green',
    items: [
      { name: 'C' },
      { name: 'Python', learning: true },
      { name: 'Java', learning: true },
    ],
  },
  {
    category: 'Tools',
    accent: 'yellow',
    items: [{ name: 'Linux' }, { name: 'Git' }, { name: 'GitHub' }],
  },
  {
    category: 'Generative AI',
    accent: 'red',
    items: [
      { name: 'Energy-Based Models', learning: true },
      { name: 'Variational Methods', learning: true },
    ],
  },
];
