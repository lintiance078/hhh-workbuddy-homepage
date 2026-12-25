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

-- ===== P1-4 互动 =====

-- 文章互动计数：每篇一行，views = 阅读量，likes = 点赞数
CREATE TABLE IF NOT EXISTS post_stats (
  post_id TEXT PRIMARY KEY,
  views   INTEGER NOT NULL DEFAULT 0,
  likes   INTEGER NOT NULL DEFAULT 0
);

-- 点赞去重：同一访客（IP 哈希）对同一篇只算一次
CREATE TABLE IF NOT EXISTS post_likes (
  post_id TEXT NOT NULL,
  who     TEXT NOT NULL,
  created INTEGER NOT NULL,
  PRIMARY KEY (post_id, who)
);

-- 留言板
CREATE TABLE IF NOT EXISTS messages (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  name    TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL,
  created INTEGER NOT NULL,
  ip_hash TEXT NOT NULL DEFAULT ''
);

-- 友链：管理员通过 /api/friends 增删
CREATE TABLE IF NOT EXISTS friends (
  id    INTEGER PRIMARY KEY AUTOINCREMENT,
  name  TEXT NOT NULL,
  url   TEXT NOT NULL,
  desc  TEXT NOT NULL DEFAULT '',
  sort  INTEGER NOT NULL DEFAULT 0
);
