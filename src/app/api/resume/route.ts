import { NextResponse } from 'next/server';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import { profile } from '@/data/profile';

export async function GET() {
  const pdfDoc = await PDFDocument.create();
  let page = pdfDoc.addPage([595.28, 841.89]); // A4

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const margin = 46;
  const maxWidth = 595.28 - margin * 2;
  let y = 795;

  const dark = rgb(0.06, 0.09, 0.16);
  const muted = rgb(0.32, 0.39, 0.48);
  const accent = rgb(0.02, 0.52, 0.78);
  const lineCol = rgb(0.84, 0.88, 0.93);

  const ensureSpace = (needed: number) => {
    if (y - needed < 50) {
      page = pdfDoc.addPage([595.28, 841.89]);
      y = 795;
    }
  };

  const drawWrappedText = (
    text: string,
    size: number,
    font = fontRegular,
    color = dark,
    indent = 0,
    lineGap = 4
  ) => {
    const words = text.split(' ');
    let line = '';
    const available = maxWidth - indent;
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(test, size) > available) {
        ensureSpace(size + lineGap);
        page.drawText(line, { x: margin + indent, y, size, font, color });
        y -= size + lineGap;
        line = word;
      } else {
        line = test;
      }
    }
    if (line) {
      ensureSpace(size + lineGap);
      page.drawText(line, { x: margin + indent, y, size, font, color });
      y -= size + lineGap;
    }
  };

  const drawSectionTitle = (title: string) => {
    ensureSpace(34);
    y -= 8;
    page.drawText(title.toUpperCase(), {
      x: margin,
      y,
      size: 10.5,
      font: fontBold,
      color: accent,
    });
    y -= 6;
    page.drawLine({
      start: { x: margin, y },
      end: { x: margin + maxWidth, y },
      thickness: 0.8,
      color: lineCol,
    });
    y -= 13;
  };

  // Header
  page.drawText(profile.fullName, { x: margin, y, size: 22, font: fontBold, color: dark });
  y -= 18;
  page.drawText(profile.headline, { x: margin, y, size: 11.5, font: fontBold, color: accent });
  y -= 15;
  page.drawText(
    `${profile.location}  |  ${profile.email}  |  ${profile.companyPhone}  |  zeonytechnologies.com`,
    { x: margin, y, size: 8.8, font: fontRegular, color: muted }
  );
  y -= 12;
  page.drawText(`LinkedIn: ${profile.linkedinUrl}`, {
    x: margin,
    y,
    size: 8.8,
    font: fontRegular,
    color: muted,
  });
  y -= 14;

  // Summary
  drawSectionTitle('Executive Profile');
  drawWrappedText(
    'Founder and Chief Technology Officer of Zeony Technologies. Full-stack software engineer, SaaS product architect, mobile application developer, AI/Computer Vision practitioner, and technical mentor. Experienced in turning business requirements into production software platforms, enterprise management systems, and practical training cohorts.',
    9.5
  );

  // Experience & Leadership
  drawSectionTitle('Leadership & Experience');
  drawWrappedText('Founder & Chief Technology Officer (CTO) — Zeony Technologies (Sep 2025 – Present)', 10, fontBold, dark);
  drawWrappedText(
    '• Lead technology strategy, full-stack architecture, database design, cloud deployment, client discovery, and product innovation across web, mobile, and SaaS systems.',
    9.2,
    fontRegular,
    dark,
    8
  );
  drawWrappedText(
    '• Architected proprietary software platforms: Drive Logs (Driving School Management), Campus Test (AI-Assisted Examination Suite), Netfra (Network Infrastructure & IT Asset Monitoring), and FWAPMS (Faculty Work Assessment & Progression Management System).',
    9.2,
    fontRegular,
    dark,
    8
  );
  drawWrappedText(
    '• Delivered client transformations including Wise Capital, Ramamoorthy Nursery, DDRR Clinic, Divya Driving School, PMC Tech, Joyson Enterprises, AUMM Cloths, and Happy Sunday Biriyani.',
    9.2,
    fontRegular,
    dark,
    8
  );
  drawWrappedText(
    '• Lead instructor and mentor guiding students and interns in Full-Stack Web Development, Generative AI, Digital Marketing, and real-world project engineering.',
    9.2,
    fontRegular,
    dark,
    8
  );
  y -= 4;
  drawWrappedText('Intern — Web Development, Make Vision, Krishnagiri', 10, fontBold, dark);
  drawWrappedText(
    '• Completed practical web development internship contributing to frontend and backend web application tasks.',
    9.2,
    fontRegular,
    dark,
    8
  );

  // Technical Ecosystem
  drawSectionTitle('Technical Skills Ecosystem');
  drawWrappedText('Frontend & 3D: HTML5, CSS3, JavaScript, TypeScript, React.js, Next.js, Tailwind CSS, Bootstrap, Three.js, React Three Fiber, GSAP, Framer Motion', 9.2);
  drawWrappedText('Backend & APIs: Node.js, Express.js, Python, Flask, FastAPI, REST APIs, Authentication, Role-Based Access Control (RBAC)', 9.2);
  drawWrappedText('Mobile: React Native, Expo, Cross-Platform iOS & Android Development, Mobile API Integration', 9.2);
  drawWrappedText('Databases: PostgreSQL, Supabase, MySQL, SQLite, Firebase, MongoDB, Data Modeling, SQL, Optimization', 9.2);
  drawWrappedText('Cloud & DevOps: AWS, Microsoft Azure, Cloudflare, Docker, CI/CD, Git & GitHub, Domain & DNS Management', 9.2);
  drawWrappedText('AI & ML: TensorFlow, OpenCV, CNN, Computer Vision, Generative AI, LLM Integration, Prompt Engineering, RAG', 9.2);

  // Selected Personal Engineering Projects
  drawSectionTitle('Selected Personal AI & Engineering Projects');
  drawWrappedText('• Cotton Disease Detection Using AI (Python, TensorFlow, OpenCV, Flask, SQLite): Real-time 6-class cotton leaf pathology classifier (Aphids, Army Worm, Bacterial Blight, Healthy, Powdery Mildew, Target Spot) with treatment guidance dashboard.', 9.2);
  drawWrappedText('• Sign Language Recognition System (Python, TensorFlow, OpenCV, CNN, Flask): Real-time gesture classifier recognizing 36 alphanumeric classes (0–9, A–Z).', 9.2);
  drawWrappedText('• Additional Systems: FWAPMS, Breast Cancer Detection (CBIS-DDSM), Agriculture AI & IoT System, Hotel Room Management App, AI Flaky Test Detective, QR Code Generator & Scanner.', 9.2);

  // Education & Achievements
  drawSectionTitle('Education & Verified Achievements');
  drawWrappedText(
    `${profile.education.degree} — ${profile.education.institution} (${profile.education.period}) | Academic CGPA: ${profile.education.cgpa}`,
    9.5,
    fontBold
  );
  y -= 2;
  for (const ach of profile.achievements) {
    drawWrappedText(`• ${ach.title} — ${ach.organization}`, 9.2, fontRegular, dark, 4);
  }

  const pdfBytes = await pdfDoc.save();
  return new NextResponse(Buffer.from(pdfBytes), {
    status: 200,
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="Vinod-Kumar-MM-Founder-CTO-Resume.pdf"',
      'Cache-Control': 'no-store',
    },
  });
}
