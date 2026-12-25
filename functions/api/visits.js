/* /api/visits
 *
 * GET  —— 读当前到访计数：{ ok, count }
 * POST —— 到访 +1，并返回最新计数：{ ok, count }
 *   一个会话前端只调一次 POST（sessionStorage 去重），刷新走 GET。
 *
 * 计数存在 D1 的 stats 表（key = 'visits'）。
 * 表还没建（老库）时 GET 返回 0、POST 报错但不影响页面。
 */
import { json } from './_auth.js';

const KEY = 'visits';

async function readCount(env){
  try{
    const row = await env.DB.prepare(
      'SELECT value FROM stats WHERE key = ?'
    ).bind(KEY).first();
    return (row && typeof row.value === 'number') ? row.value : 0;
  }catch(e){
    return 0;
  }
}

export async function onRequestGet({ env }){
  return json({ ok: true, count: await readCount(env) });
}

export async function onRequestPost({ env }){
  try{
    await env.DB.prepare(
      "INSERT INTO stats (key, value) VALUES (?, 1) " +
      "ON CONFLICT(key) DO UPDATE SET value = value + 1"
    ).bind(KEY).run();
  }catch(e){
    return json({ ok: false, error: '计数失败：' + e.message }, 500);
  }
  return json({ ok: true, count: await readCount(env) });
}
