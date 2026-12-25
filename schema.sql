-- 个人主页 · 网站资料表
--
-- 存管理员改过的站名、简介、标语。
-- 只有一行（id 固定为 'main'），用 INSERT OR REPLACE 覆盖更新。
-- 所有人可读（GET），只有管理员能写（PUT）。
CREATE TABLE IF NOT EXISTS profile (
  id      TEXT PRIMARY KEY,
  name    TEXT DEFAULT '',
  about   TEXT DEFAULT '',
  slogan  TEXT DEFAULT '',
  updated INTEGER NOT NULL
);

-- 站点计数表（访问次数等）
-- /api/visits POST 时对 key='visits' 做 +1；GET 只读。
CREATE TABLE IF NOT EXISTS stats (
  key   TEXT PRIMARY KEY,
  value INTEGER NOT NULL DEFAULT 0
);
