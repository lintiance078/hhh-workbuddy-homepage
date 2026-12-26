/* /api/messages —— 留言板
 *
 * GET    → 最近 100 条留言（按时间从旧到新）：{ ok, messages: [{id,name,content,created}] }
 * POST   → 发一条留言：{ name?, content }
 *          同一个 IP 10 分钟内最多 5 条，超了 429
 * DELETE ?id=123（仅管理员，带 Bearer token）
 *
 * 留言只做纯文本存储，前端用 textContent 渲染，不解析 HTML/Markdown。
 */
import { isAdmin, json } from './_auth.js';

const MAX_NAME = 16;
const MAX_LEN = 500;
const WINDOW = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

async function ipHash(request){
  const raw = request.headers.get('CF-Connecting-IP') || request.headers.get('x-forwarded-for') || '0.0.0.0';
  const ip = raw.split(',')[0].trim();
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hhh-msg|' + ip));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
}

export async function onRequestGet({ env }){
  try{
    const { results } = await env.DB.prepare(
      'SELECT id, name, content, created FROM messages ORDER BY id DESC LIMIT 100'
    ).all();
    return json({ ok: true, messages: (results || []).reverse() });
  }catch(e){
    /* 老库还没建表：当空留言板 */
    return json({ ok: true, messages: [] });
  }
}

export async function onRequestPost({ request, env }){
  let body = {};
  try{ body = await request.json(); }catch(e){
    return json({ ok: false, error: '请求体不是合法 JSON' }, 400);
  }
  const rawName = String(body.name || '').trim();
  const content = String(body.content || '').trim();
  if (!content) return json({ ok: false, error: '说点什么再发吧' }, 400);
  /* 超长直接拒绝，不做静默截断——不然用户以为发出去了，实际后半截没了 */
  if (rawName.length > MAX_NAME){
    return json({ ok: false, error: '昵称最多 ' + MAX_NAME + ' 个字，现在有 ' + rawName.length + ' 个字' }, 400);
  }
  if (content.length > MAX_LEN){
    return json({ ok: false, error: '留言最多 ' + MAX_LEN + ' 字，现在有 ' + content.length + ' 字，删掉一点再发' }, 400);
  }
  const name = rawName || '路人';

  const now = Date.now();
  const iph = await ipHash(request);

  try{
    const r = await env.DB.prepare(
      'SELECT COUNT(*) AS c FROM messages WHERE ip_hash = ? AND created > ?'
    ).bind(iph, now - WINDOW).first();
    if (r && Number(r.c) >= MAX_PER_WINDOW){
      return json({ ok: false, error: '发得太快了，歇几分钟再来' }, 429);
    }
    const res = await env.DB.prepare(
      'INSERT INTO messages (name, content, created, ip_hash) VALUES (?, ?, ?, ?)'
    ).bind(name, content, now, iph).run();
    const id = (res && res.meta && res.meta.last_row_id) || 0;
    return json({ ok: true, message: { id, name, content, created: now } });
  }catch(e){
    return json({ ok: false, error: '留言没存上：' + e.message }, 500);
  }
}

export async function onRequestDelete({ request, env }){
  if (!await isAdmin(request, env)){
    return json({ ok: false, error: '没登录，不能删' }, 401);
  }
  const id = parseInt(new URL(request.url).searchParams.get('id') || '', 10);
  if (!id) return json({ ok: false, error: '缺少 id' }, 400);
  try{
    await env.DB.prepare('DELETE FROM messages WHERE id = ?').bind(id).run();
  }catch(e){
    return json({ ok: false, error: '删除失败：' + e.message }, 500);
  }
  return json({ ok: true });
}
