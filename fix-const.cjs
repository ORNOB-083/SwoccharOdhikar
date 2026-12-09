const fs = require('fs');

function load(f) { return fs.readFileSync('src/data/laws/' + f + '.js', 'utf8'); }
// find a full bn: '...' value containing needle
function findBn(src, needle) {
  const re = new RegExp("bn: '([^']*" + needle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + "[^']*)'");
  const m = src.match(re);
  if (!m) throw new Error('not found: ' + needle);
  return m[1];
}
// extract bn value from a specific 1-based line
function bnAt(lines, n) {
  const m = lines[n - 1].match(/bn: '([^']*)'/);
  if (!m) throw new Error('no bn at line ' + n);
  return m[1];
}

const dis = load('disability-laws.js');
const wmn = load('womens-rights-laws.js');
const con = load('constitutional-laws.js');
const conLines = con.split('\n');

// locate clean donor lines in con by content
const donors = {};
conLines.forEach((l, i) => {
  const m = l.match(/bn: '([^']*)'/);
  if (!m) return;
  const v = m[1];
  if (/BST|\.\.\.|BSTBST|dialogo|الأرض|restarting|BST/.test(v)) return;
  if (/lat/, 'i') {} // noop
  // flag suspicious latin mixes
  if (/[A-Za-z]{3,}/.test(v.replace(/BST/g, '')) && !/BDLaws/.test(v)) return;
  if (v.includes('সমান এবং আইনের সমান')) donors.eq = v;
  if (v.includes('সুযোগের সমতা থাকবে')) donors.opp = v;
  if (v.includes('প্রতিবন্ধিতার ভিত্তিতে')) donors.discrimTitle = v;
});

const dNonDisc = findBn(dis, 'নিষিদ্ধ করে এবং ক্ষতিপূরণের ব্যবস্থা করে');
const dRecord = findBn(dis, 'মনে করেন এই আইনের অধীনে');
const dCourt = findBn(wmn, 'আদেশের আবেদন শোনে');
const dLegalAid = findBn(wmn, 'বিনামূল্যে আইনি সহায়তা');
const dFaqQ = findBn(dis, 'কভার করে?'); // a question-form bn

console.log('donors:', JSON.stringify({ eq: donors.eq, opp: donors.opp, discrimTitle: donors.discrimTitle }, null, 0));
console.log('dNonDisc:', dNonDisc);
console.log('dRecord:', dRecord);
console.log('dCourt:', dCourt);
console.log('dLegalAid:', dLegalAid);
console.log('dFaqQ:', dFaqQ);

const lines = con.split('\n');
const set = (n, text) => { lines[n - 1] = text + '\r'; };

set(72, `          bn: '${donors.eq}',`);
set(80, `          bn: '${donors.opp}',`);
set(111, `          bn: '${donors.discrimTitle} — BST...',`);
set(117, `      bn: '${dRecord}',`);
set(122, `        note: { en: 'Hears writ petitions to enforce fundamental rights.', bn: '${dCourt}' },`);
set(126, `        note: { en: 'Free legal help for those who cannot afford a lawyer.', bn: '${dLegalAid}' },`);
set(131, `        q: { en: 'Does Article 28 ban discrimination based on disability?', bn: 'BST...' },`);
set(134, `          bn: '${dNonDisc}',`);

fs.writeFileSync('src/data/laws/constitutional-laws.js', lines.join('\n'));
console.log('done');
