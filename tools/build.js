'use strict';
// Assembla index.html e sw.js dai pezzi in src/. Uso: node tools/build.js
// Prima rigenera le tabelle: node tools/genera-tabelle.js
// Il template contiene {{chiave}}: la build le sostituisce con il testo italiano di src/i18n.js e segna gli elementi
// (data-i per il contenuto, data-ta per gli attributi) così la pagina può cambiare lingua senza ricaricarsi.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(root, 'src', f), 'utf8').replace(/\r\n/g, '\n');

const JS_FILES = ['tables.generated.js', 'core1.js', 'i18n.js', 'core_en.js', 'core2.js', 'ui1.js', 'ui2.js'];

// Legge le tabelle delle lingue (src/i18n.js) in un contesto isolato.
function loadI18N() {
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(rd('i18n.js') + '\nglobalThis.OUT = I18N;', ctx);
  return ctx.OUT;
}
const escHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = s => escHtml(s).replace(/"/g, '&quot;');

function applyTemplate(tpl, it) {
  const missing = [];
  const val = k => { if (typeof it[k] !== 'string') { missing.push(k); return k; } return it[k]; };
  // 1) attributi: attr="{{chiave}}" -> testo italiano + data-ta="attr:chiave;..."
  tpl = tpl.replace(/<(?!\/)([a-zA-Z][\w-]*)((?:\s+[^<>]*?)?)(\/?)>/g, (m, tag, attrs, close) => {
    if (!/="\{\{[\w.]+\}\}"/.test(attrs)) return m;
    const list = [];
    attrs = attrs.replace(/([\w-]+)="\{\{([\w.]+)\}\}"/g, (mm, a, k) => { list.push(a + ':' + k); return a + '="' + escAttr(val(k)) + '"'; });
    return '<' + tag + attrs + ' data-ta="' + list.join(';') + '"' + close + '>';
  });
  // 2) contenuto: <tag ...>{{chiave}}</tag> -> data-i="chiave" (il <title> si gestisce da JS)
  tpl = tpl.replace(/<([a-zA-Z][\w-]*)((?:\s[^<>]*)?)>\{\{([\w.]+)\}\}<\/\1>/g, (m, tag, attrs, k) => {
    const mark = tag === 'title' ? '' : ' data-i="' + k + '"';
    return '<' + tag + attrs + mark + '>' + val(k) + '</' + tag + '>';
  });
  const left = tpl.match(/\{\{[\w.]+\}\}/g);
  if (left) throw new Error('segnaposto non sostituiti: ' + left.join(', '));
  if (missing.length) throw new Error('chiavi italiane mancanti: ' + missing.join(', '));
  return tpl;
}

function assemble() {
  const css = rd('style.css').replace(/\s+$/, '');
  const js = JS_FILES.map(rd).join('\n').replace(/\s+$/, '');
  let html = applyTemplate(rd('template.html'), loadI18N().it);
  html = html.replace('/*@CSS*/', () => css).replace('/*@JS*/', () => js);
  return html;
}

module.exports = { assemble, JS_FILES, applyTemplate, loadI18N };

if (require.main === module) {
  const html = assemble();
  fs.writeFileSync(path.join(root, 'index.html'), html);
  const version = crypto.createHash('sha1').update(html).digest('hex').slice(0, 10);
  fs.writeFileSync(path.join(root, 'sw.js'), rd('sw.template.js').replace('__VERSION__', version));
  console.log('index.html ' + html.length + ' byte, sw.js versione ' + version);
}
