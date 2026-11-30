import fs from 'node:fs/promises';
import {profile, papers, experiences, awards} from '../site-data.mjs';

const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ext=(url,label,cls='')=>`<a ${cls?`class="${cls}" `:''}href="${esc(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`;
const author=s=>esc(s).replace(/Ziqiang Dang(\*|†)?/g,'<strong>Ziqiang Dang$1</strong>');
const icons={
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
 scholar:'<path d="m2 9 10-7 10 7-10 7z"/><path d="M6 12v6c4 3 8 3 12 0v-6M22 9v8"/>',
 moon:'<path d="M20.8 13a9 9 0 0 1-9.8-9.8A9 9 0 1 0 20.8 13Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
 chevron:'<path d="m7 10 5 5 5-5"/>'
};
const icon=(name,cls='')=>`<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const rank=(system,value)=>`<span class="rank ${value==='A*'||value==='A'?'rank--high':''} ${value==='Not listed'||value==='N/A'?'rank--neutral':''}" ${value==='Not listed'?`title="${system}: this venue is not included in the referenced directory"`:value==='N/A'?'title="CORE conference rankings do not apply to journal articles"':''}>${system} <b>${value}</b></span>`;
const article=p=>`<article class="publication" id="pub-${p.id}">
  <a class="publication__media" href="${esc(p.links.Paper)}" target="_blank" rel="noopener noreferrer" aria-label="Read ${esc(p.title)}"><img src="assets/papers/${p.image}" alt="${esc(p.imageAlt)}" width="600" height="360" loading="lazy"></a>
  <div class="publication__body">
    <div class="publication__meta"><span class="venue">${p.venue} ${p.year}</span>${rank('CCF',p.ccf)}${rank('CORE',p.core)}</div>
    <h3>${ext(p.links.Paper,esc(p.title))}</h3>
    <p class="authors">${author(p.authors)}</p>
    <ul class="keywords" aria-label="Paper topics">${p.keywords.map(k=>`<li>${esc(k)}</li>`).join('')}</ul>
    <div class="paper-actions"><details class="abstract"><summary class="pill">Abstract ${icon('chevron')}</summary><p>${esc(p.abstract)}</p></details><div class="resource-links">${Object.entries(p.links).map(([label,url])=>ext(url,label,'pill')).join('')}</div></div>
  </div>
</article>`;
const html=`<!doctype html>
<html lang="en" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>Ziqiang Dang · 党自强</title>
  <meta name="description" content="Ziqiang Dang (党自强). Research publications, academic background, and professional experience.">
  <meta property="og:title" content="Ziqiang Dang · 党自强">
  <meta property="og:description" content="Research publications, academic background, and professional experience.">
  <meta property="og:type" content="website">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/lato-regular.woff2" as="font" type="font/woff2" crossorigin>
  <script>try{document.documentElement.dataset.theme=localStorage.getItem('zd-theme')||'light'}catch{}</script>
  <link rel="stylesheet" href="style.css">
  <script src="app.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#about">Skip to content</a>
  <div class="page">
    <header class="site-header"><a class="site-mark" href="#about" aria-label="Ziqiang Dang home">ZD<span>.</span></a><nav class="main-nav" aria-label="Main navigation"><a href="#about">About</a><a href="#publications">Publications</a><a href="#experience">Experience</a><a href="#awards">Awards</a></nav></header>
    <main>
      <section class="about" id="about" aria-labelledby="name">
        <div class="about__side">
          <!-- Replace this monogram with your own portrait when available. -->
          <div class="portrait" role="img" aria-label="Ziqiang Dang initials"><span>ZD<span class="portrait__period">.</span></span><span class="portrait__cn" lang="zh-CN">自强不息</span></div>
          <div class="socials"><a href="mailto:${profile.email}" aria-label="Email Ziqiang Dang" title="${profile.email}">${icon('mail')}</a>${ext(profile.scholar,icon('scholar'),'scholar-link')}<button class="theme-toggle" type="button" aria-label="Switch to dark theme" aria-pressed="false" title="Switch theme">${icon('moon','moon')}${icon('sun','sun')}</button></div>
        </div>
        <div class="about__content"><h1 id="name">${profile.name} <span lang="zh-CN">${profile.chineseName}</span></h1>
          <!-- Provisional biography retained from reference 1 by explicit request. -->
          ${profile.biography.map(p=>`<p>${p}</p>`).join('\n')}
          <ul class="interests" aria-label="Research interests">${profile.interests.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>
        </div>
      </section>
      <section class="publications section" id="publications" aria-labelledby="publications-title"><h2 id="publications-title">Selected Publications</h2><p class="section-note">See ${ext(profile.scholar,'Google Scholar')} for the full publication list. <span class="contribution">* Equal contribution · † Corresponding author</span></p>
        <div class="publication-list">${papers.map(article).join('\n')}</div>
        <details class="ranking-note"><summary>About venue rankings ${icon('chevron')}</summary><p>CCF labels follow the ${ext('https://www.ccf.org.cn/Academic_Evaluation/AI/','official CCF directory')} (${ext('https://www.ccf.org.cn/Academic_Evaluation/CGAndMT/','graphics and multimedia')}). CORE labels follow ${ext('https://portal.core.edu.au/conf-ranks/','ICORE2026')}. “Not listed” means the venue does not appear in that directory; “N/A” means conference rankings do not apply to a journal. CVMJ refers to the journal <em>Computational Visual Media</em>. Verified December 2026.</p></details>
      </section>
      <section class="experience section" id="experience" aria-labelledby="experience-title"><h2 id="experience-title">Experience</h2><div class="experience-list">${experiences.map(e=>`<article class="experience-row"><div class="experience-logo ${e.logoClass}">${e.logo?`<img src="assets/logos/${e.logo}" alt="${esc(e.organization)} logo" loading="lazy" width="140" height="80">`:`<span class="qilin-wordmark" lang="zh-CN">${e.wordmark}<small>QILIN INVESTMENT</small></span>`}</div><div class="experience-content"><h3>${esc(e.organization)}${e.current?'<span class="current">Current</span>':''}</h3><p class="experience-role">${esc(e.role)}</p>${e.advisor?`<p class="advisor">Advisor: ${e.advisorUrl?ext(e.advisorUrl,esc(e.advisor)):esc(e.advisor)}</p>`:''}<p class="experience-date">${esc(e.date)}</p></div></article>`).join('\n')}</div></section>
      <section class="awards section" id="awards" aria-labelledby="awards-title"><h2 id="awards-title">Awards</h2><!-- Provisional awards retained from reference 1 by explicit request. --><ul class="award-list">${awards.map(a=>`<li><span>${esc(a.name)}</span><time>${a.year}</time></li>`).join('')}</ul></section>
    </main>
    <footer><span>© ${new Date().getUTCFullYear()} Ziqiang Dang</span><span>Design inspired by ${ext('https://yzszy.github.io/','Zesong Yang')} & ${ext('https://y-u-a-n-l-i.github.io/','Yuan Li')}</span></footer>
  </div>
</body>
</html>`;
await fs.mkdir(new URL('../dist/',import.meta.url),{recursive:true});
await fs.writeFile(new URL('../dist/index.html',import.meta.url),html);
console.log(`Built static homepage: ${papers.length} publications, ${experiences.length} experiences, ${awards.length} awards.`);
