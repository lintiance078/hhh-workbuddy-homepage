/* /api/profile
 *
 * GET  —— 获取网站资料（站名、简介、标语）
 *   · 所有人可读，不需要登录
 *   · 返回 { ok, profile: { name, about, slogan } }
 *   · 数据库里没有就返回空字符串，前端会退回 CONFIG 默认值
 *
 * PUT  —— 更新网站资料（仅管理员）
 *   请求体：{ name, about, slogan }
 *   需要 Bearer token 认证
 */
import { isAdmin, json } from './_auth.js';

export async function onRequestGet({ env }){
  let profile = { name: '', about: '', slogan: '' };
  try{
    const { results } = await env.DB.prepare(
      'SELECT name, about, slogan FROM profile WHERE id = ?'
    ).bind('main').all();
    if (results && results.length){
      const r = results[0];
      profile = {
        name: r.name || '',
        about: r.about || '',
        slogan: r.slogan || ''
      };
    }
  }catch(e){
    /* 表可能还没建（老库），返回空让前端用默认值 */
  }
  return json({ ok: true, profile });
}

export async function onRequestPut({ request, env }){
  if (!await isAdmin(request, env)){
    return json({ ok: false, error: '没登录，不能改' }, 401);
  }

  let body = {};
  try{ body = await request.json(); }catch(e){
    return json({ ok: false, error: '请求体不是合法 JSON' }, 400);
  }

  const name   = String(body.name || '').trim().slice(0, 100);
  const about  = String(body.about || '').trim().slice(0, 5000);
  const slogan = String(body.slogan || '').trim().slice(0, 500);

  if (!name){
    return json({ ok: false, error: '网站名称不能空着' }, 400);
  }

  try{
    await env.DB.prepare(
      'INSERT OR REPLACE INTO profile (id, name, about, slogan, updated) VALUES (?, ?, ?, ?, ?)'
    ).bind('main', name, about, slogan, Date.now()).run();
  }catch(e){
    return json({ ok: false, error: '保存失败：' + e.message }, 500);
  }

  return json({ ok: true, profile: { name, about, slogan } });
}
