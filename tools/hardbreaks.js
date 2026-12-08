// Address blocks in the sources are consecutive short lines. Markdown joins
// those into one paragraph, which is wrong for a postal address, so each line
// but the last of these blocks gets the two trailing spaces that mean a hard
// break. Applied to this repository's copies only; the extension repository
// is left alone.
const fs = require('fs');
const BLOCKS = {
  'impressum.de.md': [['Hamza Jenbaz', 'Einzelunternehmen', 'Münsterstraße 231', '44534 Lünen', 'Deutschland']],
  'impressum.en.md': [['Hamza Jenbaz', 'Sole proprietorship (Einzelunternehmen)', 'Münsterstraße 231', '44534 Lünen', 'Germany']],
  'datenschutzerklaerung.de.md': [
    ['Hamza Jenbaz, Münsterstraße 231, 44534 Lünen, Deutschland', 'E-Mail: hamza68j7@gmail.com'],
    ['Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen', 'Kavalleriestraße 2–4, 40213 Düsseldorf']
  ],
  'datenschutzerklaerung.en.md': [
    ['Hamza Jenbaz, Münsterstraße 231, 44534 Lünen, Germany', 'Email: hamza68j7@gmail.com'],
    ['Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen', 'Kavalleriestraße 2–4, 40213 Düsseldorf, Germany']
  ],
  'widerruf.de.md': [['> Hamza Jenbaz', '> Münsterstraße 231', '> 44534 Lünen', '> Deutschland']],
  'widerruf.en.md': [['> Hamza Jenbaz', '> Münsterstraße 231', '> 44534 Lünen', '> Germany']]
};
let n = 0;
for (const file of Object.keys(BLOCKS)) {
  const p = 'legal/src/' + file;
  let s = fs.readFileSync(p, 'utf8');
  for (const lines of BLOCKS[file]) {
    for (const line of lines) {
      const from = line + '\n';
      if (s.indexOf(line + '  \n') >= 0) continue;
      if (s.split(from).length - 1 < 1) throw new Error(file + ': missing ' + JSON.stringify(line));
      s = s.replace(from, line + '  \n');
      n++;
    }
  }
  fs.writeFileSync(p, s);
}
console.log(n + ' hard breaks added');
