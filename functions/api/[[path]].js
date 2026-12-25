/* /api/* 兜底：没匹配到具体接口的请求，一律回 404 JSON。
 *
 * 没有这个文件时，Cloudflare Pages 会把未知路径回退成首页 HTML（200 text/html），
 * 监控和前端 fetch 都会把「接口不存在」误当成成功拿到页面。
 * 具体路由（/api/posts、/api/login…）优先于这个 catch-all，不会被它抢走。
 */
export function onRequest(context){
  let path = '/api';
  try{ path = new URL(context.request.url).pathname; }catch(e){}
  return new Response(
    JSON.stringify({ ok: false, error: '接口不存在：' + path }),
    {
      status: 404,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
      }
    }
  );
}
