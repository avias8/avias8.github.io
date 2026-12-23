import { readFileSync } from 'node:fs';
import { also, jobs, me, projects, schools, skills } from './content.mjs';
import { each, layout } from './layout.mjs';

const script = readFileSync(new URL('headset.js', import.meta.url), 'utf8');

const meta = `<meta name="description" content="Avi Varma is a software engineer in Calgary working in 3D simulation, VR, modelling and data science. Creator of Crazy Golf VR.">
<meta name="author" content="Avi Varma">
<link rel="canonical" href="https://www.avivarma.ca/">
<meta property="og:title" content="Avi Varma, software engineer">
<meta property="og:description" content="VR, simulation, machine learning and enterprise software, from a mechanical engineer who codes.">
<meta property="og:image" content="https://www.avivarma.ca/og-image.png?v=2">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:url" content="https://www.avivarma.ca/">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">`;

// In the order headset.js draws the parts, front to back.
const parts = [
  ['Mechanical and 3D', 'the shell'],
  ['Hardware', 'the board'],
  ['VR and AR', 'the displays'],
  ['Machine learning', 'the lenses'],
  ['Languages', 'the interface'],
  ['Web, data and cloud', 'the strap'],
];

const links = (p) => `<p class="go"><a href="${p.url}">${p.cta}</a>${p.url2 ? ` <a href="${p.url2}">${p.cta2}</a>` : ''}</p>`;

const hero = `<div class="top">
<h1>${me.name}</h1>
<p>${me.title}, in ${me.place}.</p>
<div class="fig">
<canvas id="hmd" role="img" aria-label="A VR headset pulled apart into six parts, each named for a skill: ${parts.map((p) => p.join(', ')).join('; ')}"></canvas>
${each(parts, ([skill, part]) => `<div class="tag" aria-hidden="true"><b>${skill}</b>${part}</div>`)}
</div>
<div class="ctl">
<label>Pull it apart <input type="range" id="pull" value="100"></label>
<label>Turn it <input type="range" id="turn" min=".15" max="1.4" step=".01" value=".62"></label>
</div>
</div>`;

const work = `<section id="work">
<h2>Projects</h2>
${each(projects, (p) => `<article>
<div>
<h3>${p.name}</h3>
<p class="big">${p.big}</p>
<p>${p.unit}</p>
<p>${p.text}</p>
<p class="dim">${p.role}. ${p.tech}.</p>
${links(p)}
</div>
<img src="/images/${p.img}.webp" width="720" height="400" alt="${p.alt}" loading="lazy">
</article>`)}
<article class="also">
<h3>${also.name}</h3>
<p>${also.text}</p>
${links(also)}
</article>
</section>`;

const experience = `<section id="experience">
<h2>Experience</h2>
${each(jobs, (j) => `<div class="row">
<div><h3>${j.org}</h3><p>${j.role}<br>${j.when}</p></div>
<ul>${each(j.points, (t) => `<li>${t}</li>`)}</ul>
</div>`)}
</section>`;

const skillList = `<section id="skills">
<h2>Skills</h2>
<dl>${each(skills, ([name, list]) => `<div><dt>${name}</dt><dd>${list}</dd></div>`)}</dl>
</section>`;

const education = `<section id="education">
<h2>Education</h2>
${each(schools, (s) => `<div class="row">
<h3>${s.name}</h3>
<div><p><b>${s.what}, ${s.when}</b></p><p>${s.text}</p></div>
</div>`)}
</section>`;

const contact = `<section id="contact">
<div>
<h2>Get in touch</h2>
${each(me.about, (t) => `<p>${t}</p>`)}
<a class="mail" href="mailto:${me.email}">${me.email}</a>
<p>${me.phone}<br>${me.place}</p>
<p class="go"><a href="${me.linkedin}">LinkedIn</a> <a href="${me.github}">GitHub</a> <a href="/resume/">Resume</a></p>
</div>
<img class="face" src="/images/avivarma.webp" width="520" height="520" alt="Avi Varma smiling in front of a waterfall" loading="lazy">
</section>`;

export default layout({
  title: 'Avi Varma, software engineer',
  meta,
  body: `${hero}\n${work}\n${experience}\n${skillList}\n${education}\n${contact}\n<script>${script}</script>`,
});
