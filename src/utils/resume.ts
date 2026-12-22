import { CERTIFICATIONS, LEADERSHIP_STORY, PROFILE, PROJECTS, TECH_GROUPS } from '../data/portfolioData';

export function downloadFormattedResume(): void {
  const htmlContent = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${PROFILE.name} — Resume</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #111111; background: #F1F0EC; padding: 32px 16px; line-height: 1.5; }
    .page { max-width: 820px; margin: 0 auto; background: #FFFFFF; padding: 48px; border: 1px solid #D9D7D0; }
    h1 { font-size: 28px; letter-spacing: -0.02em; margin-bottom: 4px; }
    .role { font-size: 14px; color: #555555; margin-bottom: 12px; }
    .contact { font-size: 12.5px; color: #333333; padding-bottom: 20px; border-bottom: 2px solid #111111; margin-bottom: 24px; }
    .contact a { color: #111111; text-decoration: none; border-bottom: 1px solid #D9D7D0; }
    h2 { font-size: 12px; text-transform: uppercase; letter-spacing: 0.12em; color: #FF5733; margin: 22px 0 10px; }
    p, li { font-size: 13.5px; color: #222222; }
    .item { margin-bottom: 14px; }
    .item-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
    .item-title { font-weight: 600; font-size: 14px; }
    .item-meta { font-size: 12px; color: #555555; white-space: nowrap; }
    ul { padding-left: 18px; margin-top: 4px; }
    li { margin-bottom: 3px; }
    .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    .skill-group strong { display: block; font-size: 13px; margin-bottom: 3px; }
    .print-note { text-align: center; font-size: 12px; color: #666; margin-top: 20px; }
    @media print {
      body { background: #FFFFFF; padding: 0; }
      .page { border: none; padding: 0; max-width: none; }
      .print-note { display: none; }
    }
  </style>
</head>
<body>
  <div class="page">
    <h1>${PROFILE.name}</h1>
    <div class="role">${PROFILE.identity} · ${PROFILE.location}</div>
    <div class="contact">
      <a href="mailto:${PROFILE.email}">${PROFILE.email}</a> · ${PROFILE.phone} ·
      <a href="${PROFILE.linkedin}">LinkedIn</a> ·
      <a href="${PROFILE.github}">GitHub</a>
    </div>

    <h2>Profile</h2>
    <p>${PROFILE.summary}</p>

    <h2>Education</h2>
    <div class="item">
      <div class="item-head">
        <span class="item-title">${PROFILE.education.degree}</span>
        <span class="item-meta">${PROFILE.education.status}</span>
      </div>
      <p>${PROFILE.education.institution}, ${PROFILE.education.location}</p>
    </div>

    <h2>Selected Projects</h2>
    ${PROJECTS.map(
      (p) => `
      <div class="item">
        <div class="item-head">
          <span class="item-title">${p.title}</span>
          <span class="item-meta">${p.technologies.join(' · ')}</span>
        </div>
        <p>${p.description}</p>
        ${p.liveUrl ? `<p style="font-size:12px;margin-top:2px;">Live: <a href="${p.liveUrl}">${p.liveUrl}</a></p>` : ''}
      </div>`
    ).join('')}

    <h2>Technical Skills</h2>
    <div class="skills-grid">
      ${TECH_GROUPS.map(
        (g) => `
        <div class="skill-group">
          <strong>${g.title}</strong>
          <p>${g.items.map((i) => i.name).join(', ')}</p>
        </div>`
      ).join('')}
    </div>

    <h2>Certifications</h2>
    <ul>
      ${CERTIFICATIONS.map(
        (c) =>
          `<li><strong>${c.title}</strong>${c.code ? ` (${c.code})` : ''} — ${c.issuer}, ${c.date}. ${c.detail}</li>`
      ).join('')}
    </ul>

    <h2>Leadership &amp; Initiative</h2>
    <p>${LEADERSHIP_STORY.quote}</p>
  </div>
  <div class="print-note">Tip: Use your browser's Print dialog (Ctrl+P / Cmd+P) and choose "Save as PDF".</div>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Nithish_Kumar_A_Resume.html';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
