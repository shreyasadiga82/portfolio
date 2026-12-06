// TODO(shreyas): Add public/resume.pdf when ready; the UI detects it automatically at build time.
// TODO(shreyas): Add a distinct alternate portrait photo if you want the Hero image to swap on hover/tap.

export const PROFILE = {
  name: 'Shreyas Adiga',
  shortMark: 'SA',
  handle: 'SA82',
  degree: 'B.Tech in AI / ML',
  university: 'M.S. Ramaiah University of Applied Sciences',
  universityShort: 'MSRUAS Bangalore',
  batch: '2025–2029',
  location: 'Bangalore, India',
  availability: 'Open to AI/ML & Full-stack internships',
  email: 'shreyasadiga82@gmail.com',
  phone: '+91 90195 62089',
  phoneHref: 'tel:+919019562089',
  githubUsername: 'shreyasadiga82',
  githubUrl: 'https://github.com/shreyasadiga82',
  linkedinUrl: 'https://linkedin.com/in/shreyas-adiga-2b5345384',
  siteUrl: 'https://shreyasadiga82.netlify.app',
  resumeUrl: '/resume.pdf',
  hasResume: typeof __HAS_RESUME__ !== 'undefined' ? __HAS_RESUME__ : false,
  heroAltPortrait: null, // TODO(shreyas): Optional alternate portrait path in /public
  birthdayMMDD: '05-15', // TODO(shreyas): set real MM-DD
};
