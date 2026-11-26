#!/usr/bin/env node
/* Gaman Oak · genera el blog estático para SEO a partir de aq-data-asuncion.js + aq-blog.js
   Salida: blog/index.html, blog/<slug>/index.html, blog/feed.xml, sitemap.xml y robots.txt.
   Solo publica los artículos con fecha <= hoy (Europe/Madrid). Ejecútalo antes de cada publicación
   (node tools/build-blog.js), así los artículos programados aparecen tras su fecha. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const SITE = (process.env.SITE_URL || 'https://www.TU-DOMINIO.com').replace(/\/+$/, '');
const BRAND = 'Gaman Oak';

// — datos: se ejecutan los mismos ficheros que usa la web —
const win = {}; const ctx = vm.createContext({ window: win, document: undefined, console });
['aq-data-asuncion.js', 'aq-blog.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f }));
const D = win.AQ_DATA;
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());
const arts = D.articles.filter(a => a.published && a.date <= today).sort((a, b) => b.date.localeCompare(a.date));

// — utilidades —
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const fdate = d => { const [y, m, dd] = d.split('-').map(Number); return dd + ' de ' + MES[m - 1] + ' de ' + y; };
const slugify = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const abs = p => /^https?:/.test(p) ? p : SITE + '/' + String(p).replace(/^\/+/, '');
const imgOf = a => (a.photo && a.photo.img) || 'assets/img/asuncion-0.webp';
// miniatura de 480 px si existe (assets/img/sm/… o …/proyectos/sm/…)
const smOf = p => { const s = /\/md\//.test(p) ? p.replace('/md/', '/sm/') : p.replace(/([^/]+)$/, 'sm/$1'); return fs.existsSync(path.join(ROOT, s)) ? s : p; };
const words = a => [a.title, a.excerpt].concat(...(a.sections || []).map(s => [s.h].concat(s.p || [], s.items || [], s.tip || []))).join(' ').split(/\s+/).filter(Boolean).length;
const urlOf = a => SITE + '/blog/' + a.slug;
const ld = o => '<script type="application/ld+json">' + JSON.stringify(o).replace(/</g, '\\u003c') + '</script>';
const ORG = { '@type': 'Organization', '@id': SITE + '/#org', name: BRAND + ' Paraguay', url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/assets/aquaterra-icon.svg' } };

const CSS = `@font-face{font-family:"GO Jakarta";src:url("/assets/fonts/plus-jakarta-sans-latin.woff2") format("woff2");font-weight:600 800;font-display:swap}
@font-face{font-family:"GO Figtree";src:url("/assets/fonts/figtree-latin.woff2") format("woff2");font-weight:400 700;font-display:swap}
:root{--bg:#faf8f4;--fg:#1d1a16;--mute:#5d564c;--line:#e6dfd3;--card:#fff;--gold:#c99a2e;--gold-d:#7a5a12;--dark:#14110d}
@media (prefers-color-scheme:dark){:root{--bg:#121110;--fg:#efe9df;--mute:#b7ad9f;--line:#2c2823;--card:#1b1916;--gold-d:#e2bb5c}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}body{margin:0;background:var(--bg);color:var(--fg);font:18px/1.7 "GO Figtree",system-ui,-apple-system,"Segoe UI",sans-serif}
a{color:var(--gold-d)}h1,h2,h3{font-family:"GO Jakarta",system-ui,sans-serif;line-height:1.15;letter-spacing:-.02em;text-wrap:balance}
.top{position:sticky;top:0;z-index:5;background:var(--bg);border-bottom:1px solid var(--line)}.top div{max-width:1100px;margin:0 auto;padding:10px 20px;display:flex;align-items:center;gap:18px}
.logo{display:flex;align-items:center;gap:10px;color:inherit;text-decoration:none;font:700 20px "GO Jakarta",sans-serif;margin-right:auto}.top nav{display:flex;gap:16px;font-size:15px;font-weight:600}.top nav a{color:inherit;text-decoration:none}
.cta-top{background:var(--gold);color:#1d1a16!important;padding:8px 14px;border-radius:999px}
.hero{background:linear-gradient(100deg,rgba(14,11,8,.93),rgba(14,11,8,.7)),var(--hero) center/cover,#14110d;color:#f4efe6;padding:clamp(36px,6vw,80px) 20px}
.hero div{max-width:820px;margin:0 auto}.crumbs{font-size:14px;color:#c9bfae}.crumbs a{color:#f0cf7a}.kick{display:inline-block;margin-top:18px;font:700 13px "GO Jakarta",sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#f0cf7a}
.hero h1{font-size:clamp(32px,5vw,54px);margin:10px 0 0}.hero p{font-size:clamp(17px,1.6vw,20px);color:#ddd4c6;margin:16px 0 0}.by{font-size:14px;color:#c9bfae;margin-top:18px;display:flex;flex-wrap:wrap;gap:6px 16px}
main{max-width:760px;margin:0 auto;padding:clamp(28px,4vw,48px) 20px 64px}main img{width:100%;height:auto;border-radius:12px;display:block}
.toc{border:1px solid var(--line);border-radius:12px;padding:16px 20px;margin:28px 0;background:var(--card)}.toc b{font-size:13px;letter-spacing:.12em;text-transform:uppercase}.toc ol{margin:8px 0 0;padding-left:20px}
h2{font-size:clamp(24px,3vw,32px);margin:44px 0 12px;scroll-margin-top:80px}.hist{border-left:4px solid var(--gold);padding:4px 0 4px 18px;margin:36px 0}.hist h2{margin-top:6px}.tag{font:700 12px "GO Jakarta",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--gold-d)}
.tip{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 18px;font-size:16px}.legal{font-size:14px;color:var(--mute);border:1px dashed var(--line);border-radius:10px;padding:12px 16px;margin-top:28px}
.box{margin:44px 0;padding:24px;border-radius:14px;background:var(--dark);color:#f4efe6}.box h2{margin:0 0 8px;font-size:24px;color:#fff}.box p{margin:0 0 16px;color:#d8cfbf}
.btn{display:inline-block;background:var(--gold);color:#1d1a16;font-weight:700;text-decoration:none;padding:12px 20px;border-radius:10px;margin:4px 8px 4px 0}.btn.alt{background:transparent;color:#f4efe6;border:1px solid #6b5a33}
details{border-bottom:1px solid var(--line);padding:12px 0}summary{font-weight:700;cursor:pointer}
.rel{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));margin-top:16px}.card{display:block;background:var(--card);border:1px solid var(--line);border-radius:12px;overflow:hidden;color:inherit;text-decoration:none}
.card img{aspect-ratio:16/9;object-fit:cover;border-radius:0}.card div{padding:14px 16px}.card b{display:block;font:700 17px/1.3 "GO Jakarta",sans-serif}.card small{color:var(--mute)}
footer{border-top:1px solid var(--line);padding:28px 20px;text-align:center;font-size:14px;color:var(--mute)}footer a{color:inherit}
@media (max-width:640px){.top nav a:not(.cta-top){display:none}body{font-size:17px}}`;

const head = ({ title, desc, url, img, type, extra = '' }) => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="es" href="${url}">
<link rel="alternate" type="application/rss+xml" title="Blog de ${BRAND}" href="${SITE}/blog/feed.xml">
<link rel="icon" type="image/svg+xml" href="/assets/aquaterra-icon.svg">
<link rel="preload" href="/assets/fonts/plus-jakarta-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<meta property="og:site_name" content="${BRAND} Paraguay">
<meta property="og:locale" content="es_ES">
<meta property="og:type" content="${type}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${img}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${img}">
<meta name="theme-color" content="#14110d">
${extra}<style>${CSS}</style>
</head>
<body>
<header class="top"><div><a class="logo" href="/"><img src="/assets/aquaterra-icon.svg" alt="" width="34" height="34">${BRAND}</a><nav aria-label="Principal"><a href="/#/propiedades">Propiedades</a><a href="/blog">Blog</a><a href="/#/faq">Preguntas</a><a class="cta-top" href="/#/contacto">Hablar con un asesor</a></nav></div></header>`;

const foot = `<footer><p>© ${new Date().getFullYear()} ${BRAND} Paraguay · Casas y departamentos en el Gran Asunción para quien compra desde España.</p><p><a href="/">Inicio</a> · <a href="/#/propiedades">Propiedades</a> · <a href="/blog">Blog</a> · <a href="/#/faq">Preguntas frecuentes</a> · <a href="/#/contacto">Contacto</a> · <a href="/#/legal/privacidad">Privacidad</a></p></footer>
</body>
</html>
`;

const card = a => `<a class="card" href="/blog/${a.slug}"><img src="/${esc(smOf(imgOf(a)))}" alt="" width="480" height="270" loading="lazy" decoding="async"><div><small>${esc(a.cat)} · ${a.mins || 5} min</small><b>${esc(a.title)}</b><small>${fdate(a.date)}</small></div></a>`;

function articlePage(a) {
  const url = urlOf(a), img = abs(imgOf(a)), secs = (a.sections || []).map(s => Object.assign({ id: slugify(s.h || 'apartado') }, s));
  const mod = a.updated && a.updated > a.date ? a.updated : a.date;
  const graph = { '@context': 'https://schema.org', '@graph': [ORG,
    { '@type': 'BlogPosting', '@id': url + '#post', headline: a.title.slice(0, 110), description: a.excerpt, image: [img], datePublished: a.date + 'T09:00:00+01:00', dateModified: mod + 'T09:00:00+01:00',
      author: { '@type': 'Organization', name: a.author || 'Equipo editorial de ' + BRAND, url: SITE + '/#/nosotros' }, publisher: { '@id': SITE + '/#org' }, mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      inLanguage: 'es-ES', articleSection: a.cat, wordCount: words(a), isAccessibleForFree: true },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: SITE + '/blog' }, { '@type': 'ListItem', position: 3, name: a.title, item: url }] }]
    .concat(a.faq && a.faq.length ? [{ '@type': 'FAQPage', mainEntity: a.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []) };
  const extra = `<meta property="article:published_time" content="${a.date}T09:00:00+01:00">\n<meta property="article:modified_time" content="${mod}T09:00:00+01:00">\n<meta property="article:section" content="${esc(a.cat)}">\n<link rel="preload" as="image" href="/${esc(imgOf(a))}" imagesrcset="/${esc(smOf(imgOf(a)))} 480w, /${esc(imgOf(a))} 1200w" imagesizes="(max-width: 800px) 100vw, 720px" fetchpriority="high">\n${ld(graph)}\n`;
  const rel = arts.filter(b => b !== a).sort((x, y) => (y.cat === a.cat) - (x.cat === a.cat) || y.date.localeCompare(x.date)).slice(0, 3);
  const body = secs.map(s => {
    const inner = `<h2 id="${s.id}">${esc(s.h)}</h2>` + (s.p || []).map(p => `<p>${esc(p)}</p>`).join('') +
      (s.items && s.items.length ? `<${s.ordered ? 'ol' : 'ul'}>${s.items.map(i => `<li>${esc(i)}</li>`).join('')}</${s.ordered ? 'ol' : 'ul'}>` : '') + (s.tip ? `<p class="tip"><strong>Consejo:</strong> ${esc(s.tip)}</p>` : '');
    return s.hist ? `<section class="hist" aria-label="Historia"><span class="tag">Historia</span>${inner}</section>` : inner;
  }).join('\n');
  const title = a.title.length > 58 ? a.title : a.title + ' | ' + BRAND;
  return head({ title, desc: a.excerpt, url, img, type: 'article', extra }) + `
<div class="hero" style="--hero:url('/${esc(imgOf(a))}')"><div>
<nav class="crumbs" aria-label="Migas de pan"><a href="/">Inicio</a> / <a href="/blog">Blog</a> / ${esc(a.cat)}</nav>
<span class="kick">${esc(a.cat)}</span>
<h1>${esc(a.title)}</h1>
<p>${esc(a.excerpt)}</p>
<div class="by"><span>Por ${esc(a.author || 'Equipo editorial de ' + BRAND)}</span><time datetime="${a.date}">Publicado el ${fdate(a.date)}</time>${mod !== a.date ? `<time datetime="${mod}">Actualizado el ${fdate(mod)}</time>` : ''}<span>${a.mins || 5} min de lectura</span></div>
</div></div>
<main>
<article>
<img src="/${esc(imgOf(a))}" srcset="/${esc(smOf(imgOf(a)))} 480w, /${esc(imgOf(a))} 1200w" sizes="(max-width: 800px) 100vw, 720px" alt="${esc(a.title)}" width="1280" height="720" fetchpriority="high" decoding="async">
${secs.length > 2 ? `<nav class="toc" aria-label="En este artículo"><b>En este artículo</b><ol>${secs.map(s => `<li><a href="#${s.id}">${esc(s.h)}</a></li>`).join('')}</ol></nav>` : ''}
${body}
${a.legal ? '<p class="legal">Información general orientativa. Las cifras y la normativa citadas deben verificarse con un escribano o asesor fiscal para tu caso concreto.</p>' : ''}
${a.magnet ? `<aside class="box"><h2>${esc(a.magnet.title)}</h2><p>${esc(a.magnet.desc)}</p><a class="btn" href="/#/blog/${a.slug}">Pedir la guía gratis</a></aside>` : ''}
${a.faq && a.faq.length ? `<h2 id="preguntas-frecuentes">Preguntas frecuentes</h2>${a.faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}` : ''}
<aside class="box"><h2>¿Buscas casa en Paraguay desde España?</h2><p>Te enviamos por escrito precio, gastos y documentación del inmueble que te interese. Consultar no te compromete a nada.</p><a class="btn" href="/#/contacto">Hablar con un asesor</a><a class="btn alt" href="/#/propiedades">Ver casas disponibles</a></aside>
</article>
${rel.length ? `<section aria-labelledby="rel"><h2 id="rel">Sigue leyendo</h2><div class="rel">${rel.map(card).join('')}</div></section>` : ''}
</main>
` + foot;
}

function indexPage() {
  const url = SITE + '/blog', img = abs(imgOf(arts[0] || {}));
  const graph = { '@context': 'https://schema.org', '@graph': [ORG,
    { '@type': 'Blog', '@id': url + '#blog', name: 'Blog de ' + BRAND, url, inLanguage: 'es-ES', publisher: { '@id': SITE + '/#org' },
      blogPost: arts.map(a => ({ '@type': 'BlogPosting', headline: a.title.slice(0, 110), url: urlOf(a), datePublished: a.date, image: abs(imgOf(a)) })) },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE + '/' }, { '@type': 'ListItem', position: 2, name: 'Blog', item: url }] }] };
  return head({ title: 'Blog: comprar casa en Paraguay desde España | ' + BRAND, desc: 'Costes, trámites, barrios y rentabilidad: guías claras para comprar casa o invertir en Paraguay viviendo en España.', url, img, type: 'website', extra: ld(graph) + '\n' }) + `
<div class="hero" style="--hero:url('/assets/img/proyectos/lambare-0.webp')"><div><nav class="crumbs" aria-label="Migas de pan"><a href="/">Inicio</a> / Blog</nav><span class="kick">Blog</span><h1>Comprar casa en Paraguay desde España, explicado claro</h1><p>Costes, trámites, barrios y rentabilidad sin letra pequeña. ${arts.length} artículos.</p></div></div>
<main style="max-width:1100px"><div class="rel">${arts.map(card).join('')}</div>
<aside class="box"><h2>¿Tienes un caso concreto?</h2><p>Cuéntanos qué buscas y te respondemos por escrito con lo que sabemos y lo que falta por confirmar.</p><a class="btn" href="/#/contacto">Hablar con un asesor</a></aside></main>
` + foot;
}

function write(rel, txt) { const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, txt); }

// limpiar artículos ya no publicados
const keep = new Set(arts.map(a => a.slug)), bdir = path.join(ROOT, 'blog');
if (fs.existsSync(bdir)) fs.readdirSync(bdir, { withFileTypes: true }).forEach(e => { if (e.isDirectory() && !keep.has(e.name)) fs.rmSync(path.join(bdir, e.name), { recursive: true }); });

arts.forEach(a => write('blog/' + a.slug + '/index.html', articlePage(a)));
write('blog/index.html', indexPage());

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Blog de ${BRAND}</title><link>${SITE}/blog</link><description>Comprar casa e invertir en Paraguay desde España.</description><language>es-es</language>
<atom:link href="${SITE}/blog/feed.xml" rel="self" type="application/rss+xml"/>
${arts.map(a => `<item><title>${esc(a.title)}</title><link>${urlOf(a)}</link><guid>${urlOf(a)}</guid><pubDate>${new Date(a.date + 'T09:00:00+01:00').toUTCString()}</pubDate><category>${esc(a.cat)}</category><description>${esc(a.excerpt)}</description></item>`).join('\n')}
</channel></rss>
`;
write('blog/feed.xml', rss);

const urls = [[SITE + '/', today, '1.0'], [SITE + '/blog', arts[0] ? arts[0].date : today, '0.9']]
  .concat(arts.map(a => [urlOf(a), a.updated && a.updated > a.date ? a.updated : a.date, '0.8']));
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, d, p]) => `<url><loc>${u}</loc><lastmod>${d}</lastmod><priority>${p}</priority></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *
Allow: /
Disallow: /admin
Disallow: /dashboard
Disallow: /api/

Sitemap: ${SITE}/sitemap.xml
`);
console.log('blog: ' + arts.length + ' artículos publicados (hoy ' + today + ') → blog/, sitemap.xml, robots.txt');
