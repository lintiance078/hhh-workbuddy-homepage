/* /sitemap.xml —— 动态站点地图
 *
 * 首页 + 三个固定标签页 + 所有「已发布且没关分享」的文章（?post=<id>）。
 * 草稿 / 已隐藏 / 关闭分享的都不列：访客点开要么看不到要么 404，别引导爬虫去抓。
 * 文章存在 D1 里，所以用 Pages Function 现查；查库失败就只输出固定页，不让整张图挂掉。
 */
const SITE = 'https://hhh-workbuddy-homepage.pages.dev';

const STATIC_PAGES = [
  { path: '/',            pri: '1.0', freq: 'daily'   },
  { path: '/?tab=blog',   pri: '0.8', freq: 'daily'   },
  { path: '/?tab=about',  pri: '0.6', freq: 'monthly' },
  { path: '/?tab=tools',  pri: '0.6', freq: 'monthly' }
];

function esc(s){
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

/* D1 里的时间戳是毫秒（Date.now()）；转成 sitemap 要的 W3C 格式 */
function isoDate(ms){
  const n = Number(ms);
  if (!isFinite(n) || n <= 0) return '';
  try{ return new Date(n).toISOString().slice(0, 10); }catch(e){ return ''; }
}

function urlEntry(loc, lastmod, freq, pri){
  return '  <url>' +
    '<loc>' + esc(loc) + '</loc>' +
    (lastmod ? '<lastmod>' + lastmod + '</lastmod>' : '') +
    (freq ? '<changefreq>' + freq + '</changefreq>' : '') +
    (pri ? '<priority>' + pri + '</priority>' : '') +
    '</url>';
}

export async function onRequestGet({ env }){
  const lines = [];
  for (const p of STATIC_PAGES){
    lines.push(urlEntry(SITE + p.path, '', p.freq, p.pri));
  }

  try{
    const { results } = await env.DB.prepare(
      "SELECT id, updated FROM posts " +
      "WHERE status = 'published' AND COALESCE(shareable, 1) != 0 " +
      "ORDER BY updated DESC LIMIT 500"
    ).all();
    for (const r of (results || [])){
      if (!r || !r.id) continue;
      lines.push(urlEntry(SITE + '/?post=' + encodeURIComponent(r.id),
                          isoDate(r.updated), 'weekly', '0.7'));
    }
  }catch(e){
    /* 数据库挂了也照常返回固定页；不要因为 sitemap 把整站报错 */
  }

  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    lines.join('\n') + '\n</urlset>\n';

  return new Response(xml, {
    headers: {
      'content-type': 'application/xml; charset=utf-8',
      'cache-control': 'public, max-age=1800'
    }
  });
}
