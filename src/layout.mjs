// The parts every page shares: the document shell and the main navigation.
import { me, pages, sections } from './content.mjs';

export const each = (list, render) => list.map(render).join('');

// Plain links that wrap on small screens, so there is no menu to open or break.
// `home` is the path in front of section links: empty on the home page, "/" elsewhere.
const nav = (home) => `<header>
<a class="me" href="${home || '#top'}">${me.name}</a>
<nav aria-label="Main">${each(sections, ([id, name]) => `<a href="${home}#${id}">${name}</a>`)}</nav>
<nav aria-label="More pages">${each(pages, ([url, name]) => `<a href="${url}">${name}</a>`)}</nav>
</header>`;

export const layout = ({ title, meta = '', home = '', body }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
${meta}
<meta name="theme-color" content="#ff6b1a">
<link rel="icon" href="/favicon.ico">
<link rel="apple-touch-icon" href="/logo192.png">
<link rel="manifest" href="/manifest.json">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<!-- Archivo loads without blocking the first paint; the system font stands in until it arrives -->
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..800&display=swap" media="print" onload="this.media='all'">
<style>/*STYLES*/</style>
</head>
<body id="top">
${nav(home)}
<main>
${body}
</main>
</body>
</html>
`;
