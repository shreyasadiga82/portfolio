import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import { PROFILE } from '../src/data/profile.js';
import { EDUCATION_LIST } from '../src/data/education.js';
import { SKILL_GROUPS } from '../src/data/skills.js';
import { RESUME_HACKATHONS } from '../src/data/hackathons.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const customResumePath = path.join(publicDir, 'resume-custom.pdf');
const outputResumePath = path.join(publicDir, 'resume.pdf');

const COLORS = {
  dark: '#111110',
  accent: '#1a56db',
  lime: '#d2ff00',
  body: '#222220',
  muted: '#555549',
  rule: '#d2cec6',
};

const RESUME_PROJECTS = [
  {
    title: 'LapLink: Private Remote Laptop Access',
    stack: 'GStreamer, WebRTC, NVENC',
    repoLabel: 'github.com/shreyasadiga82/laplink',
    repoUrl: 'https://github.com/shreyasadiga82/laplink',
    bullets: [
      'Custom-built system to control a laptop remotely from a phone or tablet over mobile data, with no third-party remote-desktop or VPN software.',
      'Low-latency, high-FPS screen streaming using WebRTC with GPU-accelerated H.264 encoding (NVIDIA NVENC) via GStreamer; private, works only on the owner’s devices.',
    ],
  },
  {
    title: 'GeM Bid Compliance Verification Platform (SIH 2026, PS 26100)',
    stack: 'FastAPI, React, TypeScript',
    repoLabel: 'github.com/shreyasadiga82/sih26100',
    repoUrl: 'https://github.com/shreyasadiga82/sih26100',
    bullets: [
      'Team of 6 building an AI-powered platform to verify procurement bids for the Ministry of Petroleum & Natural Gas.',
      'Owned EPFO and ESIC verification; prototype has 5 role-based access levels and a decoupled verification portal using time-bound tokens.',
    ],
  },
  {
    title: 'CampusShare: Fair Campus Resource Sharing',
    stack: 'Next.js, Supabase',
    repoLabel: 'github.com/shreyasadiga82/campus-marketplace',
    repoUrl: 'https://github.com/shreyasadiga82/campus-marketplace',
    bullets: [
      'Designed and built the AI/ML layer for a platform that allocates makerspace and media equipment fairly via credits, priority rules, waitlists and approvals.',
      'Working on role-specific dashboards (student, coordinator, admin) and QR-based check-in.',
    ],
  },
  {
    title: 'ResQTron: AI Emergency Ambulance Response Platform',
    stack: "Vishwakarma'26",
    repoLabel: 'github.com/shreyasadiga82/ResQtron',
    repoUrl: 'https://github.com/shreyasadiga82/ResQtron',
    liveLabel: 'resqtron.surge.sh',
    liveUrl: 'https://resqtron.surge.sh',
    bullets: [
      'Built and deployed a live emergency-response platform (resqtron.surge.sh); produced the pitch deck and project write-ups.',
    ],
  },
  {
    title: 'Smart Face Recognition Attendance System',
    stack: 'Raspberry Pi, OpenCV, SQLite',
    repoLabel: 'github.com/shreyasadiga82/smart_attendance',
    repoUrl: 'https://github.com/shreyasadiga82/smart_attendance',
    bullets: [
      'Built a mobile-friendly PWA with face recognition, plus Raspberry Pi hardware integration and WhatsApp/email notifications.',
    ],
  },
  {
    title: 'Subscription Management System (Brightloop brief)',
    stack: 'Next.js, Supabase',
    repoLabel: 'github.com/Sreeelakshmi/Brightloop',
    repoUrl: 'https://github.com/Sreeelakshmi/Brightloop',
    bullets: [
      'Billing Lead and QA on a 4-person team: invoices, taxes, discounts, payments and recurring billing, with automated tests for financial calculations.',
    ],
  },
  {
    title: 'AstraAI: Offline Voice Assistant',
    stack: 'Python, Ollama',
    bullets: ['Built a voice AI backend with local LLM inference and tool-call handling.'],
  },
  {
    title: 'NebulaRelay: Drift Core, 2D Space Courier Game',
    stack: 'Unity 6, C#, URP 2D',
    repoLabel: 'github.com/shreyasadiga82/NebulaRelay',
    repoUrl: 'https://github.com/shreyasadiga82/NebulaRelay',
    bullets: [
      'Built a zero-gravity 2D courier game in Unity 6 with checkpoint gates, asteroid hazards and soft-docking.',
      '10 sectors, 40 missions, 4 difficulty modes; automated test suite (48/48 passing).',
    ],
  },
];

function drawHeading(doc, title, x, width) {
  doc
    .font('Helvetica-Bold')
    .fontSize(9)
    .fillColor(COLORS.dark)
    .text(title.toUpperCase(), x, doc.y, { width, characterSpacing: 0.7 });
  const ruleY = doc.y + 1.5;
  doc
    .moveTo(x, ruleY)
    .lineTo(x + width, ruleY)
    .lineWidth(0.75)
    .strokeColor(COLORS.rule)
    .stroke();
  doc.y = ruleY + 4;
}

async function generatePdf() {
  fs.mkdirSync(publicDir, { recursive: true });

  if (fs.existsSync(customResumePath)) {
    fs.copyFileSync(customResumePath, outputResumePath);
    console.log('[generate-resume] Using custom public/resume-custom.pdf -> public/resume.pdf');
    return;
  }

  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 24, bottom: 20, left: 28, right: 28 },
    info: {
      Title: `${PROFILE.name} — Resume`,
      Author: PROFILE.name,
      Subject: PROFILE.resumeHeadline,
    },
  });

  const stream = fs.createWriteStream(outputResumePath);
  doc.pipe(stream);

  const pageWidth = doc.page.width; // 595.28
  const leftMargin = 28;
  const contentWidth = pageWidth - leftMargin * 2; // 539.28

  // Header (NO phone number — Email, Bangalore, LinkedIn, GitHub, Portfolio only)
  doc
    .font('Helvetica-Bold')
    .fontSize(20)
    .fillColor(COLORS.dark)
    .text(PROFILE.name.toUpperCase(), leftMargin, 22, { width: contentWidth });

  doc
    .font('Helvetica-Bold')
    .fontSize(9.5)
    .fillColor(COLORS.accent)
    .text(PROFILE.resumeHeadline, leftMargin, 44, { width: contentWidth });

  const headerLinks = [
    { text: PROFILE.email, url: `mailto:${PROFILE.email}` },
    { text: PROFILE.location, url: null },
    { text: 'LinkedIn', url: PROFILE.linkedinUrl },
    { text: 'GitHub', url: PROFILE.githubUrl },
    { text: 'Portfolio', url: PROFILE.siteUrl },
  ];

  let hx = leftMargin;
  const hy = 58;
  doc.font('Helvetica').fontSize(8);
  headerLinks.forEach((item, idx) => {
    const w = doc.widthOfString(item.text);
    doc.fillColor(item.url ? COLORS.accent : COLORS.body).text(item.text, hx, hy, {
      link: item.url || undefined,
      underline: false,
    });
    hx += w;
    if (idx < headerLinks.length - 1) {
      const sep = '  |  ';
      doc.fillColor(COLORS.muted).text(sep, hx, hy);
      hx += doc.widthOfString(sep);
    }
  });

  // Two-column grid below header
  const colGap = 16;
  const leftColX = leftMargin;
  const leftColW = 328;
  const rightColX = leftMargin + leftColW + colGap;
  const rightColW = contentWidth - leftColW - colGap;
  const startY = 76;

  // LEFT COLUMN: Summary + Projects
  doc.y = startY;
  drawHeading(doc, 'Summary', leftColX, leftColW);
  doc
    .font('Helvetica')
    .fontSize(7.8)
    .fillColor(COLORS.body)
    .text(PROFILE.summary, leftColX, doc.y, { width: leftColW, lineGap: 1.2 });
  doc.moveDown(0.35);

  drawHeading(doc, 'Projects', leftColX, leftColW);
  for (const proj of RESUME_PROJECTS) {
    doc
      .font('Helvetica-Bold')
      .fontSize(8.2)
      .fillColor(COLORS.dark)
      .text(proj.title, leftColX, doc.y, { width: leftColW });

    if (proj.stack) {
      doc
        .font('Helvetica-Bold')
        .fontSize(7.4)
        .fillColor(COLORS.accent)
        .text(proj.stack, leftColX, doc.y + 0.5, { width: leftColW });
    }

    if (proj.repoLabel) {
      const linkY = doc.y + 0.5;
      const prefix = 'Repo: ';
      doc.font('Helvetica').fontSize(7.3).fillColor(COLORS.body).text(prefix, leftColX, linkY);
      const prefixW = doc.widthOfString(prefix);
      const repoW = doc.widthOfString(proj.repoLabel);
      doc
        .fillColor(COLORS.accent)
        .text(proj.repoLabel, leftColX + prefixW, linkY, { link: proj.repoUrl });
      if (proj.liveLabel) {
        const mid = '  |  Live: ';
        const midW = doc.widthOfString(mid);
        doc.fillColor(COLORS.body).text(mid, leftColX + prefixW + repoW, linkY);
        doc
          .fillColor(COLORS.accent)
          .text(proj.liveLabel, leftColX + prefixW + repoW + midW, linkY, {
            link: proj.liveUrl,
          });
      }
      doc.y = linkY + 9.5;
    }

    for (const bullet of proj.bullets) {
      doc
        .font('Helvetica')
        .fontSize(7.35)
        .fillColor(COLORS.body)
        .text(`• ${bullet}`, leftColX + 4, doc.y + 0.5, {
          width: leftColW - 4,
          lineGap: 0.9,
        });
    }
    doc.moveDown(0.28);
  }

  // RIGHT COLUMN: Education + Technical Skills + Hackathons
  doc.y = startY;
  drawHeading(doc, 'Education', rightColX, rightColW);
  for (const edu of EDUCATION_LIST) {
    doc
      .font('Helvetica-Bold')
      .fontSize(8.1)
      .fillColor(COLORS.dark)
      .text(edu.degree, rightColX, doc.y, { width: rightColW });
    doc
      .font('Helvetica-Bold')
      .fontSize(7.5)
      .fillColor(COLORS.accent)
      .text(edu.institution, rightColX, doc.y + 0.5, { width: rightColW });
    const locLine = [edu.year, edu.location].filter(Boolean).join(' | ');
    if (locLine) {
      doc
        .font('Helvetica')
        .fontSize(7.3)
        .fillColor(COLORS.muted)
        .text(locLine, rightColX, doc.y + 0.5, { width: rightColW });
    }
    if (edu.grade) {
      doc
        .font('Helvetica-Bold')
        .fontSize(7.5)
        .fillColor(COLORS.dark)
        .text(edu.grade, rightColX, doc.y + 0.5, { width: rightColW });
    }
    doc.moveDown(0.32);
  }

  drawHeading(doc, 'Technical Skills', rightColX, rightColW);
  for (const group of SKILL_GROUPS) {
    doc
      .font('Helvetica-Bold')
      .fontSize(7.8)
      .fillColor(COLORS.dark)
      .text(group.category, rightColX, doc.y, { width: rightColW });
    const names = group.items.map((i) => i.name.replace(/\s*&\s*/g, ', ')).join(', ');
    doc
      .font('Helvetica')
      .fontSize(7.35)
      .fillColor(COLORS.body)
      .text(names, rightColX, doc.y + 0.5, { width: rightColW, lineGap: 0.9 });
    doc.moveDown(0.25);
  }

  drawHeading(doc, 'Hackathons', rightColX, rightColW);
  for (const h of RESUME_HACKATHONS) {
    doc
      .font('Helvetica')
      .fontSize(7.45)
      .fillColor(COLORS.body)
      .text(`• ${h}`, rightColX + 2, doc.y + 0.5, { width: rightColW - 2, lineGap: 1 });
    doc.moveDown(0.15);
  }

  const pageCount = doc.bufferedPageRange().count;
  doc.end();

  await new Promise((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });

  const stats = fs.statSync(outputResumePath);
  console.log(
    `[generate-resume] Generated public/resume.pdf (${stats.size} bytes, ${pageCount} page${pageCount > 1 ? 's' : ''}, ${RESUME_PROJECTS.length} projects, ${RESUME_HACKATHONS.length} hackathons)`
  );
  if (pageCount > 1) {
    throw new Error(`Expected 1-page resume PDF, got ${pageCount} pages`);
  }
}

generatePdf().catch((err) => {
  console.error('[generate-resume] Failed:', err);
  process.exit(1);
});
