/* /rss.xml —— 动态生成 RSS 2.0
 *
 * 只列「已发布且没关分享」的文章（跟 sitemap 同一套规则），最多 50 篇。
 * 文章链接指向 /post/<id>（服务端直出页），阅读器 / 归档工具都能抓。
 */
const SITE = 'https://hhh-workbuddy-homepage.pages.dev';

function escXml(s){
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

/* 正文转纯文字摘要：去掉代码块、图片/链接语法和 markdown 记号 */
function plainExcerpt(body, n){
  const t = String(body || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`_~|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return t.slice(0, n || 180);
}

export async function onRequestGet({ env }){
  let posts = [];
  let profile = null;
  try{
    const r = await env.DB.prepare(
      "SELECT id, title, body, tags, created, updated FROM posts " +
      "WHERE status = 'published' AND (shareable IS NULL OR shareable != 0) " +
      "ORDER BY updated DESC LIMIT 50"
    ).all();
    posts = r.results || [];
  }catch(e){ /* 表不存在 / 查库失败：返回只有频道信息的 RSS */ }
  try{
    profile = await env.DB.prepare(
      'SELECT name, about FROM profile WHERE id = ?'
    ).bind('main').first();
  }catch(e){}

  const name = (profile && profile.name) || '林天策大王666';
  const about = (profile && profile.about) || '个人主页 · 博客';

  const items = posts.map(p => {
    const link = SITE + '/post/' + encodeURIComponent(p.id);
    const desc = plainExcerpt(p.body, 180);
    const date = new Date((p.updated || p.created) || Date.now()).toUTCString();
    const tags = String(p.tags || '').split(',').map(x => x.trim()).filter(Boolean)
      .map(t => '      <category>' + escXml(t) + '</category>').join('\n');
    return [
      '    <item>',
      '      <title>' + escXml(p.title || '') + '</title>',
      '      <link>' + escXml(link) + '</link>',
      '      <guid isPermaLink="true">' + escXml(link) + '</guid>',
      '      <pubDate>' + date + '</pubDate>',
      '      <description>' + escXml(desc) + '</description>',
      tags,
      '    </item>'
    ].filter(Boolean).join('\n');
  }).join('\n');

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>' + escXml(name + ' · 博客') + '</title>',
    '    <link>' + SITE + '/?tab=blog</link>',
    '    <atom:link href="' + SITE + '/rss.xml" rel="self" type="application/rss+xml"/>',
    '    <description>' + escXml(about) + '</description>',
    '    <language>zh-CN</language>',
    '    <lastBuildDate>' + new Date().toUTCString() + '</lastBuildDate>',
    items,
    '  </channel>',
    '</rss>',
    ''
  ].filter(Boolean).join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=1800'
    }
  });
}
