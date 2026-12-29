export const SITE = {
  name: 'Malja.dev',
  title: 'Blog on engineering, remote work & building BeZoned',
  description:
    'Thoughts on software engineering, AI, technical leadership and remote work - sharing real-world lessons, trade-offs and experiments from building and shipping products.',
  about: [
    'Notes from building software in the real world. I write about engineering decisions, architecture, AI and automation, leadership, remote work, and the messy trade-offs behind shipping products.',
    'Expect lessons from things that worked, things that didn’t, and problems I’m still figuring out.',
  ],
};

export const AUTHOR = {
  name: 'Jan Malčák',
  role: 'Software engineer @ BeZoned.com',
  twitter: '@JMalcak',
  bio: [
    "I've worked remotely for most of my software engineering career. It opened up a whole new world to me. I was able to build my own office, cut out the commute, avoid distractions, and... wear the same shirt for a week. :)",
    "Of course, there are downsides, but to me, remote work makes sense for both companies and employees. I've always aimed to build remote-first teams because I believe it leads to better documentation, smoother processes, and fewer bottlenecks. But there's always been one thing missing: that sense of belonging, of truly feeling like part of a team.",
    'So when I got the chance to help BeZoned build the best online office for remote teams, it was a dream come true. Not only did the idea immediately click with me, but I was also getting to scratch my own itch.',
  ],
  links: [
    { label: 'Twitter', url: 'https://twitter.com/JMalcak' },
    { label: 'GitHub', url: 'https://github.com/malja' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/jan-malcak' },
    { label: 'Hashnode', url: 'https://hashnode.com/@malja' },
  ],
};

/** Key = URL slug: /series/<key> */
export const SERIES: Record<string, { name: string; description: string[] }> = {
  ai: { name: 'AI', description: [] },
  bezoned: {
    name: 'BeZoned',
    description: [
      'Behind the scenes of building BeZoned: architecture, Microsoft Teams and Graph, product trade-offs, technical constraints, experiments, failures, and lessons from shipping.',
      'Along the way, I explore remote work, distributed teams, communication, digital presence, and the systems that make online collaboration actually work.',
    ],
  },
};

/** Tags whose URL differs from their name, inherited from Hashnode. */
const TAG_SLUGS: Record<string, string> = {
  chrome: 'chrome-cj73auo4o0012c3wted1yb7a1',
};
export const tagUrl = (tag: string) => `/tag/${TAG_SLUGS[tag] ?? tag}`;
