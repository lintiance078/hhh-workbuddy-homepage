/* /post/<id> —— 文章页（服务端直出）
 *
 * 为什么要有它：文章原本只在 JS 跑完之后才渲染，微信 / QQ 抓分享、搜索引擎抓取
 * 看到的都是首页的 title / description / og。这里由 Pages Function 直接从 D1
 * 取文章，把 title / description / og / canonical 和正文写进 HTML 再返回。
 *
 * 规则跟 /api/posts 一致：只有 status = 'published' 且没关分享的文章才输出；
 * 草稿 / 隐藏 / 不存在 → 404（返回 404.html，状态码 404）。
 *
 * 浏览器加载 app.js 后会识别 /post/<id> 路径、移除 #ssrArticle 并接管成正常阅读页。
 */
const SITE = 'https://hhh-workbuddy-homepage.pages.dev';

function escHtml(s){
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function escAttr(s){ return escHtml(s).replace(/'/g, '&#39;'); }

/* 极简语法高亮：注释 / 字符串 / 数字 / 关键字 */
const MD_KW = {
  js: 'const let var function return if else for while do break continue switch case default class extends super new this async await import export from try catch finally throw typeof instanceof in of delete void yield static get set true false null undefined',
  ts: 'const let var function return if else for while do break continue switch case default class extends super new this async await import export from try catch finally throw typeof instanceof in of delete void yield static get set true false null undefined interface type enum implements public private protected readonly as',
  json: 'true false null',
  py: 'def class return if elif else for while import from as with try except finally raise lambda True False None in is not and or pass break continue yield async await global nonlocal del assert',
  python: 'def class return if elif else for while import from as with try except finally raise lambda True False None in is not and or pass break continue yield async await global nonlocal del assert',
  bash: 'if then else elif fi for do done while case esac function echo export cd sudo docker git curl npm pip python3 true false',
  sh: 'if then else elif fi for do done while case esac function echo export cd sudo docker git curl npm pip python3 true false',
  sql: 'select from where insert into values update set delete create table alter drop index primary key not null default and or order by limit offset group having join left right inner outer on as distinct'
};
const MD_HASH_COMMENT = /^(py|python|sh|bash|shell|yaml|yml|toml|ini|conf|rb|sql)$/;
function hlEsc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function hlCode(code, lang){
  const l = String(lang || '').toLowerCase().replace(/^language-/, '');
  const kw = new Set(((MD_KW[l] || MD_KW.js) || '').split(/\s+/));
  const hash = MD_HASH_COMMENT.test(l);
  const src = String(code);
  const re = new RegExp('(\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*' + (hash ? '|#[^\\n]*' : '') +
    '|"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'|`(?:\\\\.|[^`])*`|\\b\\d+(?:\\.\\d+)?\\b|[A-Za-z_$][\\w$]*)', 'g');
  let out = '', last = 0, m;
  while ((m = re.exec(src))){
    out += hlEsc(src.slice(last, m.index));
    const tok = m[0];
    let cls = '';
    if (tok.startsWith('//') || tok.startsWith('/*') || (hash && tok[0] === '#')) cls = 'hl-c';
    else if (tok[0] === '"' || tok[0] === "'" || tok[0] === '`') cls = 'hl-s';
    else if (/^\d/.test(tok)) cls = 'hl-n';
    else if (kw.has(tok)) cls = 'hl-k';
    out += cls ? '<span class="' + cls + '">' + hlEsc(tok) + '</span>' : hlEsc(tok);
    last = re.lastIndex;
  }
  out += hlEsc(src.slice(last));
  return out;
}

/* 行内 markdown：代码、图片、链接、粗体、删除线、高亮、斜体 */
function inlineMd(s){
  const codes = [];
  let t = escHtml(s);
  t = t.replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return '\u0000C' + (codes.length - 1) + '\u0000'; });
  t = t.replace(/!\[([^\]]*)\]\(((?:https?:\/\/|data:image\/)[^\s)]+)\)/g,
    (m, alt, url) => '<img src="' + url + '" alt="' + alt + '" loading="lazy">');
  t = t.replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)/g,
    (m, text, url) => '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + text + '</a>');
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/~~([^~]+)~~/g, '<del>$1</del>');
  t = t.replace(/==([^=]+)==/g, '<mark>$1</mark>');
  t = t.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  t = t.replace(/\u0000C(\d+)\u0000/g, (m, i) => '<code>' + codes[+i] + '</code>');
  return t;
}

function mdSplitRow(t){
  let x = t.trim();
  if (x.startsWith('|')) x = x.slice(1);
  if (x.endsWith('|')) x = x.slice(0, -1);
  return x.split('|').map(c => c.trim());
}
function mdIsTableSep(t){
  if (!t || !t.includes('-')) return false;
  const cells = mdSplitRow(t);
  return cells.length > 0 && cells.every(c => /^:?-+:?$/.test(c));
}
function mdAlign(s){
  return /^:.*:$/.test(s) ? 'center' : /^:/.test(s) ? 'left' : /:$/.test(s) ? 'right' : '';
}
function mdTableHtml(lines, i){
  const head = mdSplitRow(lines[i]);
  const seps = mdSplitRow(lines[i + 1]);
  const align = head.map((_, k) => mdAlign(seps[k] || ''));
  let h = '<div class="md-table"><table><thead><tr>' + head.map((c, k) =>
    '<th' + (align[k] ? ' style="text-align:' + align[k] + '"' : '') + '>' + inlineMd(c) + '</th>').join('') +
    '</tr></thead><tbody>';
  let j = i + 2;
  while (j < lines.length && lines[j].trim() && lines[j].includes('|')){
    const cells = mdSplitRow(lines[j]);
    h += '<tr>' + head.map((_, k) =>
      '<td' + (align[k] ? ' style="text-align:' + align[k] + '"' : '') + '>' + inlineMd(cells[k] || '') + '</td>').join('') + '</tr>';
    j++;
  }
  h += '</tbody></table></div>';
  return { html: h, next: j };
}
function mdCodeBlock(code, lang){
  const l = String(lang || '').trim();
  return '<div class="code-block"><div class="code-head"><span>' + escHtml(l || 'code') +
    '</span><button type="button" class="code-copy">复制</button></div><pre><code' +
    (l ? ' class="lang-' + escHtml(l) + '"' : '') + '>' + hlCode(code, l) + '</code></pre></div>';
}

/* 块级 markdown（与前端 mdRender 保持同一套语法） */
function mdRender(src){
  const lines = String(src || '').split('\n');
  let html = '';
  let para = [], quote = null, list = null, code = null, codeLang = '';
  const flushPara = () => { if (para.length){ html += '<p>' + para.map(inlineMd).join('<br>') + '</p>'; para = []; } };
  const flushQuote = () => { if (quote){ html += '<blockquote>' + quote.map(inlineMd).join('<br>') + '</blockquote>'; quote = null; } };
  const flushList = () => { if (list){ html += '<' + list.tag + '>' + list.items.map(i => '<li>' + inlineMd(i) + '</li>').join('') + '</' + list.tag + '>'; list = null; } };
  const flushAll = () => { flushPara(); flushQuote(); flushList(); };

  for (let i = 0; i < lines.length; i++){
    const raw = lines[i];
    const t = raw.trim();
    if (code !== null){
      if (/^```/.test(t)){ html += mdCodeBlock(code.join('\n'), codeLang); code = null; codeLang = ''; }
      else code.push(raw);
      continue;
    }
    const fence = t.match(/^```\s*([\w+#.-]*)/);
    if (fence){ flushAll(); code = []; codeLang = fence[1] || ''; continue; }
    if (!t){ flushAll(); continue; }
    if (/^@steam\s+https?:\S+/.test(t)){ flushAll(); continue; }   /* 卡片靠前端 JS 渲染，SSR 先跳过 */
    if (t.includes('|') && i + 1 < lines.length && mdIsTableSep(lines[i + 1].trim())){
      flushAll();
      const tb = mdTableHtml(lines, i);
      html += tb.html; i = tb.next - 1; continue;
    }
    const h = t.match(/^(#{1,3})\s+(.*)$/);
    if (h){ flushAll(); const n = h[1].length + 1; html += '<h' + n + '>' + inlineMd(h[2]) + '</h' + n + '>'; continue; }
    if (/^(---|\*\*\*)$/.test(t)){ flushAll(); html += '<hr>'; continue; }
    const q = t.match(/^>\s?(.*)$/);
    if (q){ flushPara(); flushList(); (quote = quote || []).push(q[1]); continue; }
    const ul = t.match(/^[-*]\s+(.*)$/);
    if (ul){ flushPara(); flushQuote(); if (!list || list.tag !== 'ul'){ flushList(); list = { tag: 'ul', items: [] }; } list.items.push(ul[1]); continue; }
    const ol = t.match(/^\d+[.、]\s+(.*)$/);
    if (ol){ flushPara(); flushQuote(); if (!list || list.tag !== 'ol'){ flushList(); list = { tag: 'ol', items: [] }; } list.items.push(ol[1]); continue; }
    flushQuote(); flushList();
    para.push(t);
  }
  if (code !== null) html += mdCodeBlock(code.join('\n'), codeLang);
  flushAll();
  return html;
}

function plainExcerpt(body, n){
  const t = String(body || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`_~|]+/g, ' ')
    .replace(/\s+/g, ' ').trim();
  return t.slice(0, n || 120);
}

function setMeta(html, re, val){
  return html.replace(re, (m, pre, post) => pre + escAttr(val) + post);
}

function notFound(env, request){
  return env.ASSETS.fetch(new URL('/404.html', request.url))
    .then(r => r.ok ? r.text().then(t => new Response(t, {
      status: 404,
      headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }
    })) : new Response('Not Found', { status: 404 }))
    .catch(() => new Response('Not Found', { status: 404 }));
}

export async function onRequestGet({ request, env, params }){
  const id = (() => { try{ return decodeURIComponent(params.id || ''); }catch(e){ return params.id || ''; } })();

  let post = null;
  let siteName = '林天策大王666';
  try{
    const row = await env.DB.prepare(
      "SELECT id, title, body, tags, status, shareable, created, updated FROM posts WHERE id = ?"
    ).bind(id).first();
    if (row && row.status === 'published' && !(row.shareable === 0 || row.shareable === false)){
      post = row;
    }
  }catch(e){}
  try{
    const p = await env.DB.prepare('SELECT name FROM profile WHERE id = ?').bind('main').first();
    if (p && p.name) siteName = p.name;
  }catch(e){}

  let template = null;
  try{
    const res = await env.ASSETS.fetch(new URL('/index.html', request.url));
    if (res.ok) template = await res.text();
  }catch(e){}
  if (!template) return new Response('Not Found', { status: 404 });

  if (!post) return notFound(env, request);

  const url = SITE + '/post/' + encodeURIComponent(post.id);
  const desc = plainExcerpt(post.body, 120) || (siteName + ' 的博客文章');
  const pageTitle = (post.title || '文章') + ' · ' + siteName;
  const tags = String(post.tags || '').split(',').map(x => x.trim()).filter(Boolean);
  const dateStr = new Date(post.updated || post.created || Date.now()).toISOString().slice(0, 10);

  let html = template;
  /* 文章页挂在 /post/<id>，相对资源路径会解析成 /post/app.js —— 这里统一改回根路径 */
  html = html.replace(/(href|src)="(app\.css|app-aiimg\.js|app\.js)(\?v=)/g, '$1="/$2$3');
  html = html.replace(/src="avatar\.webp"/g, 'src="/avatar.webp"');
  html = html.replace("this.src='avatar.png'", "this.src='/avatar.png'");
  html = html.replace(/<title>[^<]*<\/title>/, '<title>' + escHtml(pageTitle) + '</title>');
  html = setMeta(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, desc);
  html = setMeta(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, pageTitle);
  html = setMeta(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, desc);
  html = setMeta(html, /(<meta\s+property="og:url"\s+content=")[^"]*(")/, url);
  html = html.replace(/(<meta\s+property="og:type"\s+content=")[^"]*(")/, '$1article$2');
  html = setMeta(html, /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, pageTitle);
  html = setMeta(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, desc);
  html = setMeta(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, url);

  const tagHtml = tags.length
    ? '<span class="ssr-meta">' + dateStr + ' · ' + tags.map(escHtml).join(' / ') + '</span>'
    : '<span class="ssr-meta">' + dateStr + '</span>';
  const block =
    '\n<main id="ssrArticle" class="ssr-article">\n' +
    '  <article>\n' +
    '    <p class="ssr-home"><a href="/">' + escHtml(siteName) + '</a></p>\n' +
    '    <h1>' + escHtml(post.title || '') + '</h1>\n' +
    '    ' + tagHtml + '\n' +
    '    <div class="ssr-body">' + mdRender(post.body || '') + '</div>\n' +
    '    <p class="ssr-back"><a href="/?tab=blog">← 返回文章列表</a></p>\n' +
    '  </article>\n' +
    '</main>\n';

  const css = '<style id="ssrCss">' +
    '.ssr-article{max-width:780px;margin:0 auto;padding:30px 20px 48px;line-height:1.78;' +
    'font:15px/1.78 -apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;color:var(--text)}' +
    '.ssr-article .ssr-home{margin:0 0 10px;font-size:12.5px}' +
    '.ssr-article .ssr-home a{color:var(--muted);text-decoration:none}' +
    '.ssr-article h1{font-size:23px;line-height:1.35;margin:0 0 8px;color:var(--text)}' +
    '.ssr-article .ssr-meta{display:block;color:var(--muted);font-size:12.5px;margin-bottom:18px}' +
    '.ssr-article .ssr-body p{margin:0 0 12px}' +
    '.ssr-article .ssr-body h2{font-size:18px;margin:20px 0 8px}' +
    '.ssr-article .ssr-body h3{font-size:16px;margin:16px 0 6px}' +
    '.ssr-article .ssr-body blockquote{margin:12px 0;padding:4px 14px;border-left:3px solid var(--line);color:var(--muted)}' +
    '.ssr-article .ssr-body pre{overflow:auto;padding:12px 14px;border-radius:9px;background:#1b1c21;color:#e8e8ea;font-size:12.5px}' +
    '.ssr-article .ssr-body code{font-family:ui-monospace,Consolas,monospace;font-size:.92em}' +
    '.ssr-article .ssr-body img{max-width:100%;height:auto;border-radius:10px;display:block;margin:10px 0}' +
    '.ssr-article .ssr-body del{opacity:.7}' +
    '.ssr-article .ssr-body mark{background:rgba(250,204,21,.38);padding:0 3px;border-radius:3px}' +
    '.ssr-article .ssr-body .md-table{overflow-x:auto;margin:12px 0}' +
    '.ssr-article .ssr-body table{border-collapse:collapse;width:100%;font-size:13px}' +
    '.ssr-article .ssr-body th,.ssr-article .ssr-body td{border:1px solid var(--line);padding:6px 10px}' +
    '.ssr-article .ssr-body th{background:rgba(128,128,128,.09);font-weight:600}' +
    '.ssr-article .ssr-body .code-block{margin:12px 0;border-radius:10px;overflow:hidden;background:#1b1c21}' +
    '.ssr-article .ssr-body .code-head{display:flex;justify-content:space-between;padding:5px 10px 5px 14px;font-size:11.5px;color:#9aa0ad;background:rgba(255,255,255,.04)}' +
    '.ssr-article .ssr-body .code-copy{border:1px solid rgba(255,255,255,.18);background:transparent;color:#c9ced8;font-size:11.5px;padding:2px 9px;border-radius:6px}' +
    '.ssr-article .ssr-body .code-block pre{margin:0;border-radius:0;padding:12px 14px;color:#e4e6eb}' +
    '.hl-k{color:#c792ea}.hl-s{color:#a5d6a7}.hl-c{color:#8b93a1;font-style:italic}.hl-n{color:#f6c177}' +

    '.ssr-article .ssr-body a{color:var(--accent)}' +
    '.ssr-article .ssr-back{margin-top:28px;font-size:13px}' +
    '</style>';

  html = html.replace('</head>', css + '\n</head>');
  html = html.replace('</body>', block + '</body>');

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=60'
    }
  });
}
