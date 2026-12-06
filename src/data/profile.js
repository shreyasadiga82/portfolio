// Personal profile data (single source of truth for site & resume generator).

export const PROFILE = {
  name: 'Shreyas Adiga',
  shortMark: 'SA',
  handle: 'SA82',
  roleTitle: 'AI/ML & Full-Stack Student Developer',
  resumeHeadline: 'AI/ML Undergraduate | Full-Stack Developer | Hardware-Software Builder',
  summary:
    "AI/ML undergraduate who ships end to end: AI-powered products, full-stack web apps and hardware-software prototypes. Hackathon builder (Smart India Hackathon, Vishwakarma'26) comfortable across Python, TypeScript/JavaScript, Next.js, local LLM inference and embedded devices.",
  degree: 'B.Tech in AI / ML',
  university: 'M.S. Ramaiah University of Applied Sciences',
  universityShort: 'MSRUAS Bangalore',
  batch: '2025–2029',
  location: 'Bangalore, India',
  availability: 'Open to AI/ML & Full-stack internships',
  email: 'shreyasadiga82@gmail.com',
  gmailComposeUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=shreyasadiga82@gmail.com',
  phone: '+91 90195 62089',
  phoneHref: 'tel:+919019562089',
  githubUsername: 'shreyasadiga82',
  githubUrl: 'https://github.com/shreyasadiga82',
  linkedinUrl: 'https://linkedin.com/in/shreyas-adiga-2b5345384',
  siteUrl: 'https://shreyasadiga82.netlify.app',
  resumeUrl: '/resume.pdf',
  resumeDownloadName: 'Shreyas-Adiga-Resume.pdf',
  heroAltPortrait: null, // TODO(shreyas): Optional alternate portrait path in /public
  birthdayMMDD: '05-15', // TODO(shreyas): set real MM-DD
};

export function getGmailComposeUrl({ subject = '', body = '' } = {}) {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: PROFILE.email,
  });
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}
