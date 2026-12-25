/* /api/post-stats —— 文章阅读量与点赞
 *
 * GET  ?id=<文章id>   → { ok, views, likes, liked }
 * POST { id, action: 'view' | 'like' | 'unlike' } → 同上
 *
 * 规则：
 *   · 阅读量：前端每个会话对每篇只 POST 一次 view（sessionStorage 去重），刷新走 GET
 *   · 点赞：同一访客（匿名 visitorId，退化为 IP 哈希）对同一篇只算一次；liked 告诉前端这颗心亮不亮
 *   · 访客只能给「已发布且没关分享」的文章计数，草稿/隐藏返回 404
 *   · 表还没建时 GET 返回 0，POST 报错但不影响页面
 */
import { isAdmin, json } from './_auth.js';

async function whoOf(request, postId){
  /* 优先用前端 localStorage 里的匿名 visitorId：手机切网/换出口 IP 也不会丢点赞；
     没带（老客户端 / 脚本）就退回 IP 哈希 */
  const vid = (request.headers.get('X-Visitor-Id') || '').trim();
  let base;
  if (/^[A-Za-z0-9_-]{8,64}$/.test(vid)){
    base = 'vid:' + vid;
  }else{
    const raw = request.headers.get('CF-Connecting-IP') || request.headers.get('x-forwarded-for') || '0.0.0.0';
    base = 'ip:' + raw.split(',')[0].trim();
  }
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hhh-like|' + base + '|' + postId));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

async function canSee(env, id, admin){
  let row = null;
  try{
    row = await env.DB.prepare('SELECT status, shareable FROM posts WHERE id = ?').bind(id).first();
  }catch(e){
    return false;
  }
  if (!row) return false;
  if (admin) return true;
  return row.status === 'published' && !(row.shareable === 0 || row.shareable === false);
}

async function readCounts(env, id, who){
  let st = null;
  try{
    st = await env.DB.prepare('SELECT views, likes FROM post_stats WHERE post_id = ?').bind(id).first();
  }catch(e){}
  let liked = false;
  if (who){
    try{
      const r = await env.DB.prepare('SELECT 1 AS x FROM post_likes WHERE post_id = ? AND who = ?').bind(id, who).first();
      liked = !!r;
    }catch(e){}
  }
  return {
    ok: true,
    views: (st && Number(st.views)) || 0,
    likes: (st && Number(st.likes)) || 0,
    liked
  };
}

export async function onRequestGet({ request, env }){
  const id = (new URL(request.url).searchParams.get('id') || '').trim().slice(0, 80);
  if (!id) return json({ ok: false, error: '缺少文章 id' }, 400);
  if (!await canSee(env, id, await isAdmin(request, env))){
    return json({ ok: false, error: '文章不存在或不可见' }, 404);
  }
  return json(await readCounts(env, id, await whoOf(request, id)));
}

export async function onRequestPost({ request, env }){
  let body = {};
  try{ body = await request.json(); }catch(e){
    return json({ ok: false, error: '请求体不是合法 JSON' }, 400);
  }
  const id = String(body.id || '').trim().slice(0, 80);
  const action = String(body.action || '').trim();
  if (!id) return json({ ok: false, error: '缺少文章 id' }, 400);
  if (!['view', 'like', 'unlike'].includes(action)){
    return json({ ok: false, error: 'action 只能是 view / like / unlike' }, 400);
  }
  if (!await canSee(env, id, await isAdmin(request, env))){
    return json({ ok: false, error: '文章不存在或不可见' }, 404);
  }
  const who = await whoOf(request, id);

  try{
    if (action === 'view'){
      await env.DB.prepare(
        'INSERT INTO post_stats (post_id, views, likes) VALUES (?, 1, 0) ' +
        'ON CONFLICT(post_id) DO UPDATE SET views = views + 1'
      ).bind(id).run();
    }else if (action === 'like'){
      const r = await env.DB.prepare(
        'INSERT OR IGNORE INTO post_likes (post_id, who, created) VALUES (?, ?, ?)'
      ).bind(id, who, Date.now()).run();
      if (r && r.meta && r.meta.changes > 0){
        await env.DB.prepare(
          'INSERT INTO post_stats (post_id, views, likes) VALUES (?, 0, 1) ' +
          'ON CONFLICT(post_id) DO UPDATE SET likes = likes + 1'
        ).bind(id).run();
      }
    }else{
      const r = await env.DB.prepare(
        'DELETE FROM post_likes WHERE post_id = ? AND who = ?'
      ).bind(id, who).run();
      if (r && r.meta && r.meta.changes > 0){
        await env.DB.prepare(
          'UPDATE post_stats SET likes = MAX(likes - 1, 0) WHERE post_id = ?'
        ).bind(id).run();
      }
    }
  }catch(e){
    return json({ ok: false, error: '计数失败：' + e.message }, 500);
  }

  return json(await readCounts(env, id, who));
}
