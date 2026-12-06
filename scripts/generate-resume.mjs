import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import { PROFILE } from '../src/data/profile.js';
import { EDUCATION_LIST } from '../src/data/education.js';
import { SKILL_GROUPS } from '../src/data/skills.js';
import { HACKATHONS } from '../src/data/hackathons.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const customResumePath = path.join(publicDir, 'resume-custom.pdf');
const outputResumePath = path.join(publicDir, 'resume.pdf');
const snapshotPath = path.join(rootDir, 'src/data/generated/repos.json');

const COLORS = {
  dark: '#1a1a18',
  lime: '#d2ff00',
  cream: '#e8e4df',
  body: '#2b2b26',
  muted: '#555549',
  rule: '#d2cec6',
};

function truncateText(text = '', max = 145) {
  const clean = String(text).replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

function drawSectionHeading(doc, title, x, width) {
  doc.moveDown(0.35);
  const y = doc.y;
  doc
    .font('Helvetica-Bold')
    .fontSize(9.5)
    .fillColor(COLORS.dark)
    .text(title.toUpperCase(), x, y, { width, characterSpacing: 1.1 });
  const ruleY = doc.y + 2;
  doc
    .moveTo(x, ruleY)
    .lineTo(x + width, ruleY)
    .lineWidth(1)
    .strokeColor(COLORS.dark)
    .stroke();
  doc
    .moveTo(x, ruleY)
    .lineTo(x + 42, ruleY)
    .lineWidth(2)
    .strokeColor('#829e00')
    .stroke();
  doc.y = ruleY + 6;
}

async function generatePdf() {
  fs.mkdirSync(publicDir, { recursive: true });

  if (fs.existsSync(customResumePath)) {
    fs.copyFileSync(customResumePath, outputResumePath);
    console.log('[generate-resume] Using custom public/resume-custom.pdf -> public/resume.pdf');
    return;
  }

  const snapshot = fs.existsSync(snapshotPath)
    ? JSON.parse(fs.readFileSync(snapshotPath, 'utf8'))
    : { repos: [] };

  const topProjects = (snapshot.repos || []).slice(0, 5);
  const completedHackathons = HACKATHONS.filter(
    (h) => h.draft !== true && h.title && h.project
  );

  const doc = new PDFDocument({
    size: 'A4',
    margins: { top: 0, bottom: 24, left: 36, right: 36 },
    info: {
      Title: `${PROFILE.name} — Resume`,
      Author: PROFILE.name,
      Subject: 'AI/ML & Full-Stack Internships',
    },
  });

  const stream = fs.createWriteStream(outputResumePath);
  doc.pipe(stream);

  const pageWidth = doc.page.width; // 595.28
  const contentX = 36;
  const contentW = pageWidth - contentX * 2;

  // Header Banner
  const headerH = 92;
  doc.rect(0, 0, pageWidth, headerH).fill(COLORS.dark);
  doc.rect(0, 0, pageWidth, 5).fill(COLORS.lime);

  doc
    .font('Helvetica-Bold')
    .fontSize(22)
    .fillColor('#ffffff')
    .text(PROFILE.name.toUpperCase(), contentX, 18, { width: contentW });

  doc
    .font('Helvetica-Bold')
    .fontSize(10.5)
    .fillColor(COLORS.lime)
    .text('AI/ML & Full-stack', contentX, 44, { width: contentW });

  // Contact links row in header
  const links = [
    { label: 'github.com/shreyasadiga82', url: PROFILE.githubUrl },
    { label: 'linkedin.com/in/shreyas-adiga', url: PROFILE.linkedinUrl },
    { label: PROFILE.email, url: `mailto:${PROFILE.email}` },
    { label: 'shreyasadiga82.netlify.app', url: PROFILE.siteUrl },
  ];

  let linkX = contentX;
  const linkY = 64;
  doc.font('Helvetica').fontSize(8.5);
  links.forEach((item, idx) => {
    const label = idx < links.length - 1 ? `${item.label}   |   ` : item.label;
    const textW = doc.widthOfString(item.label);
    doc.fillColor(COLORS.cream).text(item.label, linkX, linkY, {
      link: item.url,
      underline: false,
      continued: false,
    });
    if (idx < links.length - 1) {
      doc.fillColor('#8a8a7a').text('  |  ', linkX + textW, linkY);
      linkX += textW + doc.widthOfString('  |  ');
    } else {
      linkX += textW;
    }
    void label;
  });

  doc.y = headerH + 12;

  // EDUCATION
  if (EDUCATION_LIST.length > 0) {
    drawSectionHeading(doc, 'Education', contentX, contentW);
    for (const edu of EDUCATION_LIST) {
      const rowY = doc.y;
      doc
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .fillColor(COLORS.dark)
        .text(edu.degree, contentX, rowY, { width: contentW - 110 });
      doc
        .font('Helvetica-Bold')
        .fontSize(8.5)
        .fillColor(COLORS.muted)
        .text(edu.year, contentX + contentW - 105, rowY, { width: 105, align: 'right' });
      doc
        .font('Helvetica')
        .fontSize(8.8)
        .fillColor(COLORS.body)
        .text(edu.institution, contentX, doc.y + 1, { width: contentW });
      doc.moveDown(0.3);
    }
  }

  // SKILLS
  if (SKILL_GROUPS.length > 0) {
    drawSectionHeading(doc, 'Technical Skills', contentX, contentW);
    for (const group of SKILL_GROUPS) {
      const itemsText = group.items.map((i) => i.name).join(', ');
      doc
        .font('Helvetica-Bold')
        .fontSize(8.8)
        .fillColor(COLORS.dark)
        .text(`${group.category}: `, contentX, doc.y, { continued: true, width: contentW })
        .font('Helvetica')
        .fillColor(COLORS.body)
        .text(itemsText);
      doc.moveDown(0.18);
    }
  }

  // PROJECTS
  if (topProjects.length > 0) {
    drawSectionHeading(doc, 'Selected Projects (Synced from GitHub)', contentX, contentW);
    for (const proj of topProjects) {
      const techList = Object.keys(proj.languages || {}).slice(0, 4);
      const headerY = doc.y;

      doc
        .font('Helvetica-Bold')
        .fontSize(9.5)
        .fillColor(COLORS.dark)
        .text(proj.title, contentX, headerY, { width: contentW - 170 });

      if (proj.url) {
        const shortUrl = proj.url.replace(/^https?:\/\//, '');
        doc
          .font('Helvetica')
          .fontSize(8)
          .fillColor(COLORS.muted)
          .text(shortUrl, contentX + contentW - 165, headerY + 1, {
            width: 165,
            align: 'right',
            link: proj.url,
          });
      }

      if (proj.description) {
        doc
          .font('Helvetica')
          .fontSize(8.6)
          .fillColor(COLORS.body)
          .text(truncateText(proj.description, 155), contentX, doc.y + 1, { width: contentW });
      }

      if (techList.length > 0) {
        doc
          .font('Helvetica-Oblique')
          .fontSize(8)
          .fillColor(COLORS.muted)
          .text(`Stack: ${techList.join(', ')}`, contentX, doc.y + 1, { width: contentW });
      }

      doc.moveDown(0.32);
    }
  }

  // HACKATHONS & EVENTS
  if (completedHackathons.length > 0) {
    drawSectionHeading(doc, 'Hackathons & Events', contentX, contentW);
    for (const h of completedHackathons) {
      const rowY = doc.y;
      doc
        .font('Helvetica-Bold')
        .fontSize(9.2)
        .fillColor(COLORS.dark)
        .text(h.title, contentX, rowY, { width: contentW - 110 });
      if (h.date) {
        doc
          .font('Helvetica-Bold')
          .fontSize(8.2)
          .fillColor(COLORS.muted)
          .text(h.date, contentX + contentW - 105, rowY + 1, { width: 105, align: 'right' });
      }
      const subParts = [h.venue, h.team].filter(Boolean).join(' · ');
      if (subParts) {
        doc
          .font('Helvetica')
          .fontSize(8.3)
          .fillColor(COLORS.muted)
          .text(subParts, contentX, doc.y + 1, { width: contentW });
      }
      doc
        .font('Helvetica')
        .fontSize(8.6)
        .fillColor(COLORS.body)
        .text(`${h.project}${h.stack ? ` (${h.stack})` : ''}`, contentX, doc.y + 1, {
          width: contentW,
        });
      doc.moveDown(0.28);
    }
  }

  const pageCount = doc.bufferedPageRange().count;
  doc.end();

  await new Promise((resolve, reject) => {
    stream.on('finish', resolve);
    stream.on('error', reject);
  });

  const stats = fs.statSync(outputResumePath);
  console.log(
    `[generate-resume] Generated public/resume.pdf (${stats.size} bytes, ${pageCount} page${pageCount > 1 ? 's' : ''}, ${topProjects.length} projects, ${completedHackathons.length} hackathons)`
  );
}

generatePdf().catch((err) => {
  console.error('[generate-resume] Failed:', err);
  process.exit(1);
});
