// Collects the English text shown by a page component into
// src/i18n/pages/en/<page>.json as { "1": "text", ... }.
// Translations live next to it in src/i18n/pages/<lang>/<page>.json with the same ids.
// Usage: node scripts/extract-page-text.cjs <page-id> <ComponentFile.tsx>
const fs = require('fs');
const path = require('path');
const ts = require('typescript');

const [page, file] = process.argv.slice(2);
const src = fs.readFileSync(file, 'utf8');
const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

const TEXT_ATTRS = new Set(['placeholder', 'title', 'alt', 'aria-label']);
const SKIP_PROPS = new Set(['icon', 'href', 'id', 'key', 'color', 'band', 'className', 'image', 'img', 'src', 'slug', 'url', 'path', 'logo', 'bg', 'accent', 'variant', 'kind', 'tone', 'gradient', 'tag', 'avatar', 'flag', 'code']);
const ENT = { amp: '&', quot: '"', apos: "'", copy: '©', nbsp: ' ', lt: '<', gt: '>', mdash: '—', ndash: '–', rarr: '→', larr: '←', hellip: '…', middot: '·', bull: '•', reg: '®', trade: '™', ldquo: '“', rdquo: '”', lsquo: '‘', rsquo: '’' };
const decode = (s) => s.replace(/&(#\d+|#x[0-9a-f]+|\w+);/gi, (m, e) => (e[0] === '#' ? String.fromCodePoint(e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m));
const norm = (s) => decode(s).replace(/\s+/g, ' ').trim();
const looksLikeClasses = (s) => {
  const parts = s.split(' ');
  return parts.every((p) => /^[a-z0-9:\[\]\/\-\.#%!()_,'"=&>~]+$/.test(p)) && parts.some((p) => /[-\[]|:./.test(p)); // a colon only marks a class mid-word (hover:x), not at a sentence's end
};
const isCode = (s) =>
  /^[a-z0-9]+(_[a-z0-9]+)+$/.test(s) || // icon names, ids
  /^[a-z]{2}(-[A-Z]{2})?$/.test(s) || // locales
  /^[A-Z]{2,4}$/.test(s) || // currency codes
  /^[\w.+-]+@[\w.-]+$/.test(s) || // emails
  /^(short|long|numeric|2-digit|smooth|auto|instant|center|start|end|blank|_blank|noopener noreferrer|true|false|hotel|villa|property|name|rooms|amount|home|text|button|submit|description|og:\w+)$/.test(s);
const isText = (s) => /\p{L}{2,}/u.test(s) && !/^(https?:|mailto:|\/|#|\.\/)/.test(s) && !looksLikeClasses(s) && !isCode(s);

const found = [];
const add = (s) => {
  const t = norm(s);
  if (t && isText(t)) found.push(t);
};
// Template literals become patterns with numbered slots, e.g. "{0} rooms".
const fromTemplate = (node) => {
  let out = node.head.text;
  node.templateSpans.forEach((sp, i) => (out += `{${i}}` + sp.literal.text));
  return out;
};

function propName(node) {
  const p = node.parent;
  if (p && ts.isPropertyAssignment(p) && p.initializer === node) return p.name.getText(sf).replace(/['"]/g, '');
  return null;
}
function insideSkippedCall(node) {
  for (let p = node.parent; p; p = p.parent) {
    if (ts.isCallExpression(p)) {
      const callee = p.expression.getText(sf);
      if (/querySelector|setAttribute|getElementById|createElement|addEventListener|classList|console\.|pushState|replaceState|fetch|encodeURIComponent|localStorage|setItem|getItem/.test(callee)) return true;
    }
    if (ts.isImportDeclaration(p)) return true;
    if (ts.isJsxAttribute(p)) {
      const n = p.name.getText(sf);
      return !TEXT_ATTRS.has(n);
    }
    if (ts.isBinaryExpression(p) && [ts.SyntaxKind.EqualsEqualsEqualsToken, ts.SyntaxKind.ExclamationEqualsEqualsToken].includes(p.operatorToken.kind)) return true;
  }
  return false;
}

function visit(node) {
  if (ts.isJsxText(node)) {
    // Text inside a material-symbols icon span is an icon name, not words.
    const el = node.parent && ts.isJsxElement(node.parent) ? node.parent.openingElement.getText(sf) : '';
    if (!/material-symbols/.test(el)) add(node.text);
  }
  else if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    const prop = propName(node);
    const isKey = ts.isPropertyAssignment(node.parent) && node.parent.name === node;
    if (!(prop && SKIP_PROPS.has(prop)) && !insideSkippedCall(node) && !isKey) add(node.text);
  } else if (ts.isTemplateExpression(node)) {
    const prop = propName(node);
    if (!(prop && SKIP_PROPS.has(prop)) && !insideSkippedCall(node)) add(fromTemplate(node));
  }
  ts.forEachChild(node, visit);
}
visit(sf);

const unique = [...new Set(found)];
const out = {};
unique.forEach((t, i) => (out[String(i + 1)] = t));
const dir = path.join(__dirname, '..', 'src', 'i18n', 'pages', 'en');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, `${page}.json`), JSON.stringify(out, null, 1) + '\n');
console.log(`${page}: ${unique.length} strings, ${unique.join(' ').split(' ').length} words`);
