/**
 * Turns the Markdown in legal/src into the legal pages in legal/.
 *
 *   node tools/build-legal.js
 *
 * Small on purpose: it handles exactly the Markdown those eight documents
 * use - headings, paragraphs, bullet and numbered lists, tables, block
 * quotes, fenced code, rules, links, bold, italic and inline code - and
 * nothing else. No dependencies, so the site needs no toolchain.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'legal', 'src');
const OUT = path.join(ROOT, 'legal');

/** Source file -> published page, title, language, and the nav label. */
const DOCS = [
  { md: 'impressum.en.md', out: 'imprint.en.html', lang: 'en', title: 'Legal notice', nav: 'Legal notice' },
  { md: 'datenschutzerklaerung.en.md', out: 'privacy.en.html', lang: 'en', title: 'Privacy policy', nav: 'Privacy' },
  { md: 'nutzungsbedingungen.en.md', out: 'terms.en.html', lang: 'en', title: 'Terms of use and purchase', nav: 'Terms' },
  { md: 'widerruf.en.md', out: 'withdrawal.en.html', lang: 'en', title: 'Withdrawal and refund policy', nav: 'Withdrawal' },
  { md: 'impressum.de.md', out: 'impressum.de.html', lang: 'de', title: 'Impressum', nav: 'Impressum' },
  { md: 'datenschutzerklaerung.de.md', out: 'datenschutz.de.html', lang: 'de', title: 'Datenschutzerklärung', nav: 'Datenschutz' },
  { md: 'nutzungsbedingungen.de.md', out: 'agb.de.html', lang: 'de', title: 'Nutzungs- und Kaufbedingungen', nav: 'Bedingungen' },
  { md: 'widerruf.de.md', out: 'widerruf.de.html', lang: 'de', title: 'Widerruf und Erstattung', nav: 'Widerruf' }
];

const PAGE_OF = {};
DOCS.forEach((d) => { PAGE_OF[d.md] = d.out; });
/** Each document's counterpart in the other language. */
const OTHER = {
  'imprint.en.html': 'impressum.de.html', 'impressum.de.html': 'imprint.en.html',
  'privacy.en.html': 'datenschutz.de.html', 'datenschutz.de.html': 'privacy.en.html',
  'terms.en.html': 'agb.de.html', 'agb.de.html': 'terms.en.html',
  'withdrawal.en.html': 'widerruf.de.html', 'widerruf.de.html': 'withdrawal.en.html'
};

const TEXT = {
  en: {
    home: 'Home', back: '← Back to skimcue', legal: 'Legal documents',
    draft: 'These documents are <strong>not yet in force</strong>. SkimCue has not been published, nothing is on sale, and no contract has been concluded with anyone. They are published now so they can be read before that changes.',
    open: ' One point is still open and is marked as such in the text: ExtensionPay publishes no privacy policy and no terms, so the safeguard covering the transfer of an email address to it could not be evidenced.',
    auth: 'The German version is the authoritative one; this English version is a convenience translation.'
  },
  de: {
    home: 'Startseite', back: '← Zurück zu skimcue', legal: 'Rechtsdokumente',
    draft: 'Diese Dokumente sind <strong>noch nicht in Kraft</strong>. SkimCue ist nicht veröffentlicht, nichts ist käuflich, und es wurde mit niemandem ein Vertrag geschlossen. Sie stehen hier, damit man sie lesen kann, bevor sich das ändert.',
    open: ' Ein Punkt ist weiterhin offen und im Text gekennzeichnet: ExtensionPay veröffentlicht weder eine Datenschutzerklärung noch Nutzungsbedingungen, sodass sich die Garantie für die Übermittlung einer E-Mail-Adresse dorthin nicht belegen ließ.',
    auth: 'Maßgeblich ist die deutsche Fassung.'
  }
};

/* --------------------------------------------------------------- inline */

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function inline(s) {
  const codes = [];
  let t = esc(s).replace(/`([^`]+)`/g, function (_, c) {
    codes.push(c);
    return '\u0000' + (codes.length - 1) + '\u0000';
  });
  t = t.replace(/\[([^\]]+)\]\(([^)]+)\)/g, function (_, label, href) {
    let to = href;
    if (PAGE_OF[to]) to = PAGE_OF[to];
    const ext = /^https?:|^mailto:/.test(to) ? ' rel="noopener"' : '';
    return '<a href="' + to + '"' + ext + '>' + label + '</a>';
  });
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[\s(])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  t = t.replace(/&lt;(https?:\/\/[^\s&]+)&gt;/g, '<a href="$1" rel="noopener">$1</a>');
  return t.replace(/\u0000(\d+)\u0000/g, function (_, i) { return '<code>' + codes[i] + '</code>'; });
}

/**
 * Joins the lines of one block. Two trailing spaces are Markdown's hard
 * break and become <br />; every other newline is just a space, because the
 * sources are hard-wrapped prose. Inline markup is applied after joining, so
 * bold that spans a wrap still works.
 */
function soft(block) {
  const raw = block.split('\n');
  const joined = raw.map(function (l, k) {
    if (k === raw.length - 1) return l.trim();
    return l.trim() + (/\s\s+$/.test(l) ? '\u0002' : ' ');
  }).join('');
  return inline(joined).split('\u0002').join('<br />');
}

function cells(line) {
  return line.replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (c) { return c.trim(); });
}

/* ---------------------------------------------------------------- block */

function render(md) {
  // The two placeholder notes point at an internal file that is not
  // published; the note itself stays, the dangling reference goes.
  md = md.replace(/\s*(?:Siehe|See)[\s>]*\[`README\.md`\]\(README\.md\),?[\s>]*(?:Punkt|item)\s*\d+\./g, '');

  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    if (/^```/.test(line)) {
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) { buf.push(esc(lines[i])); i++; }
      i++;
      out.push('<pre><code>' + buf.join('\n') + '</code></pre>');
      continue;
    }
    if (/^\s*$/.test(line)) { i++; continue; }
    if (/^---+\s*$/.test(line)) { out.push('<hr />'); i++; continue; }
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) {
      const n = Math.min(h[1].length, 4);
      out.push('<h' + n + '>' + inline(h[2]) + '</h' + n + '>');
      i++;
      continue;
    }
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) { buf.push(lines[i].replace(/^>\s?/, '')); i++; }
      const inner = buf.join('\n').split(/\n\s*\n/).map(function (p) {
        return '<p>' + soft(p) + '</p>';
      });
      out.push('<blockquote>' + inner.join('') + '</blockquote>');
      continue;
    }
    if (/^\|/.test(line) && i + 1 < lines.length && /^\|[\s:|-]+\|?\s*$/.test(lines[i + 1])) {
      const head = cells(line);
      i += 2;
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) { rows.push(cells(lines[i])); i++; }
      let t = '<div class="tablewrap"><table><thead><tr>';
      head.forEach(function (c) { t += '<th>' + inline(c) + '</th>'; });
      t += '</tr></thead><tbody>';
      rows.forEach(function (r) {
        t += '<tr>';
        r.forEach(function (c) { t += '<td>' + inline(c) + '</td>'; });
        t += '</tr>';
      });
      out.push(t + '</tbody></table></div>');
      continue;
    }
    const bullet = /^[-*]\s+/, number = /^\d+\.\s+/;
    if (bullet.test(line) || number.test(line)) {
      const ordered = number.test(line);
      const re = ordered ? number : bullet;
      const items = [];
      while (i < lines.length && re.test(lines[i])) {
        let item = lines[i].replace(re, '');
        i++;
        // continuation lines of the same item are indented
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !re.test(lines[i].trim())) {
          item += ' ' + lines[i].trim();
          i++;
        }
        items.push('<li>' + inline(item) + '</li>');
      }
      out.push((ordered ? '<ol>' : '<ul>') + items.join('') + (ordered ? '</ol>' : '</ul>'));
      continue;
    }
    const buf = [];
    while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^[->#|`]/.test(lines[i]) &&
           !/^\d+\.\s/.test(lines[i])) {
      buf.push(lines[i]);
      i++;
    }
    if (buf.length) out.push('<p>' + soft(buf.join('\n')) + '</p>');
    else i++;
  }
  return out.join('\n');
}

/* ----------------------------------------------------------------- page */

function chips(doc) {
  return DOCS.filter(function (d) { return d.lang === doc.lang; })
    .map(function (d) {
      const on = d.out === doc.out ? ' class="on"' : '';
      return '<li><a href="' + d.out + '"' + on + '>' + d.nav + '</a></li>';
    }).join('');
}

function page(doc, body, hasPlaceholder) {
  const t = TEXT[doc.lang];
  const home = doc.lang === 'de' ? '../de.html' : '../index.html';
  const other = OTHER[doc.out];
  const otherLang = doc.lang === 'de' ? 'en' : 'de';
  return '<!DOCTYPE html>\n<html lang="' + doc.lang + '">\n' +
'  <head>\n' +
'    <meta charset="utf-8" />\n' +
'    <meta name="viewport" content="width=device-width, initial-scale=1" />\n' +
'    <title>' + doc.title + ' · SkimCue</title>\n' +
'    <meta name="robots" content="index,follow" />\n' +
'    <link rel="icon" href="../assets/icon32.png" sizes="32x32" />\n' +
'    <link rel="stylesheet" href="../assets/site.css" />\n' +
'  </head>\n' +
'  <body>\n' +
'    <header class="site">\n' +
'      <div class="wrap bar">\n' +
'        <a class="brand" href="' + home + '">\n' +
'          <span class="mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8.4 5.4a1 1 0 0 1 1.52-.86l8.1 6.06a1 1 0 0 1 0 1.6l-8.1 6.06a1 1 0 0 1-1.52-.86V5.4Z" /></svg></span>\n' +
'          <span class="brand-name">SkimCue</span>\n' +
'        </a>\n' +
'        <nav class="main" style="display:flex">\n' +
'          <a href="' + home + '">' + t.home + '</a>\n' +
'          <span class="lang">\n' +
'            <span class="on">' + doc.lang.toUpperCase() + '</span>\n' +
'            <a href="' + other + '" hreflang="' + otherLang + '">' + otherLang.toUpperCase() + '</a>\n' +
'          </span>\n' +
'        </nav>\n' +
'      </div>\n' +
'    </header>\n' +
'    <article class="doc">\n' +
'      <a class="backlink" href="' + home + '">' + t.back + '</a>\n' +
'      <div class="draft"><strong>' + (doc.lang === 'de' ? 'Entwurf.' : 'Draft.') + '</strong> ' +
        t.draft + (hasPlaceholder ? t.open : '') + '</div>\n' +
'      <ul class="doclinks">' + chips(doc) + '</ul>\n' +
body + '\n' +
'    </article>\n' +
'    <footer class="site">\n' +
'      <div class="wrap"><p class="small" style="margin:0">' + t.auth +
      ' © <span data-year>2026</span> Hamza Jenbaz · <a href="' + home + '">' + t.home + '</a></p></div>\n' +
'    </footer>\n' +
'    <script src="../assets/site.js"></script>\n' +
'  </body>\n' +
'</html>\n';
}

let n = 0;
DOCS.forEach(function (doc) {
  const md = fs.readFileSync(path.join(SRC, doc.md), 'utf8');
  const flagged = /\[Noch offen\]|\[Still open\]/.test(md);
  fs.writeFileSync(path.join(OUT, doc.out), page(doc, render(md), flagged));
  n++;
  console.log('wrote legal/' + doc.out + (flagged ? '  (carries a placeholder notice)' : ''));
});
console.log(n + ' pages');
