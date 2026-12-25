/* /api/friends —— 友链
 *
 * GET    → { ok, friends: [{id,name,url,desc,sort}] }（按 sort 再按 id）
 * POST   → 新增（仅管理员）：{ name, url, desc?, sort? }
 * PUT    → 修改（仅管理员）：{ id, name, url, desc?, sort? }
 * DELETE ?id=123（仅管理员）
 */
import { isAdmin, json } from './_auth.js';

function cleanUrl(u){
  const s = String(u || '').trim();
  if (!/^https?:\/\/[^\s"'<>]+$/i.test(s)) return '';
  return s.slice(0, 300);
}

/* 从请求体里取出并校验字段，POST / PUT 共用 */
function readBody(body){
  const name = String(body.name || '').trim().slice(0, 30);
  const url = cleanUrl(body.url);
  const desc = String(body.desc || '').trim().slice(0, 80);
  const sort = parseInt(body.sort, 10) || 0;
  return { name, url, desc, sort };
}

export async function onRequestGet({ env }){
  try{
    const { results } = await env.DB.prepare(
      'SELECT id, name, url, desc, sort FROM friends ORDER BY sort ASC, id ASC'
    ).all();
    return json({ ok: true, friends: results || [] });
  }catch(e){
    return json({ ok: true, friends: [] });
  }
}

export async function onRequestPost({ request, env }){
  if (!await isAdmin(request, env)){
    return json({ ok: false, error: '没登录，不能加' }, 401);
  }
  let body = {};
  try{ body = await request.json(); }catch(e){
    return json({ ok: false, error: '请求体不是合法 JSON' }, 400);
  }
  const { name, url, desc, sort } = readBody(body);
  if (!name) return json({ ok: false, error: '站点名不能空着' }, 400);
  if (!url) return json({ ok: false, error: '网址要以 http:// 或 https:// 开头' }, 400);
  try{
    const res = await env.DB.prepare(
      'INSERT INTO friends (name, url, desc, sort) VALUES (?, ?, ?, ?)'
    ).bind(name, url, desc, sort).run();
    return json({ ok: true, id: (res && res.meta && res.meta.last_row_id) || 0 });
  }catch(e){
    return json({ ok: false, error: '添加失败：' + e.message }, 500);
  }
}

export async function onRequestPut({ request, env }){
  if (!await isAdmin(request, env)){
    return json({ ok: false, error: '没登录，不能改' }, 401);
  }
  let body = {};
  try{ body = await request.json(); }catch(e){
    return json({ ok: false, error: '请求体不是合法 JSON' }, 400);
  }
  const id = parseInt(body.id, 10);
  if (!id) return json({ ok: false, error: '缺少 id' }, 400);
  const { name, url, desc, sort } = readBody(body);
  if (!name) return json({ ok: false, error: '站点名不能空着' }, 400);
  if (!url) return json({ ok: false, error: '网址要以 http:// 或 https:// 开头' }, 400);
  try{
    const res = await env.DB.prepare(
      'UPDATE friends SET name = ?, url = ?, desc = ?, sort = ? WHERE id = ?'
    ).bind(name, url, desc, sort, id).run();
    if (res && res.meta && res.meta.changes === 0){
      return json({ ok: false, error: '这条友链不存在了，刷新一下' }, 404);
    }
  }catch(e){
    return json({ ok: false, error: '保存失败：' + e.message }, 500);
  }
  return json({ ok: true });
}

export async function onRequestDelete({ request, env }){
  if (!await isAdmin(request, env)){
    return json({ ok: false, error: '没登录，不能删' }, 401);
  }
  const id = parseInt(new URL(request.url).searchParams.get('id') || '', 10);
  if (!id) return json({ ok: false, error: '缺少 id' }, 400);
  try{
    await env.DB.prepare('DELETE FROM friends WHERE id = ?').bind(id).run();
  }catch(e){
    return json({ ok: false, error: '删除失败：' + e.message }, 500);
  }
  return json({ ok: true });
}
