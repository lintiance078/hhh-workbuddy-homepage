'use strict';
/* ═══════════ 配置：想改内容只动这里 ═══════════ */
const CONFIG = {
  name: '林天策大王666',
  /* 想换邮箱只改这里；想在「关于」页多个邮箱就往数组里加。
     换了之后记得同步改下方 OG 描述里的联系方式（没有的话不用管）。 */
  emails: ['3043348830@qq.com'],
  since: '2024-06-01',                        // 建站日期
  about: '喜欢折腾代码，主要玩 SillyTavern 角色卡、Minecraft 整合包和各种自用小工具。东西不多，但都是自己用得上的。',
  contacts: [
    { label: 'GitHub', url: 'https://github.com/lintiance078' },
    { label: 'Bilibili', url: '' },           // 不用就留空，自动隐藏
    { label: 'Telegram', url: '' }             // 不配置，自动隐藏
  ],
  slogan: ['喜欢折腾代码', '把小事做好', '正在写点什么'],
  /* ═══ 折腾日志 ═══
     给访客看的"这个站是怎么长出来的"。写法是有意口语化的：
     记的是过程里真实卡住的地方，不是一串版本号。

     ⚠️ 隐私红线：这里的内容**所有人可见**，绝不要写
     密码 / token / 密钥名 / APP_SECRET / 数据库 ID / 后台地址 / 邮箱。
     想写"改了配置"就写"改了配置"，别写改成什么。 */
  log: [
    {
      date: '2026.12.23',
      title: '给一个用了一年的站，补六样"现代感"',
      tags: ['现代增强', '细节'],
      body: [
        '被人问了一句"你这站跟上时代了吗"，回头一查，差了六样：尊重系统的"减少动态效果"、切页面时的过渡、深浅色跟随系统、更细腻的配色、按容器宽度而不是屏幕宽度适配、手机上把导航挪到底部。都不难，但每一件都有自己的坑。',
        '容器查询那条最有意思：规则写对了，就是不生效。查了半天是优先级——一条更"重"的宽屏规则在后面把它盖住了，加了层壳才压回去。手机底栏也费劲：因为卡片会做 3D 倾斜，而倾斜用的那个 transform 会让里面的"固定定位"改成相对卡片定位，底栏直接跑偏，所以窄屏干脆把倾斜关掉。',
        '还有个小教训：颜色写法换成了新的色域语法，但一定要留旧的十六进制值兜底，不支持的浏览器不至于两眼一抹黑。'
      ]
    },
    {
      date: '2026.12.17',
      title: '把密钥请出代码库，仓库才敢公开',
      tags: ['安全', '重构'],
      body: [
        '仓库之前一直是私有的，原因很实在：配置文件里躺着后台密码和一串签名用的密钥。想公开，就得先把它们挪走。',
        '第一反应是把配置文件删了、全走平台后台的面板配置——结果一部署，后台配的东西全没了。这里有个机制：仓库里只要存在那个配置文件，它就会整个覆盖后台面板的值，删掉文件再部署等于把后台清空。这个坑早些时候就踩过一次，没想到还能踩第二次。',
        '最后的解法是搬进数据库表：密码和密钥各存一行，后端启动时去读，配置文件里只剩下一个数据库绑定。顺手把密码和密钥都换成了新的，旧的全部作废。现在公开仓库里翻一遍，什么都翻不到。'
      ]
    },
    {
      date: '2026.10.19',
      title: '三个"小问题"，一个都不小',
      tags: ['修 bug', '线上'],
      body: [
        '一晚上收了三条线上反馈。第一条，旧的工具明明已经删了，首页还能看到它的影子——模板里散落着几个节点没跟着删干净，留了个空壳在那渲染。第二条，新工具的卡片图标显示成乱码方块，是图标字体没加载对，干脆换成不依赖字体的图标。',
        '第三条最阴：管理员改了"关于"里的文字，自己刷新是好的，换台设备就变回旧的。原因是保存只写进了浏览器的本地存储，压根没发到服务器。补了一个保存接口，读公开、写只认管理员——以前那些改资料的操作其实也一样，得一起补上。'
      ]
    },
    {
      date: '2026.10.06',
      title: '访客双击了一下头像，把站名改了',
      tags: ['安全', '已修'],
      body: [
        '这个是自己撞出来的：双击头像本来只该管理员能编辑，结果访客点也能打开编辑框，改完站名和简介真就存下来了。',
        '翻代码发现不是没做权限，是漏了一处——别的地方都查了登录状态，偏偏打开资料框这里忘了。修法是抽一个判断函数，开框时拦一道、点保存时再拦一道。只拦显示不够，按钮可以藏，请求拦不住。',
        '本地直接打开文件那种情况不拦，本来就是设计成这样——自己改着玩，不用登录。'
      ]
    },
    {
      date: '2026.10.06',
      title: '工具箱换血：世界状态换成 AI 文生图',
      tags: ['新功能', '重构'],
      body: [
        '把原来占着工具箱一个格子的星际战甲世界状态换成了 AI 文生图。世界状态那个功能数据源不太稳，好几个接口一请求就是 403，机房 IP 直接被拦在外面，与其天天修不如换个更实用的。',
        '文生图这块是拿一个成熟的独立程序改的，不是从零写。主要工作量在"塞进去"——原来的 CSS 变量和主页撞了五个，类名撞了六个，ID 撞了一个。全部加了作用域前缀，把 :root 改成 #tool-aiimg，类名统一加前缀，JS 里的 getElementById 改成容器内查询。改完之后主页其他地方一点没受影响。',
        '功能保留了原版的全部：API Key 管理、提示词输入（支持负向提示词）、尺寸预设、生成数量、随机种子、水印开关、历史记录、灯箱查看、配置导入导出。默认接的是火山方舟的豆包 Seedream 4.5，也可以换成任何 OpenAI 兼容的接口。'
      ]
    },
    {
      date: '2026.10.05',
      title: '搜不到东西的 bug，根子比想象得深',
      tags: ['修 bug', '思路重构'],
      body: [
        '测试时发现搜「歼灭」和「钢铁」都是零结果，搜「希图斯」更怪——卡片出来了，里面一条内容也没有。',
        '一开始以为是漏加关键词，查下去才发现老写法是"每个模块自己拼一个搜索用的字符串"。这个做法有三个死角：派系在数据里是英文，用户搜中文永远命中不了；「钢铁」是从一个布尔值来的，压根没有对应的英文可以拼进索引；而「白天 / 温暖」这种更是渲染那一刻才算出来的，数据里根本不存在。',
        '干脆推翻重做：渲染每条内容时，把**真正会显示出去的文字**自动登记一遍，中文标签、状态词天生就能搜。顺手把宽屏裂缝右边的空白、手机上名字被挤成四行也一起收拾了。'
      ]
    },
    {
      date: '2026.10.05',
      title: '为什么截图里那些字还是英文',
      tags: ['翻译', '较真'],
      body: [
        '被问了一次「这些地方为什么没翻译」，回去翻代码才发现不是漏做，是匹配方式太死。手上那份官方中文表有九千多条，但它是**整句精确匹配**的——接口给的句子只要差一个介词、或者数字不一样，就一条都对不上。',
        '比如同样是「在精英圣殿突袭里完成 8 个区域」，官方表收录的是另一个介词版本；「生存超过 20 分钟」这种，表里只有 30 分钟和 60 分钟的写法。',
        '于是改成三级降级：先整句查，查不到就把长词组整块换掉，再不行才逐词拼。规矩是——三级下来一个词都没换成，就老实留着英文原句，不硬翻。硬翻出来的中文比英文更难懂。'
      ]
    },
    {
      date: '2026.10.05',
      title: '游戏官方自己漏配的文案',
      tags: ['翻译', '意外发现'],
      body: [
        '翻午夜电波的时候撞见几条诡异的东西，长得像「SeasonWeeklyCompleteRace」这样。查了半天确认不是我这边的解析出问题——是游戏方自己没配说明文案，接口就把内部代码原样甩出来了。',
        '这种东西摆给用户看很莫名，所以加了一条判断：一串驼峰、或者带 unknown 字样的，就识别成内部代码，换成一句人话，原始代码降级成小字副标题——将来对不上时还能回头查。'
      ]
    },
    {
      date: '2026.10.05',
      title: '一个自己没料到的安全疏漏',
      tags: ['安全', '已修'],
      body: [
        '这个值得单独记一条。文章有三种状态：草稿、已隐藏、已发布，后两种普通访客看不到——但"看不到"只是显示层面的事。',
        '实际排查时发现，访客身份的请求虽然被正确降级了，可那条查询语句**还是把正文全文取出来一并返回了**。也就是说没写完的草稿，内容其实是能被拿到的。修法是让访客那条分支的查询根本不取正文字段。',
        '教训很直白：权限降级不能只改显示层，取数据的语句得跟着一起降。'
      ]
    },
    {
      date: '2026.10.04',
      title: '部署这件事，比写代码耗时间',
      tags: ['部署', '踩坑 5 个'],
      body: [
        '代码写完推上去，构建失败、接口 500，来回折腾了大半天。后来一个一个捋：子目录里的文件引用上一层的写法不对；绑定配置里填的是占位符；最隐蔽的一个是——仓库里只要放了配置文件，它就会**覆盖后台面板里配好的环境变量**，面板上看着都在，实际生效的全是文件里的那份。',
        '还有一个更好笑的：某个绑定名被平台占用了，得换个名字才行。最后测试脚本请求被拦，是因为平台的反爬在查 User-Agent，脚本老老实实报上浏览器身份就通了。'
      ]
    },
    {
      date: '2026.10.04',
      title: '从零开始：一个文件、一个博客、一个入口',
      tags: ['起点'],
      body: [
        '最开始就一个要求——做成一个 html 文件、双击就能跑。于是整个前端就真的是一个文件，没有框架也没有构建步骤，改一行推一下就完事。代价是文件越来越大（现在已经三百多 KB），改的时候得小心别碰坏别处。',
        '登录入口故意做得不像登录：页脚那个"已运行多少天"的数字，连点五下会亮一下，再点两下变成密码框。这样访客看不出这站能登录。文章分草稿 / 已隐藏 / 已发布三种状态，草稿箱那个标签页游客根本看不见。',
        '还顺手加了双模式：连得上后端就走云端存文章，直接把文件拖进浏览器打开就自动降级，全部存本地，权限全开——自己改着玩的时候不用起服务。'
      ]
    },
    {
      date: '更早',
      title: '之前这个站在干嘛',
      tags: [],
      body: [
        '2026.09 —— 加上便签墙、待办清单和几个自用的小工具；',
        '2026.08 —— 开始折腾个人主页，主题色、背景特效这些东西反复调了好几轮；',
        '再往前 —— 收集一些自己用得上的小东西，慢慢攒成现在这个样子。'
      ]
    }
  ],
  /* 时间线（旧版首页简版，保留数据兼容） */
  timeline: [
    { date: '2026.10', text: '主页整合改版：关于+赞赏、便签+待办、工具箱' },
    { date: '2026.09', text: '加上待办、便签和翻译工具' },
    { date: '2026.08', text: '开始折腾个人主页' }
  ],
  fallbackQuotes: [
    '慢慢来，比较快。',
    '先完成，再完美。',
    '折腾本身就是意义。',
    '今天也要好好吃饭。'
  ]
};

const $ = s => document.querySelector(s);
const root = document.documentElement;
/* HTML 转义：凡是拼进 innerHTML 的外部数据，一律先过这里。
   定义放在前面，后面的接口数据、Markdown、命令面板都复用它。 */
function escHtml(s){
  return String(s).replace(/[&<>"']/g, c =>
    ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
}
/* 便签/待办的唯一 id：导入去重靠它，老数据没 id 的会被补上 */
let uidSeq = 0;
function uid(){
  uidSeq++;
  return Date.now().toString(36) + '-' + uidSeq.toString(36) + '-' +
         Math.floor(Math.random() * 1679616).toString(36);
}
const store = {
  get(k, d){ try{ const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k, v){
    try{
      localStorage.setItem(k, JSON.stringify(v));
      return true;
    }catch(e){
      /* 配额满了（一般 5MB）。别再默默吞掉——数据丢光主人会懵的。 */
      let full = false;
      try{ full = localStorage.length > 0; }catch(_){ full = true; }
      if (full && !store._warned){
        store._warned = true;
        setTimeout(() => toast('浏览器存储写满了，新内容可能存不住——先去导一份备份，再删些旧文章', 4200), 60);
      }
      return false;
    }
  }
};
/* 启动时探一次底，让主人知道还剩多少余量 */
function storageInfo(){
  let total = 0;
  try{ for (let i = 0; i < localStorage.length; i++){ const k = localStorage.key(i); total += (k.length + (localStorage.getItem(k) || '').length); } }catch(e){}
  return Math.round(total / 1024);
}

/* ═══════════ Toast ═══════════ */
let toastTimer = null;
function toast(msg){
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}

/* ═══════════ 主题（深浅 + 主题色） ═══════════ */
const PALETTES = [
  { id:'slate',  name:'黛蓝', accent:'#5b7a99', accent2:'#8b7aa6', rgb:'91,122,153',  text:'#ffffff', ok:'oklch(0.5679 0.06 248.93)', ok2:'oklch(0.6112 0.0681 302.11)' },
  { id:'pine',   name:'松绿', accent:'#4e7a66', accent2:'#7f9a6b', rgb:'78,122,102',  text:'#ffffff', ok:'oklch(0.5412 0.0582 164.12)', ok2:'oklch(0.653 0.0738 132.43)' },
  { id:'clay',   name:'赭石', accent:'#9a6a4f', accent2:'#b58a5e', rgb:'154,106,79',  text:'#ffffff', ok:'oklch(0.5679 0.0733 50.12)', ok2:'oklch(0.6645 0.0794 66.39)' },
  { id:'mauve',  name:'藕紫', accent:'#7d6b8f', accent2:'#5f7d99', rgb:'125,107,143', text:'#ffffff', ok:'oklch(0.558 0.0585 307.29)', ok2:'oklch(0.5774 0.0554 247.05)' },
  { id:'teal',   name:'灰青', accent:'#5f7d82', accent2:'#4e7a66', rgb:'95,125,130',  text:'#ffffff', ok:'oklch(0.5684 0.0351 208.82)', ok2:'oklch(0.5412 0.0582 164.12)' },
  { id:'wine',   name:'绛红', accent:'#96525a', accent2:'#b08a3e', rgb:'150,82,90',   text:'#ffffff', ok:'oklch(0.5212 0.0908 13.21)', ok2:'oklch(0.6545 0.1045 82.36)' },
  { id:'ginger', name:'姜黄', accent:'#b08a3e', accent2:'#96525a', rgb:'176,138,62',  text:'#ffffff', ok:'oklch(0.6545 0.1045 82.36)', ok2:'oklch(0.5212 0.0908 13.21)' },
  { id:'graphite', name:'石墨', accent:'#6b7280', accent2:'#5b7a99', rgb:'107,114,128', text:'#ffffff', ok:'oklch(0.551 0.0234 264.36)', ok2:'oklch(0.5679 0.06 248.93)' }
];
let accentRGB = '91,122,153';

/* 深浅色三态：'auto' 跟随系统，'dark' / 'light' 是手动钉死。
   老版本存过 'dark'/'light' 的照旧算手动选择，不用迁移。 */
const darkMQ = matchMedia('(prefers-color-scheme: dark)');
let themePref = store.get('theme', 'auto');
if (!['auto','dark','light'].includes(themePref)) themePref = 'auto';
function effectiveTheme(){
  return themePref === 'auto' ? (darkMQ.matches ? 'dark' : 'light') : themePref;
}
function applyTheme(){
  root.dataset.theme = effectiveTheme();
  const dark = root.dataset.theme === 'dark';
  $('#themeBtn').innerHTML = dark
    ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
    : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/></svg>';
}
function setTheme(t){
  themePref = (t === 'light') ? 'light' : 'dark';
  store.set('theme', themePref);
  applyTheme();
  if (settingsBuilt) syncSettings();
}
function setThemePref(v){
  themePref = ['auto','dark','light'].includes(v) ? v : 'auto';
  store.set('theme', themePref);
  applyTheme();
  if (settingsBuilt) syncSettings();
}
/* 系统深浅变了：只有「跟随系统」时才跟着变；手动钉死的不动 */
darkMQ.addEventListener('change', () => { if (themePref === 'auto') applyTheme(); });
function setAccent(id, notify){
  const p = PALETTES.find(x => x.id === id) || PALETTES[0];
  /* 浏览器认 oklch 就用 oklch（跟主题变量一套色系），不认退回 hex */
  const ok = window.CSS && CSS.supports && CSS.supports('color', 'oklch(0.5 0.1 200)');
  root.style.setProperty('--accent', ok ? p.ok : p.accent);
  root.style.setProperty('--accent-2', ok ? p.ok2 : p.accent2);
  root.style.setProperty('--accent-rgb', p.rgb);
  accentRGB = p.rgb;
  store.set('accent', id);
  document.querySelectorAll('.swatch').forEach(s =>
    s.classList.toggle('active', s.dataset.id === p.id));
  if (notify) toast('主题色：' + p.name);
}
/* 调色板 UI */
const pop = $('#palettePop');
PALETTES.forEach(p => {
  const b = document.createElement('button');
  b.className = 'swatch';
  b.dataset.id = p.id;
  b.title = p.name;
  b.style.background = p.accent;
  b.addEventListener('click', () => setAccent(p.id, true));
  pop.appendChild(b);
});
/* 调色板按钮：功能已经并进「设置 → 外观布局」，
   这里不再弹小面板，改成打开设置弹窗并定位到外观那一组。
   （原来的 palette-pop 弹层保留在 DOM 里没删，但不再被打开。） */
$('#paletteBtn').addEventListener('click', e => {
  e.stopPropagation();
  openSettings('appearance');
});
$('#themeBtn').addEventListener('click', () =>
  setTheme(effectiveTheme() === 'dark' ? 'light' : 'dark'));

setAccent(store.get('accent', 'slate'), false);
applyTheme();

/* ═══════════ 视觉特效系统（每项可开关，记住选择） ═══════════ */
const FINE = matchMedia('(pointer:fine)').matches;   /* 手机触屏自动禁用光标/磁性/倾斜 */
/* 系统「减少动态效果」：开了就让粒子/光标/转场全部让路（CSS 那边也兜了一层） */
let REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
reduceMQ.addEventListener('change', e => { REDUCED = e.matches; applyFx(); });
/* 全部特效默认关闭：先让老机器跑满帧，主人想开哪项在设置里自己点。
   ——想要以前那种一进来就闪的观感，把下面的 false 改成 true 即可。 */
const FX_DEFAULT = {
  particles:false, glow:false, glass:false, cursor:false, magnetic:false,
  tilt:false, ring:false, noise:false, loader:false,
  cursorStyle:'dot-ring'
};
const CUR_STYLES = [
  ['dot-ring','圆点 · 光环'],
  ['ring','简约圆环'],
  ['cross','十字准星'],
  ['orb','渐变光球'],
  ['trail','拖尾光点']
];
const FX_LIST = [
  ['particles','粒子连线动画'],
  ['glow','渐变光斑背景'],
  ['glass','毛玻璃质感'],
  ['cursor','自定义光标'],
  ['magnetic','磁性按钮'],
  ['tilt','卡片 3D 倾斜'],
  ['ring','头像旋转光环'],
  ['noise','噪点纹理'],
  ['loader','开场加载动画']
];
const FX = Object.assign({}, FX_DEFAULT, store.get('fx', {}));
/* 一次性迁移：老版本默认九项全开，主人已经访问过的浏览器里存着 true，
   这里强制刷成新默认值（只跑一次，不碰主人的手动选择）。 */
if (store.get('fxDefaultFix') !== 1){
  store.set('fx', Object.assign({}, FX_DEFAULT));
  store.set('fxDefaultFix', 1);
  Object.assign(FX, FX_DEFAULT);
}
store.set('fx', FX);

/* ---- 粒子连线引擎 ---- */
const cvs = $('#stars'), ctx = cvs.getContext('2d');
let W = 0, H = 0, dots = [], pRaf = null, pResized = false;
/* 粒子不必跑满 60 帧：30 帧肉眼几乎看不出差别，CPU 占用却少一半。
   低配机 / 触屏设备再降一档，优先保住页面的流畅。 */
const P_FPS = FINE ? 30 : 24;
const P_STEP = 1000 / P_FPS;
let pLast = 0;
function fxResize(){
  const dpr = Math.min(devicePixelRatio || 1, 1.5);   /* 1.5 够用，2 倍在高分屏上纯属浪费 */
  W = innerWidth; H = innerHeight;
  cvs.width = W * dpr; cvs.height = H * dpr;
  cvs.style.width = W + 'px'; cvs.style.height = H + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  /* 粒子数按面积算，但有个上限；同时叠加了毛玻璃/光斑时再砍一半——
     三者同开对老机器压力最大，少画几个点肉眼几乎看不出。 */
  const cap = FINE ? 48 : 18;
  let n = Math.min(cap, Math.round(W * H / 34000));
  if (FX.glow && FX.glass) n = Math.max(6, Math.round(n * 0.5));
  dots = Array.from({ length: n }, () => ({
    x: Math.random() * W, y: Math.random() * H,
    vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35,
    r: Math.random() * 1.6 + .7
  }));
}
function pLoop(now){
  pRaf = requestAnimationFrame(pLoop);
  /* 限帧：没到下一帧的时间点就空转，不做任何绘制 */
  if (now - pLast < P_STEP) return;
  pLast = now;
  ctx.clearRect(0, 0, W, H);
  const LINK = FINE ? 120 : 100;
  for (const d of dots){
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0 || d.x > W) d.vx *= -1;
    if (d.y < 0 || d.y > H) d.vy *= -1;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(' + accentRGB + ',.85)'; ctx.fill();
  }
  const L2 = LINK * LINK;
  for (let i = 0; i < dots.length; i++){
    const a = dots[i];
    for (let j = i + 1; j < dots.length; j++){
      const b = dots[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      /* 平方距离粗筛，命中才开方，连线计算省一大截 */
      if (dx > LINK || dx < -LINK || dy > LINK || dy < -LINK) continue;
      const d2 = dx * dx + dy * dy;
      if (d2 < L2){
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = 'rgba(' + accentRGB + ',' +
          ((1 - Math.sqrt(d2) / LINK) * .22).toFixed(3) + ')';
        ctx.lineWidth = 1; ctx.stroke();
      }
    }
  }
  pRaf = requestAnimationFrame(pLoop);
}
function startParticles(){
  if (pRaf) return;
  if (!pResized){ addEventListener('resize', fxResize); pResized = true; }
  fxResize();
  pLast = 0;
  pRaf = requestAnimationFrame(pLoop);
}
function stopParticles(){
  if (pRaf) cancelAnimationFrame(pRaf);
  pRaf = null;
  ctx.clearRect(0, 0, W, H);
}

/* ---- 自定义光标（5 种内置风格，设置里切换） ---- */
const curDot = $('#curDot'), curRing = $('#curRing');
let mx = -100, my = -100, rxp = -100, ryp = -100, cRaf = null, cursorBound = false;
const trailDots = [];
for (let i = 0; i < 5; i++){
  const t = document.createElement('div');
  t.className = 'trail-dot';
  document.body.appendChild(t);
  trailDots.push(t);
}
let trailHist = [];
function cLoop(){
  rxp += (mx - rxp) * .18;
  ryp += (my - ryp) * .18;
  /* 先读后写，避免强制同步布局 */
  const hw = curRing.offsetWidth / 2, dh = curDot.offsetWidth / 2;
  curDot.style.transform = 'translate(' + (mx - dh) + 'px,' + (my - dh) + 'px)';
  curRing.style.transform = 'translate(' + (rxp - hw) + 'px,' + (ryp - hw) + 'px)';
  trailHist.push({ x: mx, y: my });
  if (trailHist.length > 30) trailHist.shift();
  if (FX.cursorStyle === 'trail'){
    for (let i = 0; i < trailDots.length; i++){
      const h = trailHist[trailHist.length - 1 - (i + 1) * 3];
      trailDots[i].style.transform = h
        ? 'translate(' + (h.x - 2.5) + 'px,' + (h.y - 2.5) + 'px)'
        : 'translate(-100px,-100px)';
    }
  }
  /* 光标停稳就停帧，不空转占 CPU */
  if (Math.abs(mx - rxp) < .4 && Math.abs(my - ryp) < .4){
    cRaf = null;
    return;
  }
  cRaf = requestAnimationFrame(cLoop);
}
function startCursor(){
  if (cRaf) return;
  if (!cursorBound){
    cursorBound = true;
    addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY;
      if (!cRaf) cRaf = requestAnimationFrame(cLoop);   /* 有动静才重新起帧 */
    });
    document.addEventListener('mouseover', e => {
      curRing.classList.toggle('big',
        !!e.target.closest('button,a,.note,.tab,.swatch,.nc,input,textarea,label.sw'));
    });
  }
  cRaf = requestAnimationFrame(cLoop);
}
function stopCursor(){
  if (cRaf) cancelAnimationFrame(cRaf);
  cRaf = null;
  mx = my = rxp = ryp = -100;
  trailDots.forEach(t => t.style.transform = 'translate(-100px,-100px)');
}

/* ---- 磁性按钮 + 卡片 3D 倾斜（rAF 合帧 + 缓存矩形，不再每帧全文档扫描） ---- */
const mainCard = document.querySelector('.card');
let mmX = 0, mmY = 0, mmTarget = null, mmPend = false, magEl = null, cardRect = null;
function refreshCardRect(){ cardRect = mainCard.getBoundingClientRect(); }
if (FINE){
  addEventListener('resize', refreshCardRect);
  mainCard.addEventListener('mouseenter', refreshCardRect);
  document.addEventListener('mousemove', e => {
    mmX = e.clientX; mmY = e.clientY; mmTarget = e.target;
    if (!mmPend){ mmPend = true; requestAnimationFrame(mmApply); }
  }, { passive: true });
}
function mmApply(){
  mmPend = false;
  if (FX.magnetic){
    const el = mmTarget && mmTarget.closest ? mmTarget.closest('.btn,.icon-btn') : null;
    if (magEl && magEl !== el){
      magEl.style.transform = '';
      magEl.classList.remove('mag-on');
      magEl = null;
    }
    if (el){
      const r = el.getBoundingClientRect();
      const dx = mmX - (r.left + r.width / 2);
      const dy = mmY - (r.top + r.height / 2);
      el.style.transform = 'translate(' + (dx * .18).toFixed(1) + 'px,' + (dy * .22).toFixed(1) + 'px)';
      el.classList.add('mag-on');
      magEl = el;
    }
  }
  if (innerWidth <= 640 && mainCard.style.transform) mainCard.style.transform = '';
  if (FX.tilt && cardRect && innerWidth > 640){
    const inside = mmX >= cardRect.left && mmX <= cardRect.right &&
                   mmY >= cardRect.top && mmY <= cardRect.bottom;
    if (inside){
      const px = (mmX - cardRect.left) / cardRect.width;
      const py = (mmY - cardRect.top) / cardRect.height;
      mainCard.style.transform = 'perspective(900px) rotateX(' +
        ((.5 - py) * 2.2).toFixed(2) + 'deg) rotateY(' + ((px - .5) * 2.2).toFixed(2) + 'deg)';
    } else if (mainCard.style.transform){
      mainCard.style.transform = '';
    }
  }
}

/* ---- 开关总控 ---- */
function applyFx(){
  FX_LIST.forEach(([k]) => document.body.classList.toggle('fx-' + k, !!FX[k]));
  CUR_STYLES.forEach(([k]) => document.body.classList.remove('cur-' + k));
  document.body.classList.add('cur-' + (FX.cursorStyle || 'dot-ring'));
  /* 光斑/毛玻璃会改变粒子数的分配，开关一变就重算一遍 */
  if (pResized) fxResize();
  if (FX.particles && !REDUCED) startParticles(); else stopParticles();
  if (FX.cursor && FINE && !REDUCED) startCursor(); else stopCursor();
  if (settingsBuilt) syncSettings();
}

/* 切到后台标签页时暂停动画，回来再续上（省 CPU/电池） */
document.addEventListener('visibilitychange', () => {
  if (document.hidden){
    if (pRaf) stopParticles();
    if (cRaf){ cancelAnimationFrame(cRaf); cRaf = null; }
  } else {
    if (FX.particles && !pRaf && !REDUCED) startParticles();
    if (FX.cursor && FINE && !cRaf && !REDUCED) cRaf = requestAnimationFrame(cLoop);
  }
});

/* ---- 设置系统（schema 驱动，可扩展） ----
   以后加新设置：往 SETTINGS_SCHEMA 里 push 一个分组，或往组里加条目；
   需要新控件类型就在 ITEM_RENDERERS 里加一个渲染函数。 */
const fxMask = $('#fxMask'), smBody = $('#smBody');
let settingsBuilt = false;

/* 博客文章展示方式（设置 → 外观布局 里切换） */
const BLOG_VIEWS = [['list','列表'],['grid','网格'],['masonry','瀑布流']];
let blogViewMode = store.get('blogView', 'list');
if (!BLOG_VIEWS.some(([k]) => k === blogViewMode)) blogViewMode = 'list';
function setBlogView(v){
  blogViewMode = BLOG_VIEWS.some(([k]) => k === v) ? v : 'list';
  store.set('blogView', blogViewMode);
  renderBlogList();
}

/* 布局宽度：电脑默认宽布局，手机默认紧凑布局。
   没手动选过就实时跟随窗口宽度（设置里的高亮也跟着同步）；
   手动选过就存下来、永远听用户的。 */
const LAYOUTS = [['compact','紧凑'],['wide','宽']];
function defaultLayout(){ return matchMedia('(min-width:768px)').matches ? 'wide' : 'compact'; }
/* 只认「紧凑 / 宽」两个字，其它一律当没选过、跟随窗口宽度。
   老版本可能存过 'full'、'narrow' 之类的值，这里天然就当脏数据过滤掉了，
   不需要再写一次性迁移补丁。 */
const storedLayout = LAYOUTS.some(([k]) => k === store.get('layout', null))
  ? store.get('layout', null) : null;
try{ localStorage.removeItem('layoutFix'); }catch(e){}   /* 清掉上一版的迁移标记 */
let layoutMode = storedLayout || defaultLayout();
function applyLayout(){ root.dataset.layout = layoutMode; }
function setLayout(v){
  const ok = LAYOUTS.some(([k]) => k === v);
  storedLayout = ok ? v : null;
  layoutMode = ok ? v : defaultLayout();
  if (ok) store.set('layout', layoutMode); else store.set('layout', null);
  applyLayout();
}
applyLayout();
/* 未手动选择时，拖动窗口跨过断点自动切换，设置弹窗开着也即时纠正 */
addEventListener('resize', () => {
  if (storedLayout) return;
  const want = defaultLayout();
  if (want !== layoutMode){
    layoutMode = want;
    applyLayout();
    if (settingsBuilt) syncSettings();
  }
});

const ITEM_RENDERERS = {
  /* 开关行 */
  switch(item){
    const row = document.createElement('div');
    row.className = 'fx-row';
    row.innerHTML = '<span>' + item.label + '</span>' +
      '<label class="sw"><input type="checkbox" data-fx="' + item.key + '"' +
      (FX[item.key] ? ' checked' : '') + '><i></i></label>';
    row.querySelector('input').addEventListener('change', e => {
      FX[item.key] = e.target.checked;
      store.set('fx', FX);
      applyFx();
    });
    return row;
  },
  /* 分段单选（如 深色/浅色） */
  segment(item){
    const seg = document.createElement('div');
    seg.className = 'seg';
    seg._item = item;
    item.options.forEach(([val, name]) => {
      const b = document.createElement('button');
      b.textContent = name;
      b.dataset.val = val;
      seg.appendChild(b);
    });
    seg.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      item.set(b.dataset.val);
      syncSettings();
    });
    return seg;
  },
  /* 主题色格子 */
  swatches(){
    const grid = document.createElement('div');
    grid.className = 'pal-grid';
    PALETTES.forEach(p => {
      const d = document.createElement('div');
      d.className = 'swatch';
      d.style.background = p.accent;
      d.dataset.id = p.id;
      d.title = p.name;
      d.addEventListener('click', () => setAccent(p.id, true));
      grid.appendChild(d);
    });
    return grid;
  },
  /* 光标风格卡片 */
  cursorStyles(){
    const grid = document.createElement('div');
    grid.className = 'cur-grid';
    CUR_STYLES.forEach(([k, name]) => {
      const b = document.createElement('div');
      b.className = 'cur-opt';
      b.dataset.style = k;
      b.innerHTML = '<span class="co-box co-' + k + '"><i class="p-ring"></i><i class="p-dot"></i></span>' +
        '<span>' + name + '</span>';
      b.addEventListener('click', () => {
        FX.cursorStyle = k;
        store.set('fx', FX);
        applyFx();
        toast('光标风格：' + name);
      });
      grid.appendChild(b);
    });
    return grid;
  },
  /* 单行文本（如：头像下那句标语） */
  text(item){
    return setTextInput(item, false);
  },
  /* 多行文本（如：自己写的一言，一行一句） */
  area(item){
    return setTextInput(item, true);
  },
  /* 每日一言：来源三选一 + 接口地址 + 自定义句子 + 格式示例 */
  quote(){
    const box = document.createElement('div');

    /* 来源切换 */
    const src = document.createElement('div');
    src.className = 'quote-src';
    [['mix','接口+兜底'],['api','只用接口'],['local','只用我写的']].forEach(([k, name]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = name;
      b.dataset.src = k;
      b.addEventListener('click', () => {
        quoteStore.source = k;
        store.set(QUOTE_KEY, quoteStore);
        syncQuoteSrc(src);
        loadQuote();
        toast('每日一言：' + name);
      });
      src.appendChild(b);
    });
    syncQuoteSrc(src);
    box.appendChild(src);

    /* 接口地址 */
    box.appendChild(setField('接口地址', 'set-input', false, quoteStore, 'api',
      'https://v1.hitokoto.cn/?encode=json', '留空则用默认的一言接口'));

    /* 格式示例（折叠） */
    box.appendChild(setQuoteExample());

    /* 自定义句子 */
    box.appendChild(setField('自己写的话（一行一句）', 'set-area', true, quoteStore, 'lines',
      '慢慢来，比较快。\n先完成，再完美。\n折腾本身就是意义。 —— 我', '接口失败时用这些兜底；选「只用我写的」就全用这些'));

    /* 操作按钮 */
    const row = document.createElement('div');
    row.className = 'set-row2';
    const bTest = document.createElement('button');
    bTest.type = 'button'; bTest.className = 'btn'; bTest.textContent = '试一句';
    bTest.addEventListener('click', () => {
      loadQuote();
      toast('换了一句，看页面顶部');
    });
    const bFill = document.createElement('button');
    bFill.type = 'button'; bFill.className = 'btn'; bFill.textContent = '填入示例句子';
    bFill.addEventListener('click', () => {
      const ta = box.querySelector('textarea');
      ta.value = CONFIG.fallbackQuotes.join('\n');
      quoteStore.lines = ta.value;
      store.set(QUOTE_KEY, quoteStore);
      toast('已填入示例，可以直接改');
    });
    row.appendChild(bTest); row.appendChild(bFill);
    box.appendChild(row);

    return box;
  }
};

const PROFILE_KEY = 'profile';
const profileStore = store.get(PROFILE_KEY, {}) || {};
const QUOTE_KEY = 'quotes';
const quoteStore = store.get(QUOTE_KEY, {}) || {};
if (!['api', 'local', 'mix'].includes(quoteStore.source)) quoteStore.source = 'mix';
if (typeof quoteStore.api !== 'string') quoteStore.api = '';
if (typeof quoteStore.lines !== 'string') quoteStore.lines = '';

/* 从 store 对象读写某个键的小工具：输入即存，失焦给个反馈 */
function setTextInput(item, multiline){
  const wrap = document.createElement('div');
  wrap.className = 'set-field';
  const el = document.createElement(multiline ? 'textarea' : 'input');
  el.className = multiline ? 'set-area' : 'set-input';
  if (!multiline) el.type = 'text';
  if (item.maxlength) el.maxLength = item.maxlength;
  if (item.placeholder) el.placeholder = item.placeholder;
  el.value = item.get();
  /* 输入即存 + 立刻生效，不用额外点保存——设置面板的惯例 */
  const onChange = () => {
    item.set(el.value);
    if (item.after) item.after();
  };
  el.addEventListener('input', onChange);
  wrap.appendChild(el);
  if (item.hint) wrap.appendChild(setHint(item.hint));
  return wrap;
}
function setField(label, cls, multiline, storeObj, key, placeholder, hint){
  const wrap = document.createElement('div');
  wrap.className = 'set-field';
  const lab = document.createElement('p');
  lab.className = 'sec-label';
  lab.style.margin = '0 0 6px';
  lab.textContent = label;
  wrap.appendChild(lab);
  const el = document.createElement(multiline ? 'textarea' : 'input');
  el.className = cls;
  el.dataset.field = key;                 /* 方便按字段定位，也给测试留个锚 */
  if (!multiline) el.type = 'text';
  el.spellcheck = false;
  el.placeholder = placeholder || '';
  el.value = storeObj[key] || '';
  /* storeObj 就是引用本身，按它归属决定存哪个键 */
  const storeKey = (storeObj === quoteStore) ? QUOTE_KEY : PROFILE_KEY;
  el.addEventListener('input', () => {
    storeObj[key] = el.value;
    store.set(storeKey, storeObj);
  });
  wrap.appendChild(el);
  if (hint) wrap.appendChild(setHint(hint));
  return wrap;
}
function setHint(html){
  const p = document.createElement('p');
  p.className = 'set-hint';
  p.innerHTML = html;
  return p;
}
/* 每日一言的格式说明：接口认什么、自己写的话怎么排版 */
function setQuoteExample(){
  const det = document.createElement('details');
  det.className = 'set-example';
  const sum = document.createElement('summary');
  sum.textContent = '格式示例（点开看怎么写）';
  det.appendChild(sum);
  const pre = document.createElement('pre');
  pre.innerHTML =
    '<b>① 接口地址</b>（返回 JSON，认这几种字段）\n' +
    '   https://v1.hitokoto.cn/?encode=json\n' +
    '   → {"hitokoto":"句子","from":"出处"}\n' +
    '\n' +
    '   自己的接口也认这些字段名：\n' +
    '   {"text":"句子","from":"出处"}\n' +
    '   {"content":"句子","source":"出处"}\n' +
    '\n' +
    '<b>② 自己写的话</b>（一行一句）\n' +
    '   慢慢来，比较快。\n' +
    '   先完成，再完美。\n' +
    '   折腾本身就是意义。 —— 我\n' +
    '\n' +
    '   「 —— 」或「 || 」后面的部分算出处，\n' +
    '   不写出处也行，就只显示句子。';
  det.appendChild(pre);
  return det;
}
/* 高亮当前选中的来源 */
function syncQuoteSrc(container){
  container.querySelectorAll('button').forEach(b =>
    b.classList.toggle('active', b.dataset.src === quoteStore.source));
}

/* 设置分组表：新增设置就在这里加，不用动弹窗代码 */
const SETTINGS_SCHEMA = [
  { id:'appearance', title:'外观布局', open:true, items:[
    { type:'segment', label:'深色 / 浅色', options:[['auto','跟随系统'],['dark','深色'],['light','浅色']],
      get:() => themePref, set:v => setThemePref(v) },
    { type:'segment', label:'布局宽度', options:LAYOUTS,
      get:() => layoutMode, set:v => setLayout(v) },
    { type:'swatches', label:'主题色' },
    { type:'segment', label:'博客文章展示方式', options:BLOG_VIEWS,
      get:() => blogViewMode, set:v => setBlogView(v) },
    { type:'cursorStyles', label:'光标风格' },
    { type:'switch', key:'particles', label:'粒子连线动画' },
    { type:'switch', key:'glow', label:'渐变光斑背景' },
    { type:'switch', key:'glass', label:'毛玻璃质感' },
    { type:'switch', key:'cursor', label:'自定义光标' },
    { type:'switch', key:'magnetic', label:'磁性按钮' },
    { type:'switch', key:'tilt', label:'卡片 3D 倾斜' },
    { type:'switch', key:'ring', label:'头像旋转光环' },
    { type:'switch', key:'noise', label:'噪点纹理' },
    { type:'switch', key:'loader', label:'开场加载动画' }
  ]},
  /* 每日一言：头像下面那句标语 + 首页顶上的随机一句话，都在这儿配 */
  { id:'daily', title:'每日一言', items:[
    { type:'area', label:'头像下那句标语（一行一句，轮播）', maxlength:200,
      placeholder:CONFIG.slogan.join('\n'),
      get:() => (profileStore.slogan || '').trim() || CONFIG.slogan.join('\n'),
      /* ⚠️ 这个字段会写进 profileStore，跟站名、简介是一家。
         访客在线上模式下不能改——只读地显示当前内容就够了。 */
      set(v){
        if (!canEditProfile()){ toast('只有登录后才能改标语'); return; }
        profileStore.slogan = v;
        store.set(PROFILE_KEY, profileStore);
      },
      after(){ sloganIdx = 0; rotateSlogan(); },
      hint:'一行一句，写多行会轮播，每 4 秒换一句。留空或删光就回到内置的默认标语。' },
    { type:'quote', label:'首页随机一句话' }
  ]}
];

function buildSettings(){
  smBody.innerHTML = '';
  SETTINGS_SCHEMA.forEach(g => {
    const det = document.createElement('details');
    det.dataset.group = g.id;        /* 供 openSettings(groupId) 定位用 */
    if (g.open) det.open = true;
    const sum = document.createElement('summary');
    sum.textContent = g.title;
    det.appendChild(sum);
    const sec = document.createElement('div');
    sec.className = 'sec';
    g.items.forEach(item => {
      if (item.label && item.type !== 'switch'){
        const lab = document.createElement('p');
        lab.className = 'sec-label';
        lab.textContent = item.label;
        sec.appendChild(lab);
      }
      sec.appendChild(ITEM_RENDERERS[item.type](item));
    });
    det.appendChild(sec);
    smBody.appendChild(det);
  });
  settingsBuilt = true;
  syncSettings();
}

function syncSettings(){
  /* 分段控件高亮 */
  smBody.querySelectorAll('.seg').forEach(seg => {
    const cur = seg._item.get();
    seg.querySelectorAll('button').forEach(b =>
      b.classList.toggle('active', b.dataset.val === cur));
  });
  /* 主题色高亮（与顶部调色按钮两处联动） */
  document.querySelectorAll('.swatch').forEach(s =>
    s.classList.toggle('active', s.dataset.id === store.get('accent', 'slate')));
  /* 特效开关 */
  smBody.querySelectorAll('input[data-fx]').forEach(i =>
    i.checked = !!FX[i.dataset.fx]);
  /* 光标风格 */
  smBody.querySelectorAll('.cur-opt').forEach(b =>
    b.classList.toggle('active', b.dataset.style === (FX.cursorStyle || 'dot-ring')));
  syncPerfTip();
}

/* 毛玻璃要实时模糊它背后的东西，而渐变光斑一直在动——
   这两项一起开，等于每帧给整张卡片重新做一次模糊，老机器直接掉帧。
   不拦着主人开，只是提醒一句，想优化一键关掉光斑即可。 */
function heavyFxCount(){
  return ['glow', 'glass', 'noise', 'tilt', 'magnetic', 'particles'].filter(k => FX[k]).length;
}
function syncPerfTip(){
  const tip = $('#perfTip');
  if (!tip) return;
  const heavy = FX.glow && FX.glass;
  const many = heavyFxCount() >= 5;
  if (!heavy && !many){ tip.style.display = 'none'; return; }
  tip.style.display = '';
  $('#perfTipText').textContent = heavy
    ? '「渐变光斑」和「毛玻璃」一起开比较吃性能（低配机可能掉帧）：毛玻璃要实时模糊背后流动的光斑。关掉光斑就能顺滑很多。'
    : '同时开了 ' + heavyFxCount() + ' 项特效，低配机上可能不够顺滑。想更流畅可以关掉几项。';
}

buildSettings();

/* 「一键优化」：把最吃性能的几项关掉，其余保持不动 */
$('#perfFix').addEventListener('click', () => {
  FX.glow = false;
  FX.glass = false;
  if (heavyFxCount() >= 5){ FX.noise = false; FX.tilt = false; }
  store.set('fx', FX);
  applyFx();
  syncSettings();
  toast('已关掉最吃性能的特效');
});

/* 弹窗开关 */
/* 打开设置弹窗。
   传 groupId 时（比如从调色板按钮进来）会把那一组展开并滚到眼前，
   顺便加一圈高亮闪一下，让人知道"是这里"。 */
function openSettings(groupId){
  fxMask.classList.add('open');
  syncSettings();
  if (groupId){
    const det = smBody.querySelector('details[data-group="' + groupId + '"]');
    if (det){
      /* 先把别的组收起来，视线更集中 */
      smBody.querySelectorAll('details').forEach(d => { if (d !== det) d.open = false; });
      det.open = true;
      det.classList.remove('flash');
      void det.offsetWidth;          /* 强制重排，让动画能重播 */
      det.classList.add('flash');
      setTimeout(() => det.scrollIntoView({ block: 'start', behavior: 'smooth' }), 60);
      setTimeout(() => det.classList.remove('flash'), 1500);
    }
  }
}
function closeSettings(){ fxMask.classList.remove('open'); }
$('#fxBtn').addEventListener('click', e => {
  e.stopPropagation();
  pop.classList.remove('open');
  openSettings();
});
$('#fxClose').addEventListener('click', closeSettings);
fxMask.addEventListener('click', e => { if (e.target === fxMask) closeSettings(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && fxMask.classList.contains('open')) closeSettings();
  if (e.key === 'Escape' && $('#copyMask').classList.contains('open')) closeCopyMask();
});

/* ---- 开场加载动画 ---- */
const loaderEl = $('#loader');
/* 加载页上的名字也跟着主人改的走 */
$('#loaderName').textContent = getName();
let loaderHidden = false;
function hideLoader(){
  if (loaderHidden) return;
  loaderHidden = true;
  loaderEl.classList.add('hide');
  setTimeout(() => { loaderEl.style.display = 'none'; }, 550);
}
if (FX.loader && !REDUCED){
  addEventListener('load', () => setTimeout(hideLoader, 300));
  setTimeout(hideLoader, 2200);              /* 兜底：资源卡住也最多转 2.2 秒 */
} else {
  hideLoader();
}

applyFx();

/* ═══════════ Tabs ═══════════ */
/* View Transitions：支持的浏览器里，改 DOM 的那一下被包成一次柔和的交叉淡入；
   不支持的、系统要求减少动效的、正在转场中的，一律直接执行。 */
let vtBusy = false;
function withVT(run){
  if (!document.startViewTransition || REDUCED || vtBusy){ run(); return; }
  vtBusy = true;
  const done = () => { vtBusy = false; };
  try {
    const t = document.startViewTransition(run);
    if (t && t.finished && t.finished.then) t.finished.then(done, done);
    else done();
  } catch (e){ done(); run(); }
}
const TABS = ['home','blog','about','tools','drafts'];
/* 地址栏跟着当前页面走：标签页 → ?tab=blog，文章 → ?post=xxx。
   replaceState 不堆历史记录；file:// 本地打开不动地址栏。
   复制地址栏 = 当前页的直链，转发出去直接落在对应位置。 */
/* 从地址里取文章 id：新式 /post/<id> 和旧式 ?post=<id> 都认 */
function postIdFromLocation(){
  try{
    const m = location.pathname.match(/^\/post\/([^\/]+)\/?$/);
    if (m) return decodeURIComponent(m[1]);
    return new URLSearchParams(location.search).get('post') || null;
  }catch(e){ return null; }
}
function syncUrl(opts){
  if (location.protocol === 'file:') return;
  try{
    const u = new URL(location.href);
    u.search = '';
    u.hash = '';
    const read = $('#blogView');
    const cur = document.querySelector('.tab.active');
    const tab = cur ? cur.dataset.tab : 'home';
    const reading = tab === 'blog' && viewPostId && read && read.style.display !== 'none';
    if (reading){
      /* 正在读文章：用 /post/<id>（服务端直出的真页面，微信/搜索引擎都能抓） */
      u.pathname = '/post/' + encodeURIComponent(viewPostId);
    }else{
      u.pathname = '/';
      if (tab && tab !== 'home') u.searchParams.set('tab', tab);
    }
    if (u.href !== location.href){
      const state = { post: reading ? viewPostId : null };
      if (opts && opts.push){
        /* 点进文章：写一条历史，浏览器返回键 / 手机返回手势就能回到列表 */
        history.pushState(state, '', u);
      }else{
        history.replaceState(state, '', u);
      }
    }
  }catch(e){}
}
function switchTab(id){
  withVT(() => {
    if (!TABS.includes(id)) id = 'home';
    /* 草稿箱只有管理员能进，别人就算改地址也回主页 */
    if (id === 'drafts' && document.body.classList.contains('is-admin') === false) id = 'home';
    document.querySelectorAll('.tab').forEach(t => {
      const on = t.dataset.tab === id;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
    });
    document.querySelectorAll('.panel').forEach(p =>
      p.classList.toggle('active', p.dataset.panel === id));
    if (id === 'tools') showTool(null);
    if (id === 'drafts') renderDrafts();
    store.set('tab', id);
    syncUrl();
  });
}
document.querySelectorAll('.tab').forEach(t =>
  t.addEventListener('click', () => switchTab(t.dataset.tab)));
/* 标签页键盘：左右方向键切换并把焦点带过去 */
document.querySelectorAll('.tab').forEach(t => t.addEventListener('keydown', e => {
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  const list = [...document.querySelectorAll('.tab')].filter(x => x.offsetParent !== null);
  const i = list.indexOf(t);
  if (i < 0) return;
  e.preventDefault();
  const next = list[(i + (e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length];
  switchTab(next.dataset.tab);
  next.focus();
}));

/* ═══════════ 工具页：卡牌 → 子界面 ═══════════ */
const TOOL_VIEWS = ['cipher','notes','todos','qrcode','codec','json','timestamp','color','text','aiimg'];
function showTool(id){
  withVT(() => {
    const home = $('#toolHome');
    if (home) home.style.display = id ? 'none' : '';
    TOOL_VIEWS.forEach(v => {
      const el = $('#tool-' + v);
      if (el) el.hidden = (v !== id);
    });
    /* 进「AI 文生图」不需要额外初始化，JS 在页面加载时已就绪 */
  });
}
document.querySelectorAll('.tcard').forEach(c =>
  c.addEventListener('click', () => showTool(c.dataset.tool)));
document.querySelectorAll('[data-back]').forEach(b =>
  b.addEventListener('click', () => showTool(null)));

(function () {
            'use strict';

            const scope = '#tool-aiimg';

            /* ==========================================================
             * 常量配置
             * ========================================================== */
            const CONFIG = {
                TIMEOUT: 180000,           // 请求超时（毫秒）
                MAX_HISTORY: 30,           // 历史记录上限
                MAX_PROMPT: 1000,          // 描述最大长度
                SIZE_MIN: 256,
                SIZE_MAX: 4096,
                MAX_COUNT: 4
            };

            const LS = {
                apiKey: 'ai_image_api_key',
                apiUrl: 'ai_image_api_url',
                model: 'ai_image_model',
                width: 'ai_image_width',
                height: 'ai_image_height',
                prompt: 'ai_image_prompt',
                negPrompt: 'ai_image_neg_prompt',
                count: 'ai_image_count',
                seed: 'ai_image_seed',
                watermark: 'ai_image_watermark',
                respFmt: 'ai_image_response_format',
                theme: 'ai_image_theme',
                history: 'ai_image_history'
            };

            /** 表单字段声明：id -> localStorage 键；change 表示使用 change 事件（下拉框）
             *  注意：prompt 与负向提示词共用同一个输入框（主页小按钮切换模式），不在此声明，由 switchPromptMode 手动管理 */
            const FIELDS = [
                { id: 'apiKey', key: 'apiKey' },
                { id: 'apiUrl', key: 'apiUrl' },
                { id: 'model', key: 'model' },
                { id: 'width', key: 'width' },
                { id: 'height', key: 'height' },
                { id: 'seed', key: 'seed' },
                { id: 'count', key: 'count', change: true },
                { id: 'responseFormat', key: 'respFmt', change: true }
            ];

            const INSPIRATIONS = [
                '雨后，出现一道彩虹，飞过一群鸟儿',
                '一只穿着宇航服的橘猫漂浮在空间站舷窗前，地球倒映在头盔上，电影级光影，8K超高清',
                '水墨风格：远山如黛，一叶扁舟横渡江面，大面积留白，意境空灵',
                '赛博朋克城市夜景，霓虹灯牌映在湿漉漉的街道上，一名撑伞少女的背影，雨夜氛围',
                '微缩景观：一本摊开的书上生长着袖珍森林，小木屋与蘑菇点缀其间，晨雾缭绕',
                '复古胶片风格的海边日落，冲浪者的剪影，颗粒感，暖色调',
                '蒸汽波美学：希腊雕像、棕榈树与网格地平线，紫粉渐变天空',
                '国潮插画：舞狮少年腾空跃起，金红配色，祥云纹样，喜庆热闹',
                '极简线稿：一只猫蜷缩在窗台上晒太阳，单线勾勒，大量留白',
                '史诗场景：巨龙盘绕雪山之巅，雷云翻滚，航拍视角，气势磅礴',
                '治愈系插画：春日野餐布上摆满水果与蛋糕，草地上开满小花，明亮柔和',
                '3D渲染：透明玻璃材质的机器人捧着一朵发光的水晶花，柔和棚拍灯光，C4D风格',
                '黄昏时分的江南水乡，白墙黑瓦，乌篷船摇过石桥，水面波光粼粼',
                '宇航员坐在月球边缘垂钓，鱼线垂向地球方向，超现实，梦幻配色'
            ];

            const HTTP_HINTS = {
                400: '请求参数有误',
                401: 'API Key 无效或已过期',
                403: '没有访问该模型的权限',
                404: 'API 地址或模型不存在',
                408: '请求超时',
                413: '图片体积过大',
                429: '请求过于频繁或额度不足',
                500: '服务端内部错误',
                503: '服务暂时不可用'
            };

            const ESCAPE_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

            /** 一次性缓存所有需要操作的 DOM 节点 */
            const el = {};
            ['apiKey', 'apiUrl', 'model', 'prompt', 'promptLabel', 'promptCount', 'promptHint', 'width', 'height',
             'count', 'seed', 'responseFormat', 'negModeBtn', 'inspireBtn', 'watermarkBtn', 'toggleKeyBtn',
             'toggleKeyIcon', 'randomSeedBtn',
             'sizePresets', 'settingsBtn', 'settingsDot', 'drawerClose', 'drawerMask', 'settingsDrawer',
             'themeSwitch', 'copyCurrentPromptBtn', 'copyCurlBtn', 'exportBtn', 'importBtn',
             'importFile', 'generateBtn', 'loadingIndicator', 'loadingTime', 'errorMessage', 'errorText',
             'successMessage', 'successText', 'imageContainer', 'imageList', 'historyList', 'historyEmpty',
             'historyCount', 'clearHistoryBtn', 'lightbox', 'lightboxImg', 'lightboxDownload', 'lightboxClose',
             'toastContainer', 'year'
            ].forEach(id => { el[id] = document.querySelector(scope + ' #' + id); });

            const state = {
                history: [],
                lastResult: null,   // 当前展示的结果（含 images / prompt / 参数）
                timer: null,        // 生成计时器
                clearArmed: false,  // 清空历史的二次确认状态
                promptMode: 'prompt', // 输入框当前模式：'prompt' 图像描述 | 'negative' 负向提示词
                watermark: false    // AI 生成水印开关
            };

            /* ==========================================================
             * 通用工具
             * ========================================================== */
            const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ESCAPE_MAP[c]);
            const fmtTime = ts => new Date(ts).toLocaleString('zh-CN', { hour12: false });

            /** localStorage 安全读写：配额超限或隐私模式下不中断交互 */
            const lsGet = key => { try { return localStorage.getItem(key); } catch (e) { return null; } };
            const lsSet = (key, value) => { try { localStorage.setItem(key, value); } catch (e) { /* 忽略写入失败 */ } };

            /** 图片不可用时的占位内容 */
            const missingHtml = text =>
                '<div class="img-missing"><i class="fas fa-image-slash"></i><span>' + text + '</span></div>';
            const MISSING_EXPIRED = missingHtml('图片加载失败<br>URL 可能已过期');
            const MISSING_UNSAVED = missingHtml('图片数据未保存<br>（体积超出本地存储限制）');

            /** 下载文件名：ai-image-<时间戳>-<序号>.png */
            const fileNameFor = (result, img) => 'ai-image-' + result.time + '-' + (img.index + 1) + '.png';

            /** 用占位节点替换加载失败的图片 */
            function replaceWithMissing(img, html) {
                const tmp = document.createElement('div');
                tmp.innerHTML = html;
                img.replaceWith(tmp.firstElementChild);
            }

            function toast(message, type) {
                const node = document.createElement('div');
                node.className = 'toast toast-' + (type || 'info');
                node.textContent = message;
                el.toastContainer.appendChild(node);
                requestAnimationFrame(() => node.classList.add('show'));
                setTimeout(() => {
                    node.classList.remove('show');
                    setTimeout(() => node.remove(), 350);
                }, 2600);
            }

            function copyText(text, okMessage) {
                const done = () => toast(okMessage || '已复制', 'success');
                const fallback = () => {
                    const ta = document.createElement('textarea');
                    ta.value = text;
                    ta.style.cssText = 'position:fixed;opacity:0';
                    document.body.appendChild(ta);
                    ta.select();
                    let ok = false;
                    try { ok = document.execCommand('copy'); } catch (e) { /* 忽略 */ }
                    ta.remove();
                    ok ? done() : toast('复制失败，请手动复制', 'error');
                };
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(text).then(done).catch(fallback);
                } else {
                    fallback();
                }
            }

            /* ==========================================================
             * 主题
             * ========================================================== */
            function applyTheme(theme) {
                const isLight = theme === 'light';
                document.querySelector(scope).dataset.theme = theme;
                el.themeSwitch.checked = !isLight;
            }

            /* ==========================================================
             * 设置读写（由 FIELDS 声明驱动，避免多处重复）
             * ========================================================== */
            const saveField = f => lsSet(LS[f.key], el[f.id].value);
            const saveAllFields = () => FIELDS.forEach(saveField);

            function loadSettings() {
                FIELDS.forEach(f => {
                    const saved = lsGet(LS[f.key]);
                    if (saved !== null) el[f.id].value = saved;
                });
                const savedPrompt = lsGet(LS.prompt);
                if (savedPrompt !== null) el.prompt.value = savedPrompt;
                setWatermark(lsGet(LS.watermark) === '1');
                updatePromptCount();
            }

            /* ==========================================================
             * 提示词输入框（描述 / 负向提示词共用，主页小按钮切换模式）
             * ========================================================== */
            function currentMaxLen() {
                return state.promptMode === 'negative' ? 500 : CONFIG.MAX_PROMPT;
            }

            function updatePromptCount() {
                el.promptCount.textContent = el.prompt.value.length + ' / ' + currentMaxLen();
            }

            /** 切换输入框模式：先把当前内容存回对应键，再载入另一模式的内容 */
            function switchPromptMode(mode) {
                if (mode === state.promptMode) return;
                lsSet(state.promptMode === 'negative' ? LS.negPrompt : LS.prompt, el.prompt.value);
                state.promptMode = mode;

                const isNeg = mode === 'negative';
                el.prompt.maxLength = isNeg ? 500 : CONFIG.MAX_PROMPT;
                el.prompt.placeholder = isNeg
                    ? '不希望出现的内容，留空则不发送，例如：模糊、低分辨率、畸变的手'
                    : '描述您想要生成的图像，例如：雨后，出现一道彩虹，飞过一群鸟儿';
                el.promptLabel.textContent = isNeg ? '负向提示词' : '图像描述';
                el.promptHint.textContent = isNeg
                    ? '负向提示词会随请求一起发送，留空则不发送'
                    : 'Ctrl + Enter 可快速生成';
                el.negModeBtn.classList.toggle('active', isNeg);
                el.negModeBtn.title = isNeg ? '点击切回图像描述输入框' : '点击切换为负向提示词输入框';

                el.prompt.value = lsGet(isNeg ? LS.negPrompt : LS.prompt) || '';
                updatePromptCount();
                el.prompt.focus();
            }

            function setPrompt(value) {
                if (state.promptMode !== 'prompt') switchPromptMode('prompt');
                el.prompt.value = value;
                lsSet(LS.prompt, value);
                updatePromptCount();
                el.prompt.focus();
            }

            /** 水印开关：主页小按钮，状态持久化 */
            function setWatermark(on) {
                state.watermark = on;
                lsSet(LS.watermark, on ? '1' : '0');
                el.watermarkBtn.textContent = on ? '水印 开' : '水印 关';
                el.watermarkBtn.classList.toggle('active', on);
                el.watermarkBtn.title = 'AI 生成水印：当前已' + (on ? '开启' : '关闭');
            }

            function updateSizePresetActive() {
                const w = el.width.value, h = el.height.value;
                el.sizePresets.querySelectorAll('.chip').forEach(chip => {
                    chip.classList.toggle('active', chip.dataset.w === w && chip.dataset.h === h);
                });
            }

            /* ==========================================================
             * 设置抽屉
             * ========================================================== */
            const openDrawer = () => {
                el.settingsDrawer.classList.add('open');
                el.drawerMask.classList.add('open');
            };

            const closeDrawer = () => {
                el.settingsDrawer.classList.remove('open');
                el.drawerMask.classList.remove('open');
            };

            /* ==========================================================
             * 参数收集与校验
             * ========================================================== */
            function collectParams() {
                // 描述与负向提示词共用输入框：当前模式的值在输入框里，另一模式的值已存 localStorage
                const prompt = state.promptMode === 'negative'
                    ? (lsGet(LS.prompt) || '') : el.prompt.value;
                const negativePrompt = state.promptMode === 'negative'
                    ? el.prompt.value : (lsGet(LS.negPrompt) || '');
                return {
                    apiKey: el.apiKey.value.trim(),
                    apiUrl: el.apiUrl.value.trim(),
                    model: el.model.value.trim(),
                    prompt: prompt.trim(),
                    negativePrompt: negativePrompt.trim(),
                    width: parseInt(el.width.value, 10),
                    height: parseInt(el.height.value, 10),
                    count: parseInt(el.count.value, 10) || 1,
                    seed: el.seed.value.trim(),
                    watermark: state.watermark,
                    responseFormat: el.responseFormat.value
                };
            }

            function validateParams(p) {
                if (!p.apiKey) return '请输入API Key';
                if (!p.apiUrl) return '请输入API URL';
                if (!/^https?:\/\//i.test(p.apiUrl)) return 'API URL 格式不正确，应以 http:// 或 https:// 开头';
                if (!p.model) return '请输入模型名称';
                if (!p.prompt) return '请输入图像描述';
                if (isNaN(p.width) || isNaN(p.height)) return '图像尺寸必须为数字';
                if (p.width < CONFIG.SIZE_MIN || p.width > CONFIG.SIZE_MAX ||
                    p.height < CONFIG.SIZE_MIN || p.height > CONFIG.SIZE_MAX) {
                    return '图像尺寸必须在 ' + CONFIG.SIZE_MIN + '×' + CONFIG.SIZE_MIN +
                           ' 到 ' + CONFIG.SIZE_MAX + '×' + CONFIG.SIZE_MAX + ' 之间';
                }
                if (p.count < 1 || p.count > CONFIG.MAX_COUNT) return '生成数量必须在 1 ~ ' + CONFIG.MAX_COUNT + ' 之间';
                if (p.seed && (!Number.isInteger(Number(p.seed)) || Number(p.seed) < 0)) {
                    return '随机种子必须是非负整数';
                }
                return null;
            }

            /** 构造请求体：n / seed / negative_prompt 仅在有值时发送，避免不兼容的参数 */
            function buildRequestBody(p) {
                const body = {
                    model: p.model,
                    prompt: p.prompt,
                    size: p.width + 'x' + p.height,
                    stream: false,
                    response_format: p.responseFormat,
                    watermark: p.watermark
                };
                if (p.count > 1) body.n = p.count;
                if (p.seed) body.seed = Number(p.seed);
                if (p.negativePrompt) body.negative_prompt = p.negativePrompt;
                return body;
            }

            /* ==========================================================
             * 消息与加载状态
             * ========================================================== */
            const hideMessages = () => {
                el.errorMessage.style.display = 'none';
                el.successMessage.style.display = 'none';
            };

            function showError(message) {
                el.errorText.textContent = message;
                el.errorMessage.style.display = 'block';
                el.successMessage.style.display = 'none';
            }

            function showSuccess(message) {
                el.successText.textContent = message;
                el.successMessage.style.display = 'block';
                el.errorMessage.style.display = 'none';
                setTimeout(() => { el.successMessage.style.display = 'none'; }, 4000);
            }

            function showLoading(show) {
                if (show) {
                    el.loadingIndicator.style.display = 'block';
                    el.generateBtn.disabled = true;
                    el.generateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 生成中...';
                    const start = Date.now();
                    el.loadingTime.textContent = '0.0 秒';
                    state.timer = setInterval(() => {
                        el.loadingTime.textContent = ((Date.now() - start) / 1000).toFixed(1) + ' 秒';
                    }, 100);
                } else {
                    el.loadingIndicator.style.display = 'none';
                    el.generateBtn.disabled = false;
                    el.generateBtn.innerHTML = '<i class="fas fa-magic"></i> 生成图像';
                    clearInterval(state.timer);
                }
            }

            /* ==========================================================
             * API 响应解析
             * ========================================================== */
            /** 兼容多种响应结构：{data:[...]} / {images:[...]} / []；尺寸支持 "WxH" 字符串 */
            function extractImages(data) {
                let arr = [];
                if (Array.isArray(data)) {
                    arr = data;
                } else if (data) {
                    if (Array.isArray(data.data)) arr = data.data;
                    else if (Array.isArray(data.images)) arr = data.images;
                    else if (data.data && typeof data.data === 'object') arr = [data.data];
                    else if (data.image) arr = [{ url: data.image }];
                }

                return arr.reduce((list, item) => {
                    if (typeof item === 'string') { list.push({ url: item }); return list; }
                    if (!item || typeof item !== 'object') return list;

                    let url = item.url || item.image_url || item.uri || (item.image && item.image.url);
                    let b64 = item.b64_json || item.b64 || item.base64 || (item.image && item.image.b64_json);
                    let { width, height } = item;

                    if ((!width || !height) && typeof item.size === 'string') {
                        const m = item.size.match(/(\d+)\s*[x×*]\s*(\d+)/i);
                        if (m) { width = parseInt(m[1], 10); height = parseInt(m[2], 10); }
                    }
                    if (!url && !b64) return list;
                    if (b64 && b64.indexOf('data:') !== 0) b64 = 'data:image/png;base64,' + b64;

                    list.push({ url, b64, width, height });
                    return list;
                }, []);
            }

            function parseApiError(status, text) {
                let detail = (text || '').slice(0, 300);
                try {
                    const j = JSON.parse(text);
                    detail = (j.error && j.error.message) || j.message || j.msg || detail;
                } catch (e) { /* 非 JSON，保留原文 */ }
                const hint = HTTP_HINTS[status] ? '（' + HTTP_HINTS[status] + '）' : '';
                return 'HTTP ' + status + hint + (detail ? '：' + detail : '');
            }

            /* ==========================================================
             * 生成图像
             * ========================================================== */
            async function generateImage() {
                const p = collectParams();
                const invalid = validateParams(p);
                if (invalid) { showError(invalid); return; }

                hideMessages();
                showLoading(true);

                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), CONFIG.TIMEOUT);
                const start = Date.now();

                try {
                    const response = await fetch(p.apiUrl, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': 'Bearer ' + p.apiKey
                        },
                        body: JSON.stringify(buildRequestBody(p)),
                        signal: controller.signal
                    });

                    const text = await response.text();
                    if (!response.ok) throw new Error(parseApiError(response.status, text));

                    let data;
                    try {
                        data = JSON.parse(text);
                    } catch (e) {
                        throw new Error('API 返回的不是有效的 JSON 数据');
                    }

                    const rawImages = extractImages(data);
                    if (!rawImages.length) {
                        const apiMsg = (data && data.error && data.error.message) ||
                                       (data && data.message) || (data && data.msg);
                        throw new Error(apiMsg ? 'API 错误：' + apiMsg : 'API 响应中未找到图像数据');
                    }

                    const result = {
                        id: 'r' + Date.now(),
                        time: Date.now(),
                        elapsed: ((Date.now() - start) / 1000).toFixed(1),
                        prompt: p.prompt,
                        negativePrompt: p.negativePrompt,
                        model: p.model,
                        apiUrl: p.apiUrl,
                        width: p.width,
                        height: p.height,
                        seed: p.seed,
                        watermark: p.watermark,
                        responseFormat: p.responseFormat,
                        images: rawImages.map((im, i) => ({
                            index: i,
                            src: im.b64 || im.url,
                            isB64: !!im.b64,
                            width: im.width || p.width,
                            height: im.height || p.height
                        }))
                    };

                    displayResult(result);
                    addToHistory(result);
                    showSuccess('图像生成成功！共 ' + result.images.length + ' 张，尺寸: ' +
                                result.width + '×' + result.height + '，耗时 ' + result.elapsed + ' 秒');
                } catch (err) {
                    if (err.name === 'AbortError') {
                        showError('请求超时（' + CONFIG.TIMEOUT / 1000 + ' 秒）。请稍后重试，或尝试降低图片尺寸与生成数量。');
                    } else if (err instanceof TypeError) {
                        showError('网络请求失败：无法连接 ' + p.apiUrl + '，请检查 API 地址或网络连接。');
                    } else {
                        showError('生成失败: ' + err.message);
                    }
                } finally {
                    clearTimeout(timeoutId);
                    showLoading(false);
                }
            }

            /* ==========================================================
             * 结果展示（沿用最初的「图片 + URL + 复制」形态）
             * ========================================================== */
            function imageBlockHtml(result, img) {
                const media = img.src
                    ? '<img class="generated-img" src="' + escapeHtml(img.src) + '" alt="生成的图像">'
                    : MISSING_UNSAVED;
                const title = '图像' + (result.images.length > 1 ? ' ' + (img.index + 1) : '') +
                              (img.isB64 ? '（Base64 数据）' : 'URL');
                return '<div class="image-block" data-index="' + img.index + '">' + media +
                    '<div class="url-container">' +
                        '<div class="url-title">' + title + '</div>' +
                        '<div class="url-display">' +
                            '<input type="text" class="url-input" readonly value="' + escapeHtml(img.src || '') + '">' +
                            '<button class="btn btn-ghost btn-sm copy-btn" data-action="copy">复制</button>' +
                            '<button class="btn-icon" data-action="download" title="下载图片"><i class="fas fa-download"></i></button>' +
                        '</div>' +
                    '</div></div>';
            }

            function displayResult(result) {
                state.lastResult = result;
                el.imageContainer.style.display = 'block';
                el.imageList.innerHTML = result.images.map(img => imageBlockHtml(result, img)).join('');
            }

            /** 复制 URL 并短暂切换按钮状态 */
            function copyImageUrl(btn, url) {
                copyText(url, '图片地址已复制');
                btn.textContent = '已复制';
                btn.classList.add('copied');
                setTimeout(() => {
                    btn.textContent = '复制';
                    btn.classList.remove('copied');
                }, 2000);
            }

            /* 图片加载失败（如 URL 过期）时替换为占位提示；error 不冒泡，需捕获阶段 */
            function bindImgError(container, useThumbIcon) {
                container.addEventListener('error', e => {
                    const img = e.target;
                    if (!img || img.tagName !== 'IMG') return;
                    if (useThumbIcon) {
                        const icon = document.createElement('i');
                        icon.className = 'fas fa-image-slash';
                        img.replaceWith(icon);
                    } else {
                        replaceWithMissing(img, MISSING_EXPIRED);
                    }
                }, true);
            }

            /* ==========================================================
             * 图片下载
             * ========================================================== */
            async function downloadImage(src, filename) {
                if (!src) { toast('图片不可用', 'error'); return; }
                try {
                    const resp = await fetch(src, { mode: 'cors' });
                    if (!resp.ok) throw new Error('fetch failed');
                    const url = URL.createObjectURL(await resp.blob());
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = filename || ('ai-image-' + Date.now() + '.png');
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    setTimeout(() => URL.revokeObjectURL(url), 5000);
                    toast('已开始下载', 'success');
                } catch (e) {
                    window.open(src, '_blank');
                    toast('无法直接下载（可能受跨域限制），已在新标签页打开，请右键保存', 'info');
                }
            }

            /* ==========================================================
             * 历史记录
             * ========================================================== */
            function loadHistory() {
                try {
                    const parsed = JSON.parse(localStorage.getItem(LS.history) || '[]');
                    state.history = Array.isArray(parsed) ? parsed : [];
                } catch (e) {
                    state.history = [];
                }
            }

            /** 写入历史；配额不足时优先丢弃最早的 Base64 数据，其次移除最旧记录 */
            function persistHistory() {
                const stripOldestB64 = () => {
                    for (let i = state.history.length - 1; i >= 0; i--) {
                        const img = state.history[i].images.find(im => im.isB64 && im.src);
                        if (img) { img.src = ''; return true; }
                    }
                    return false;
                };

                for (let attempt = 0; attempt < 60; attempt++) {
                    try {
                        localStorage.setItem(LS.history, JSON.stringify(state.history));
                        return;
                    } catch (e) {
                        if (!stripOldestB64()) {
                            if (!state.history.length) return;
                            state.history.shift();
                        }
                    }
                }
            }

            function addToHistory(result) {
                state.history.unshift({
                    id: result.id,
                    time: result.time,
                    prompt: result.prompt,
                    negativePrompt: result.negativePrompt,
                    model: result.model,
                    apiUrl: result.apiUrl,
                    width: result.width,
                    height: result.height,
                    seed: result.seed,
                    watermark: result.watermark,
                    responseFormat: result.responseFormat,
                    images: result.images.map(im => ({
                        index: im.index, src: im.src, isB64: im.isB64, width: im.width, height: im.height
                    }))
                });
                if (state.history.length > CONFIG.MAX_HISTORY) state.history.length = CONFIG.MAX_HISTORY;
                persistHistory();
                renderHistory();
            }

            function renderHistory() {
                el.historyCount.textContent = state.history.length ? '（' + state.history.length + '）' : '';
                el.settingsDot.hidden = state.history.length === 0;
                el.historyEmpty.style.display = state.history.length ? 'none' : 'block';
                el.historyList.innerHTML = state.history.map(h => {
                    const thumb = h.images && h.images[0];
                    return '<div class="history-item" data-id="' + h.id + '">' +
                        '<div class="history-thumb">' +
                            (thumb && thumb.src
                                ? '<img src="' + escapeHtml(thumb.src) + '" alt="" loading="lazy">'
                                : '<i class="fas fa-image"></i>') +
                        '</div>' +
                        '<div class="history-info">' +
                            '<div class="history-prompt" title="' + escapeHtml(h.prompt) + '">' +
                                escapeHtml(h.prompt || '（无描述）') +
                            '</div>' +
                            '<div class="history-meta">' + escapeHtml(h.model) + ' · ' + h.width + '×' + h.height +
                                (h.images.length > 1 ? ' · ' + h.images.length + '张' : '') + ' · ' + fmtTime(h.time) +
                            '</div>' +
                        '</div>' +
                        '<div class="history-actions">' +
                            '<button class="btn btn-ghost btn-sm" data-action="restore" title="载入该次参数与结果">' +
                                '<i class="fas fa-upload"></i> 载入</button>' +
                            '<button class="btn btn-ghost btn-sm btn-danger" data-action="delete" title="删除该记录">' +
                                '<i class="fas fa-trash"></i></button>' +
                        '</div></div>';
                }).join('');
            }

            /** 载入历史：回填表单并展示当时的图片（历史项结构与 result 一致） */
            function restoreHistory(id) {
                const item = state.history.find(h => h.id === id);
                if (!item) return;

                el.apiUrl.value = item.apiUrl || '';
                el.model.value = item.model || '';
                el.width.value = item.width;
                el.height.value = item.height;
                el.count.value = String(item.images.length || 1);
                el.seed.value = item.seed || '';
                setWatermark(!!item.watermark);
                el.responseFormat.value = item.responseFormat || 'url';
                lsSet(LS.prompt, item.prompt || '');
                lsSet(LS.negPrompt, item.negativePrompt || '');
                el.prompt.value = state.promptMode === 'negative'
                    ? (item.negativePrompt || '') : (item.prompt || '');
                saveAllFields();

                updatePromptCount();
                updateSizePresetActive();
                displayResult(item);
                closeDrawer();
                toast('已载入历史参数，可直接重新生成', 'success');
            }

            function deleteHistory(id) {
                state.history = state.history.filter(h => h.id !== id);
                persistHistory();
                renderHistory();
                toast('已删除该条记录', 'success');
            }

            /** 清空历史：按钮二次点击确认，3 秒无操作自动复位 */
            function handleClearHistory() {
                const btn = el.clearHistoryBtn;
                const reset = () => {
                    btn.innerHTML = '<i class="fas fa-trash"></i> 清空历史';
                    btn.classList.remove('btn-danger');
                    state.clearArmed = false;
                };

                if (!state.history.length) { toast('历史记录已为空', 'info'); return; }
                if (!state.clearArmed) {
                    state.clearArmed = true;
                    btn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> 再次点击确认清空';
                    btn.classList.add('btn-danger');
                    setTimeout(() => { if (state.clearArmed) reset(); }, 3000);
                    return;
                }
                state.history = [];
                reset();
                persistHistory();
                renderHistory();
                toast('历史记录已清空', 'success');
            }

            /* ==========================================================
             * 配置导出 / 导入 / 调试
             * ========================================================== */
            function exportConfig() {
                const config = {
                    name: 'AI文生图配置',
                    version: 3,
                    exportedAt: new Date().toISOString(),
                    settings: collectParams()
                };
                const url = URL.createObjectURL(
                    new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' })
                );
                const a = document.createElement('a');
                a.href = url;
                a.download = 'ai-image-config.json';
                document.body.appendChild(a);
                a.click();
                a.remove();
                setTimeout(() => URL.revokeObjectURL(url), 5000);
                toast('配置已导出（包含 API Key，请妥善保管）', 'success');
            }

            function importConfig(file) {
                const reader = new FileReader();
                reader.onload = () => {
                    try {
                        const cfg = JSON.parse(reader.result);
                        const s = cfg.settings || cfg;
                        Object.keys(s).forEach(k => {
                            if (k === 'watermark') { setWatermark(!!s[k]); return; }
                            if (k === 'negativePrompt') {
                                lsSet(LS.negPrompt, String(s[k] || ''));
                                if (state.promptMode === 'negative') {
                                    el.prompt.value = String(s[k] || '');
                                    updatePromptCount();
                                }
                                return;
                            }
                            if (k === 'prompt') {
                                el.prompt.value = String(s[k] || '');
                                lsSet(LS.prompt, el.prompt.value);
                                if (state.promptMode === 'prompt') updatePromptCount();
                                return;
                            }
                            if (!(k in el) || s[k] === null || typeof s[k] === 'object') return;
                            el[k].value = s[k];
                        });
                        saveAllFields();

                        updatePromptCount();
                        updateSizePresetActive();
                        toast('配置导入成功', 'success');
                    } catch (e) {
                        toast('配置文件解析失败，请检查文件格式', 'error');
                    }
                };
                reader.readAsText(file);
            }

            function copyCurl() {
                const p = collectParams();
                if (!p.apiKey || !p.apiUrl) { toast('请先填写 API Key 和 API URL', 'error'); return; }
                const curl = 'curl -X POST "' + p.apiUrl + '" \\\n' +
                    '  -H "Content-Type: application/json" \\\n' +
                    '  -H "Authorization: Bearer ' + p.apiKey + '" \\\n' +
                    "  -d '" + JSON.stringify(buildRequestBody(p)) + "'";
                copyText(curl, '请求命令已复制到剪贴板');
            }

            /* ==========================================================
             * 灯箱
             * ========================================================== */
            function openLightbox(src) {
                el.lightboxImg.src = src;
                el.lightbox.hidden = false;
                el.lightboxDownload.onclick = () => downloadImage(src, 'ai-image-' + Date.now() + '.png');
            }

            const closeLightbox = () => {
                el.lightbox.hidden = true;
                el.lightboxImg.src = '';
            };

            /* ==========================================================
             * 事件绑定
             * ========================================================== */
            function bindEvents() {
                // 设置抽屉
                el.settingsBtn.addEventListener('click', openDrawer);
                el.drawerClose.addEventListener('click', closeDrawer);
                el.drawerMask.addEventListener('click', closeDrawer);

                // 主题
                el.themeSwitch.addEventListener('change', function () {
                    const theme = this.checked ? 'dark' : 'light';
                    applyTheme(theme);
                    localStorage.setItem(LS.theme, theme);
                });

                // 字段自动保存
                FIELDS.forEach(f => {
                    el[f.id].addEventListener(f.change ? 'change' : 'input', () => saveField(f));
                });

                // 描述输入框：按当前模式保存到对应键（描述 / 负向提示词）
                el.prompt.addEventListener('input', () => {
                    updatePromptCount();
                    lsSet(state.promptMode === 'negative' ? LS.negPrompt : LS.prompt, el.prompt.value);
                });

                // 负面 / 灵感 / 水印 便利小按钮（主页）
                el.negModeBtn.addEventListener('click', () => {
                    switchPromptMode(state.promptMode === 'negative' ? 'prompt' : 'negative');
                });
                el.inspireBtn.addEventListener('click', () => {
                    setPrompt(INSPIRATIONS[Math.floor(Math.random() * INSPIRATIONS.length)]);
                    toast('已填入随机灵感，可继续修改', 'success');
                });
                el.watermarkBtn.addEventListener('click', () => {
                    setWatermark(!state.watermark);
                    toast('AI 生成水印已' + (state.watermark ? '开启' : '关闭'), 'info');
                });

                el.copyCurrentPromptBtn.addEventListener('click', () => {
                    const v = el.prompt.value.trim();
                    const isNeg = state.promptMode === 'negative';
                    if (!v) { toast((isNeg ? '负向提示词' : '描述') + '为空，无可复制', 'error'); return; }
                    copyText(v, (isNeg ? '负向提示词' : '描述') + '已复制');
                });

                // API Key 显隐
                el.toggleKeyBtn.addEventListener('click', () => {
                    const shown = el.apiKey.type === 'text';
                    el.apiKey.type = shown ? 'password' : 'text';
                    el.toggleKeyIcon.className = shown ? 'fas fa-eye' : 'fas fa-eye-slash';
                });

                // 尺寸预设
                el.sizePresets.querySelectorAll('.chip').forEach(chip => {
                    chip.addEventListener('click', () => {
                        el.width.value = chip.dataset.w;
                        el.height.value = chip.dataset.h;
                        saveField({ id: 'width', key: 'width' });
                        saveField({ id: 'height', key: 'height' });
                        updateSizePresetActive();
                    });
                });
                el.width.addEventListener('input', updateSizePresetActive);
                el.height.addEventListener('input', updateSizePresetActive);

                el.randomSeedBtn.addEventListener('click', () => {
                    const seed = Math.floor(Math.random() * 4294967295);
                    el.seed.value = seed;
                    saveField({ id: 'seed', key: 'seed' });
                    toast('已生成随机种子：' + seed, 'success');
                });

                // 生成
                el.generateBtn.addEventListener('click', generateImage);

                // 结果图片操作
                el.imageList.addEventListener('click', e => {
                    const block = e.target.closest('.image-block');
                    if (!block || !state.lastResult) return;
                    const img = state.lastResult.images[Number(block.dataset.index)];
                    if (!img) return;

                    const btn = e.target.closest('button[data-action]');
                    if (!btn) {
                        if (img.src) openLightbox(img.src);
                        return;
                    }
                    if (btn.dataset.action === 'copy') {
                        img.src ? copyImageUrl(btn, img.src) : toast('该图片数据未保存，无法复制', 'error');
                    } else if (btn.dataset.action === 'download') {
                        downloadImage(img.src, fileNameFor(state.lastResult, img));
                    }
                });

                // 历史记录
                el.historyList.addEventListener('click', e => {
                    const btn = e.target.closest('button[data-action]');
                    if (!btn) return;
                    const id = btn.closest('.history-item').dataset.id;
                    btn.dataset.action === 'restore' ? restoreHistory(id) : deleteHistory(id);
                });
                el.clearHistoryBtn.addEventListener('click', handleClearHistory);

                // 配置导入导出 / 调试
                el.exportBtn.addEventListener('click', exportConfig);
                el.importBtn.addEventListener('click', () => el.importFile.click());
                el.importFile.addEventListener('change', function () {
                    const file = this.files && this.files[0];
                    if (file) importConfig(file);
                    this.value = '';
                });
                el.copyCurlBtn.addEventListener('click', copyCurl);

                // 灯箱：点击背景或关闭按钮退出
                el.lightbox.addEventListener('click', e => {
                    if (e.target === el.lightbox || e.target.closest('#lightboxClose')) closeLightbox();
                });

                // 快捷键
                document.addEventListener('keydown', e => {
                    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                        e.preventDefault();
                        generateImage();
                    }
                    if (e.key === 'Escape') {
                        closeLightbox();
                        closeDrawer();
                    }
                });
            }

            /* ==========================================================
             * 初始化
             * ========================================================== */
            applyTheme(localStorage.getItem(LS.theme) || 'dark');
            loadSettings();
            bindEvents();
            bindImgError(el.imageList, false);
            bindImgError(el.historyList, true);
            updatePromptCount();
            updateSizePresetActive();
            loadHistory();
            renderHistory();
            el.year.textContent = new Date().getFullYear();
        })();

/* ═══════════ 头部内容 ═══════════ */
/* 名称、简介、标语都可以被主人改：存在 localStorage，改了优先用存的那份 */
function getName(){ return (profileStore.name || '').trim() || CONFIG.name; }
function getAbout(){ return (profileStore.about || '').trim() || CONFIG.about; }
/* 标语：支持多句（一行一句）轮播；没配就退回 CONFIG.slogan */
function getSlogans(){
  const custom = (profileStore.slogan || '').trim();
  if (!custom) return CONFIG.slogan.slice();
  const list = custom.split('\n').map(s => s.trim()).filter(Boolean);
  return list.length ? list : CONFIG.slogan.slice();
}

function applyProfile(){
  const name = getName();
  $('#nameText').textContent = name;
  document.title = name + ' · 个人主页';
  /* 加载页和页脚上也有名字，一起刷新。
     renderFoot 里的 VISIT_KEY 是 const，页面刚加载时可能还没初始化到那儿，
     所以用 try 兜住——真正改名时这些早就就绪了。 */
  const loaderName = $('#loaderName');
  if (loaderName) loaderName.textContent = name;
  try { renderFoot(); } catch(e){ /* 首次加载阶段还没准备好，稍后会重画 */ }
  /* mdRender 定义在后面，用函数声明提升兜底；万一还没就绪就先放纯文本 */
  const about = getAbout();
  $('#aboutText').innerHTML = (typeof mdRender === 'function')
    ? mdRender(about) : escHtml(about);
}
applyProfile();

/* 头像：单击说几句（随机），双击打开资料编辑 */
const AVATAR_LINES = [
  '别戳了，会秃',
  '再戳我要叫了啊',
  '这就是本人，如假包换',
  '双击我，能改名字和简介（要先登录）',
  '瞧一瞧看一看，正版头像',
  '戳一下就够了，还挺痒的',
  '想换头像？把 avatar.png 丢到同目录就行',
  '我在这儿站了一天了，怪累的'
];
let avatarLineIdx = [];
function pickAvatarLine(){
  if (!avatarLineIdx.length){
    avatarLineIdx = AVATAR_LINES.map((_, i) => i);
    /* 洗牌，一轮内不重复 */
    for (let i = avatarLineIdx.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [avatarLineIdx[i], avatarLineIdx[j]] = [avatarLineIdx[j], avatarLineIdx[i]];
    }
  }
  return AVATAR_LINES[avatarLineIdx.pop()];
}
/* 单击 / 双击要分开处理：单击要等一小会儿，确认没等到第二次点击才执行 */
let avatarClickTimer = null, avatarDbl = false;
$('#avatarWrap').addEventListener('click', () => {
  if (avatarDbl) return;
  clearTimeout(avatarClickTimer);
  avatarClickTimer = setTimeout(() => toast(pickAvatarLine()), 260);
});
$('#avatarWrap').addEventListener('dblclick', () => {
  avatarDbl = true;
  clearTimeout(avatarClickTimer);
  setTimeout(() => { avatarDbl = false; }, 400);
  openProfile();                       /* 内部会再判一次权限，访客只得到一句提示 */
});

/* ---- 资料编辑弹窗 ---- */
/* ⚠️ 改名和改简介都是"写入"，线上模式下必须先确认是管理员本人。
   这里曾经漏了判断，导致访客双击头像就能改标题——现在统一拦在最前，
   并且把双击提示文案一起收住，别让人白点一场。 */
function canEditProfile(){
  return !MODE.online || isAdminUser;
}
function openProfile(){
  if (!canEditProfile()){
    toast('只有登录后才能改名称和简介');
    return;
  }
  $('#pfName').value = getName();
  $('#pfAbout').value = getAbout();
  pfUpdatePreview();
  $('#profileMask').classList.add('open');
  setTimeout(() => $('#pfName').focus(), 60);
}
function closeProfile(){ $('#profileMask').classList.remove('open'); }
function pfUpdatePreview(){
  const v = $('#pfAbout').value.trim();
  $('#pfPreview').innerHTML = v ? mdRender(v) : '';
}
$('#pfAbout').addEventListener('input', pfUpdatePreview);
$('#pfName').addEventListener('keydown', e => { if (e.key === 'Enter') $('#pfSave').click(); });
$('#pfSave').addEventListener('click', async () => {
  /* 第二道闸：就算有人绕过入口、直接把弹窗的 open 类糊上，
     这里也不放行。写入永远要过权限判断。 */
  if (!canEditProfile()){ toast('只有登录后才能改名称和简介'); return; }
  const name = $('#pfName').value.trim();
  const about = $('#pfAbout').value.trim();
  if (!name){ toast('网站名称不能空着'); $('#pfName').focus(); return; }

  /* 线上模式 + 管理员：先同步到后端，成功后再更新本地。
     后端挂了就退回只存本地，至少自己电脑上能看到改动。 */
  if (MODE.online && isAdminUser){
    try{
      const r = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + adminToken
        },
        body: JSON.stringify({ name, about, slogan: profileStore.slogan || '' })
      });
      const data = await r.json().catch(() => null);
      if (!r.ok || !data || !data.ok){
        toast('同步到线上失败，已保存到本地');
      }
    }catch(e){
      toast('网络不通，已保存到本地');
    }
  }

  if (name === CONFIG.name && about === CONFIG.about){
    /* 改回原样等于没改，把存档清掉 */
    delete profileStore.name; delete profileStore.about;
  } else {
    profileStore.name = name;
    profileStore.about = about;
  }
  store.set(PROFILE_KEY, profileStore);
  applyProfile();
  closeProfile();
  toast('资料已保存');
});
$('#pfReset').addEventListener('click', () => {
  if (!confirm('恢复成默认的名称和简介？改过的内容会丢掉')){
    toast('资料已恢复默认');
    profileStore.name = CONFIG.name;
    profileStore.about = CONFIG.about;
    $('#pfName').value = CONFIG.name;
    $('#pfAbout').value = CONFIG.about;
    pfUpdatePreview();
    return;
  }
  profileStore.name = CONFIG.name;
  profileStore.about = CONFIG.about;
  $('#pfName').value = CONFIG.name;
  $('#pfAbout').value = CONFIG.about;
  pfUpdatePreview();
  toast('已填回默认内容，点保存生效');
});
$('#pfCancel').addEventListener('click', closeProfile);
$('#pfClose').addEventListener('click', closeProfile);
$('#profileMask').addEventListener('click', e => { if (e.target === $('#profileMask')) closeProfile(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#profileMask').classList.contains('open')) closeProfile();
});
let sloganIdx = 0;
function rotateSlogan(){
  const list = getSlogans();
  $('#slogan').textContent = list[sloganIdx % list.length];
  sloganIdx++;
}
rotateSlogan();
setInterval(rotateSlogan, 4000);

/* ═══════════ 一言 / 每日一言 ═══════════ */
/* 取出/渲染逻辑；来源配置（quoteStore）在设置区块里定义 */
/* 主人写的话：一行一句，也认「句子 —— 出处」这种写法 */
function quoteLines(){
  const raw = (quoteStore.lines || '').trim();
  if (!raw) return [];
  return raw.split('\n').map(s => s.trim()).filter(Boolean).map(line => {
    const m = line.match(/^(.*?)\s*(?:——|--|\|\|)\s*(.+)$/);
    return m ? { text: m[1].trim(), from: m[2].trim() } : { text: line, from: '' };
  });
}
/* 内置兜底：自定义和接口都没有时用，保证这块永远是满的 */
function builtinQuotes(){
  return CONFIG.fallbackQuotes.slice();
}
function pickLocalQuote(){
  const custom = quoteLines();
  const pool = custom.length ? custom : builtinQuotes().map(q => ({ text: q, from: '' }));
  return pool[Math.floor(Math.random() * pool.length)];
}
function renderQuote(q){
  const el = $('#hitokoto');
  if (!q || !q.text){
    el.textContent = '今天也要好好吃饭。';
    return;
  }
  /* 接口返回的内容不可信，统一转义再拼，绝不直接塞 innerHTML */
  const from = q.from ? '&ensp;—— ' + escHtml(q.from) : '';
  el.innerHTML = '<em>' + escHtml(q.text) + '</em>' + from;
}

/* 从接口拿：默认走一言，地址可以在设置里换成自己的。
   认两种返回格式——
   1) 一言格式：{"hitokoto":"句子","from":"出处"}
   2) 通用格式：{"text":"句子","from":"出处"} 或 {"content":"…"} */
function fetchRemoteQuote(timeoutMs){
  const url = (quoteStore.api || '').trim() || 'https://v1.hitokoto.cn/?encode=json';
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs || 3000);
  return fetch(url, { signal: ctrl.signal })
    .then(r => r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))
    .then(d => {
      clearTimeout(timer);
      const text = String((d && (d.hitokoto || d.text || d.content || d.msg)) || '').trim();
      if (!text) return Promise.reject(new Error('返回为空'));
      const from = String((d && (d.from || d.source || d.author)) || '').trim();
      return { text, from };
    })
    .catch(err => { clearTimeout(timer); throw err; });
}

let quoteLoading = false;
function loadQuote(){
  const el = $('#hitokoto');
  const src = quoteStore.source;
  /* 纯本地：一步到位，不碰网络 */
  if (src === 'local'){
    renderQuote(pickLocalQuote());
    return;
  }
  if (quoteLoading) return;
  quoteLoading = true;
  /* 混合模式先上本地句子，不等网络；远程 3 秒内回来了再悄悄替换。
     弱网下这就不会一直停在「正在取一句话…」 */
  if (src === 'mix') renderQuote(pickLocalQuote());
  else el.textContent = '正在取一句话…';
  fetchRemoteQuote(3000)
    .then(q => { quoteLoading = false; renderQuote(q); })
    .catch(() => {
      quoteLoading = false;
      if (src === 'api'){
        /* 纯接口模式：接口挂了就直说，别偷偷换成别的句子糊弄主人 */
        el.textContent = '接口没取到，去设置里检查一下地址';
      } else {
        renderQuote(pickLocalQuote());
      }
    });
}
loadQuote();
/* 点一下「每日一言」换一句 */
$('#hitokoto').addEventListener('click', () => {
  if (!quoteLoading) loadQuote();
});

/* 便签 / 待办的数据先在这里落地：下面四宫格卡片一渲染就要读它们，
   渲染函数本体仍在各自板块里定义。 */
let notes = store.get('notes', []);
/* 老版本存的便签没有 id，补一个，不然导入去重认不出来 */
notes.forEach(n => { if (!n.id) n.id = uid(); });
let todos = store.get('todos', []);
todos.forEach(t => { if (!t.id) t.id = uid(); });
let posts = store.get('posts', []);

/* ═══════════ 统计四宫格 + 建站天数 ═══════════ */
/* 上左=动态（发了几篇文章） 上右=真实到访 下左=便签 下右=待办
   单击报数、双击跳转；数字全部实时算（便签/待办/博客改动后重渲染一次）。
   放在便签、待办初始化之后：卡片第一次渲染就能读到真实数据。 */
const VISIT_KEY = 'visits';            /* 本机计数（只有离线/本地模式用） */
const VISIT_SESSION = 'visitCounted';  /* sessionStorage 标记：一个会话只记一次 */

/* 真实到访：线上走 /api/visits（D1 计数，GET 读 / POST +1），全设备同一个数。
   本机计数只在没有后端的离线模式兜底。
   一个会话只 POST 一次（sessionStorage 去重），刷新不涨。 */
let visitCount = 0;
let visitIsCloud = false;

/* MODE 的 const 要到脚本后半段才初始化；统计区在初始化阶段就会渲染，
   直接读 MODE.online 会踩 TDZ——包一层 try 安全地问。
   返回 'online' | 'offline' | 'unknown'（还没探测）。 */
function onlineState(){
  try{
    if (!MODE.checked) return 'unknown';
    return MODE.online ? 'online' : 'offline';
  }catch(e){ return 'unknown'; }
}

function bumpVisit(){
  /* 本机计数：重新进入网页 +1；页面内刷新不算 */
  let counted = false;
  try{ counted = sessionStorage.getItem(VISIT_SESSION) === '1'; }catch(e){}
  if (!counted){
    try{ sessionStorage.setItem(VISIT_SESSION, '1'); }catch(e){}
    const v = store.get(VISIT_KEY, 0) + 1;
    store.set(VISIT_KEY, v);
    return v;
  }
  return store.get(VISIT_KEY, 0);
}

async function refreshVisits(){
  if (onlineState() !== 'online'){ return; }
  try{
    let counted = false;
    try{ counted = sessionStorage.getItem(VISIT_SESSION) === '1'; }catch(e){}
    const r = counted
      ? await fetch('/api/visits', { headers: { 'Accept': 'application/json' } })
      : await fetch('/api/visits', { method: 'POST', headers: { 'Accept': 'application/json' } });
    if (!r.ok) return;
    const d = await r.json();
    if (d && d.ok && typeof d.count === 'number'){
      visitCount = d.count;
      visitIsCloud = true;
      if (!counted){ try{ sessionStorage.setItem(VISIT_SESSION, '1'); }catch(e){} }
      renderStats();
      renderFoot();
    }
  }catch(e){ /* 计数拿不到不影响页面 */ }
}

/* 卡片数据源：每张卡片自带「当前数量」+「单击文案池」+「双击去哪」
   文案池：每张备 6 句（有数据时 6 句，空的时候也 6 句），单击随机抽一句，
   有数据的句子用 {n} 占位（{done} 是待办已完成数）。 */
const STAT_CARDS = [
  {
    key: 'posts', label: '动态', go(){ switchTab('blog'); },
    count(){ return posts.length; },
    has: [
      '已发布 {n} 条动态',
      '攒了 {n} 篇，还在继续写',
      '一共 {n} 条，慢慢更',
      '{n} 条动态躺在博客里',
      '写过 {n} 条了，翻翻看？',
      '目前 {n} 条，双击去博客'
    ],
    none: [
      '还未发布动态，去写第一篇吧',
      '博客还空着，等你开张',
      '一条动态都没有呢',
      '还没动笔，双击去写一篇',
      '零条动态，一片空白',
      '空空的，第一篇就交给你了'
    ]
  },
  {
    key: 'visits', label: '真实到访', go(){ refreshVisits(); },
    count(){ return visitCount; },
    has: [
      '已有 {n} 次到访',
      '这里被进来过 {n} 次',
      '累计 {n} 次推门而入',
      '{n} 次打开，谢谢光临',
      '到访计数器：{n}',
      '被看了 {n} 次啦'
    ],
    none: [
      '还没有人到访',
      '第一个来的是你吗',
      '到访记录一片空白',
      '暂时没人来过',
      '门可罗雀，安静得很',
      '还没记录到任何到访'
    ]
  },
  {
    key: 'notes', label: '便签·仅本机', go(){ goTool('notes'); },
    count(){ return notes.length; },
    has: [
      '本机贴了 {n} 张便签',
      '手边记着 {n} 张便签',
      '{n} 张便签，随手记下来的',
      '一共 {n} 张，双击去看',
      '本机便签有 {n} 张',
      '{n} 张小纸条待你翻看'
    ],
    none: [
      '一张便签都还没有',
      '本机还没贴过便签',
      '还没贴过便签',
      '便签墙一片空白',
      '零张便签，随手记点什么吧',
      '还没有小纸条贴上去'
    ]
  },
  {
    key: 'todos', label: '待办·仅本机', go(){ goTool('todos'); },
    count(){ return todos.length; },
    has: [
      '已有 {n} 条待办，完成 {done} 条',
      '{n} 条待办等着，完成 {done} 条',
      '清单上 {n} 条，划掉了 {done} 条',
      '共 {n} 条，已完成 {done} 条',
      '{n} 件要做，完成 {done} 件',
      '待办 {n} 条，完成进度 {done}'
    ],
    none: [
      '暂无待办，清清爽爽',
      '清单空的，一身轻松',
      '没有待办，偷个懒吧',
      '一条待办都没有',
      '无事一身轻，清单是空的',
      '空清单，今天可以歇口气'
    ]
  }
];

/* 从文案池里随机抽一句，把 {n} / {done} 填进去。
   按「有数据 / 空」分别记已抽过的下标，抽完一整轮才重置，
   所以连点几次不会给同一句；池子切换（从 0 条变成有数据）也各自独立。 */
const hintMemo = {};
function pickHint(card, n){
  const pool = n ? card.has : card.none;
  const bucket = card.key + (n ? ':has' : ':none');
  const done = todos.filter(t => t.done).length;
  if (!hintMemo[bucket]) hintMemo[bucket] = [];
  let left = pool.map((_, i) => i).filter(i => !hintMemo[bucket].includes(i));
  if (!left.length){
    hintMemo[bucket] = [];
    left = pool.map((_, i) => i);
  }
  const pick = left[Math.floor(Math.random() * left.length)];
  hintMemo[bucket].push(pick);
  return pool[pick].replace(/\{n\}/g, n).replace(/\{done\}/g, done);
}

/* 跳去工具页的某个子界面 */
function goTool(name){
  hideStatHint();
  switchTab('tools');
  showTool(name);
}

/* ---- 单击提示：卡片下方浮出小气泡，2.8 秒后自己淡掉 ---- */
let hintTimer = null;
function hideStatHint(){
  clearTimeout(hintTimer);
  document.querySelectorAll('.stat-hint.on').forEach(el => {
    el.classList.remove('on');
    /* 卡片上的兜底层级类一起摘掉 */
    const card = el.closest('.stat.clickable');
    if (card) card.classList.remove('hint-on');
  });
}
function showStatHint(el, text){
  hideStatHint();
  if (!el) return;
  el.textContent = text;
  /* 先排掉上一次的过渡，再加类，气泡每次都重新弹一下 */
  void el.offsetWidth;
  el.classList.add('on');
  /* 老浏览器不认 :has 时靠这个类把整张卡片抬起来 */
  const card = el.closest('.stat.clickable');
  if (card) card.classList.add('hint-on');
  hintTimer = setTimeout(hideStatHint, 2800);
}

/* 渲染四宫格：每次调用重建，数字永远跟便签/待办/文章同步 */
function renderStats(){
  const box = $('#stats');
  if (!box) return;
  box.innerHTML = '';
  STAT_CARDS.forEach(c => {
    const d = document.createElement('div');
    d.className = 'stat clickable';
    d.dataset.stat = c.key;
    d.tabIndex = 0;
    d.setAttribute('role', 'button');
    d.title = '单击看数量 · 双击前往';
    const vs = onlineState();
    const label = c.key === 'visits'
      ? (vs === 'online' ? '真实到访' : (vs === 'offline' ? '本机访问' : '到访'))
      : c.label;
    d.innerHTML = '<b>' + c.count() + '</b><span>' + escHtml(label) + '</span>' +
      '<em class="stat-hint"></em>';
    const hint = d.querySelector('.stat-hint');
    /* 单击：随机抽一句报数量 */
    d.addEventListener('click', () => showStatHint(hint, pickHint(c, c.count())));
    /* 双击：跳转对应页面 */
    d.addEventListener('dblclick', () => c.go());
    /* 键盘：回车看数量，Shift+回车跳转 */
    d.addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      if (e.shiftKey) c.go(); else showStatHint(hint, pickHint(c, c.count()));
    });
    box.appendChild(d);
  });
}

renderStats();

/* 页脚：建站天数照旧，把访问数换成同一份真实计数。
   抽成函数是为了改名后能立刻重画——名字用的是 getName()，跟着设置走。

   注意：建站天数那个数字单独包了一层 <b class="foot-days">，
   它是管理员入口的触发点，必须能被单独点中 / 单独替换成输入框，
   所以这里不能用 textContent 一把刷，得走 innerHTML。

   入口的状态机（footPhase 那套）必须声明在本函数之前：
   renderFoot() 是立即执行的，跑到 bindFootDays 时如果变量还在 TDZ，
   整个脚本会直接抛错挂掉。 */
const FOOT_NEED_1 = 5;    /* 第一段：点亮入口 */
const FOOT_NEED_2 = 2;    /* 第二段：唤出输入框 */
const FOOT_GAP    = 1400; /* 两下之间超过这个间隔就重新数 */

let footPhase = 1, footClicks = 0, footTimer = null, footErrEl = null;

function renderFoot(){
  const since = new Date(CONFIG.since + 'T00:00:00');
  const days = Math.max(1, Math.floor((Date.now() - since.getTime()) / 86400000));
  $('#foot').innerHTML =
    '© ' + new Date().getFullYear() + ' ' + escHtml(getName()) +
    ' · 已运行 <b class="foot-days" id="footDays">' + days + '</b> 天' +
    ' · 被访问 ' + visitCount +
    ' 次 · 本机数据 ' + storageInfo() + 'KB';
  bindFootDays();
}
renderFoot();

/* ═══════════ 折腾日志 / 关于 ═══════════ */
/* 日志渲染。每条 = 日期 + 标题 + 小标签 + 若干段正文。
   全部走 escHtml：正文里哪天顺手打了引号也不会把整块结构崩掉。
   有 tags 就渲染成小圆片，没 tags 的就干净一点，不占位置。 */
function renderLog(){
  const box = $('#timeline');
  if (!box) return;
  const list = CONFIG.log || [];

  box.innerHTML = list.map(it => {
    const tags = (it.tags || []).length
      ? '<div style="margin:4px 0 5px">' + it.tags.map(t =>
          '<span class="log-tag' + (/坑|bug|安全/i.test(t) ? ' warn' : '') + '">' +
          escHtml(t) + '</span>').join('') + '</div>'
      : '';
    const paras = (it.body || []).map(p => '<p>' + escHtml(p) + '</p>').join('');
    return '<div class="log-item">' +
             '<div class="log-date">' + escHtml(it.date) + '</div>' +
             '<h4>' + escHtml(it.title) + '</h4>' +
             tags + paras +
           '</div>';
  }).join('');

  /* 首页默认只露最近 3 条：「查看全部 N 条」展开整段，再点收起。
     不再把内容塞进 340px 滚窗——访客进来的第一眼就该看到有东西。 */
  const sub = $('#logSub');
  const sc = $('#logScroll');
  const tg = $('#logToggle');
  const N = Math.min(3, list.length);
  const setSub = () => {
    if (!sub) return;
    sub.textContent = sc && sc.classList.contains('collapsed')
      ? '共 ' + list.length + ' 条 · 先看最近 ' + N + ' 条'
      : '共 ' + list.length + ' 条';
  };
  if (sc) sc.classList.add('collapsed');
  setSub();
  if (tg){
    if (list.length > 3){
      tg.style.display = '';
      tg.textContent = '查看全部 ' + list.length + ' 条日志 ↓';
      tg.onclick = () => {
        const collapsed = sc.classList.toggle('collapsed');
        tg.textContent = collapsed ? ('查看全部 ' + list.length + ' 条日志 ↓') : '收起日志 ↑';
        setSub();
        if (collapsed && sc.scrollIntoView) sc.scrollIntoView({ block: 'start', behavior: 'smooth' });
      };
    }else{
      tg.style.display = 'none';
    }
  }
}
renderLog();

$('#aboutText').textContent = CONFIG.about;
$('#contactText').textContent = '邮箱：' + CONFIG.emails.join(' / ');
$('#contactBtns').innerHTML = CONFIG.contacts
  .filter(c => c.url)
  .map(c => '<button class="btn" data-url="' + escHtml(c.url) + '">' + escHtml(c.label) + '</button>').join('');
$('#contactBtns').querySelectorAll('button').forEach(b =>
  b.addEventListener('click', () => window.open(b.dataset.url, '_blank')));

/* ═══════════ 便签墙 ═══════════ */
const NOTE_COLORS = ['#f7e8a4','#f6c6c0','#bcd9ea','#c3e6ce','#d8c7e8'];
let noteColorIdx = 0;
const ncWrap = $('#noteColors');
const composer = $('#composer');
const noteInput = $('#noteInput');

function syncNoteColor(){
  composer.style.background = NOTE_COLORS[noteColorIdx];
  ncWrap.querySelectorAll('.nc').forEach((n, j) => n.classList.toggle('active', j === noteColorIdx));
}
NOTE_COLORS.forEach((c, i) => {
  const d = document.createElement('button');
  d.type = 'button';
  d.className = 'nc';
  d.style.background = c;
  d.title = '换这张的颜色';
  d.addEventListener('click', () => { noteColorIdx = i; syncNoteColor(); });
  ncWrap.appendChild(d);
});
syncNoteColor();

/* 字数 + 自动增高 */
function noteAutoGrow(){
  noteInput.style.height = 'auto';
  noteInput.style.height = Math.max(54, noteInput.scrollHeight) + 'px';
}
noteInput.addEventListener('input', () => {
  $('#noteCount').textContent = noteInput.value.length + ' / 120';
  noteAutoGrow();
});
noteInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)){ e.preventDefault(); addNote(); }
});

function fmtNoteTime(ts){
  const d = new Date(ts);
  return (d.getMonth() + 1) + '.' + d.getDate();
}

function renderNotes(){
  const grid = $('#noteGrid');
  grid.innerHTML = '';
  const q = ($('#noteSearch').value || '').trim().toLowerCase();
  /* 置顶的排前面，其余保持新贴在上；搜索时按关键词过滤 */
  let list = notes.map((n, idx) => ({ n, idx }));
  if (q) list = list.filter(x => x.n.t.toLowerCase().includes(q));
  list.sort((a, b) => (b.n.s ? 1 : 0) - (a.n.s ? 1 : 0));
  list.forEach(({ n, idx }) => {
    const d = document.createElement('div');
    d.className = 'note';
    d.style.background = NOTE_COLORS[n.c % NOTE_COLORS.length];
    /* 置顶的便签不歪头，一眼认出 */
    if (!n.s) d.style.transform = 'rotate(' + (((idx * 7) % 5) - 2) + 'deg)';
    d.textContent = n.t;
    d.title = '点击换颜色';
    const star = document.createElement('button');
    star.className = 'star' + (n.s ? ' on' : '');
    star.textContent = '★';
    star.title = n.s ? '取消置顶' : '置顶';
    star.addEventListener('click', e => {
      e.stopPropagation();
      n.s = !n.s;
      store.set('notes', notes);
      renderNotes();
    });
    d.appendChild(star);
    const time = document.createElement('span');
    time.className = 'time';
    time.textContent = fmtNoteTime(n.d || Date.now());
    d.appendChild(time);
    const del = document.createElement('button');
    del.className = 'del';
    del.textContent = '×';
    del.addEventListener('click', e => {
      e.stopPropagation();
      notes.splice(idx, 1);
      store.set('notes', notes);
      renderNotes();
    });
    d.appendChild(del);
    d.addEventListener('click', () => {
      n.c = (n.c + 1) % NOTE_COLORS.length;
      store.set('notes', notes);
      renderNotes();
    });
    grid.appendChild(d);
  });
  $('#noteEmpty').style.display = list.length ? 'none' : '';
  $('#noteEmpty').textContent = q ? '没有匹配「' + q + '」的便签' : '墙上空空的，贴第一张吧';
  $('#noteStat').textContent = q ? list.length + ' / ' + notes.length + ' 张' : notes.length + ' 张';
  /* 主页便签卡片跟着变 */
  if (typeof renderStats === 'function') renderStats();
}
$('#noteSearch').addEventListener('input', renderNotes);
function addNote(){
  const t = noteInput.value.trim();
  if (!t){ noteInput.focus(); toast('先写点内容'); return; }
  notes.unshift({ id: uid(), t, c: noteColorIdx, d: Date.now() });
  store.set('notes', notes);
  noteInput.value = '';
  $('#noteCount').textContent = '0 / 120';
  noteAutoGrow();
  renderNotes();
}
$('#noteAdd').addEventListener('click', addNote);
renderNotes();

/* ═══════════ 待办（与便签同页） ═══════════ */
function renderTodos(){
  const ul = $('#todoList');
  ul.innerHTML = '';
  todos.forEach((t, i) => {
    const li = document.createElement('li');
    if (t.done) li.className = 'done';
    const cb = document.createElement('input');
    cb.type = 'checkbox'; cb.checked = !!t.done;
    cb.addEventListener('change', () => { t.done = cb.checked; store.set('todos', todos); renderTodos(); });
    const span = document.createElement('span');
    span.className = 'txt'; span.textContent = t.t;
    const del = document.createElement('button');
    del.className = 'del'; del.textContent = '×';
    del.addEventListener('click', () => { todos.splice(i, 1); store.set('todos', todos); renderTodos(); });
    li.appendChild(cb); li.appendChild(span); li.appendChild(del);
    ul.appendChild(li);
  });
  const done = todos.filter(t => t.done).length;
  $('#todoEmpty').style.display = todos.length ? 'none' : '';
  $('#todoStat').textContent = todos.length + ' 条 · 完成 ' + done;
  /* 主页待办卡片跟着变 */
  if (typeof renderStats === 'function') renderStats();
}
function addTodo(){
  const input = $('#todoInput');
  const t = input.value.trim();
  if (!t){ toast('先写内容'); return; }
  todos.unshift({ id: uid(), t, done: false, d: Date.now() });
  store.set('todos', todos);
  input.value = '';
  renderTodos();
}
$('#todoAdd').addEventListener('click', addTodo);
$('#todoInput').addEventListener('keydown', e => { if (e.key === 'Enter') addTodo(); });
$('#todoClearDone').addEventListener('click', () => {
  const n = todos.filter(t => t.done).length;
  if (!n){ toast('没有已完成的'); return; }
  todos = todos.filter(t => !t.done);
  store.set('todos', todos);
  renderTodos();
  toast('清掉了 ' + n + ' 条');
});
$('#todoExport').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ version: 2, exportedAt: new Date().toISOString(), todos, notes, posts }, null, 2)],
    { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'homepage-backup-' + new Date().toISOString().slice(0, 10) + '.json';
  a.click();
  URL.revokeObjectURL(a.href);
  toast('备份已下载（文章 + 待办 + 便签）');
});
$('#todoImport').addEventListener('click', () => $('#todoFile').click());
$('#todoFile').addEventListener('change', e => {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const data = JSON.parse(r.result);
      if (Array.isArray(data.todos)){
        const ids = new Set(todos.map(t => t.id));
        todos = data.todos.filter(t => t && !ids.has(t.id)).map(t =>
          ({ id: uid(), t: String(t.t || ''), done: !!t.done, d: t.d || Date.now() }))
          .concat(todos);
        store.set('todos', todos);
      }
      if (Array.isArray(data.notes)){
        const ids = new Set(notes.map(n => n.id));
        notes = data.notes.filter(n => n && n.t && !ids.has(n.id)).map(n =>
          ({ id: uid(), t: String(n.t), c: n.c | 0, s: !!n.s, d: n.d || Date.now() }))
          .concat(notes);
        store.set('notes', notes);
      }
      if (Array.isArray(data.posts)){
        const ids = new Set(posts.map(p => p.id));
        posts = data.posts.filter(p => p && p.id && !ids.has(p.id)).concat(posts);
        store.set('posts', posts);
      }
      renderTodos(); renderNotes(); renderBlogList();
      toast('导入成功');
    } catch(err){ toast('文件格式不对'); }
  };
  r.readAsText(f);
  e.target.value = '';
});
renderTodos();

/* ═══════════ 管理员 & 数据层 ═══════════
 *
 * 两种运行环境：
 *   1. 部署在 Cloudflare Pages 上（有 /api）→ 文章走 D1，登录走后端验签
 *   2. 本地双击打开 / 断网 → 自动降级，文章走 localStorage，跟以前一样
 *
 * 降级是自动判断的：探测一次 /api/posts，通了就是线上模式，
 * 不通（404 / 网络错 / file:// 协议）就当本地模式。这样主人本地随时能写，
 * 传上去之后又自动变多人可见。
 */

const MODE = { online: false, checked: false };
const TOKEN_KEY = 'adminToken';

let adminToken = '';
try{ adminToken = localStorage.getItem(TOKEN_KEY) || ''; }catch(e){}
let isAdminUser = false;

/* ---- 探测后端是否可用 ---- */
async function probeBackend(){
  if (MODE.checked) return MODE.online;
  MODE.checked = true;
  if (location.protocol === 'file:'){ MODE.online = false; return false; }
  try{
    const r = await fetch('/api/posts', { method: 'GET', headers: { 'Accept': 'application/json' } });
    /* 只要返回的是 JSON 就说明后端在，哪怕是 401 */
    const ct = r.headers.get('content-type') || '';
    MODE.online = ct.includes('application/json');
  }catch(e){
    MODE.online = false;
  }
  return MODE.online;
}

/* ---- 统一请求：自动带 token，401 就当作掉线 ---- */
async function api(path, opts = {}){
  const headers = Object.assign({ 'Accept': 'application/json' }, opts.headers || {});
  if (opts.body !== undefined && !headers['Content-Type']){
    headers['Content-Type'] = 'application/json';
  }
  if (adminToken) headers['Authorization'] = 'Bearer ' + adminToken;

  /* 默认 15 秒超时：弱网下请求一直挂着不返回，界面会像卡死 */
  const ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  const timer = ctrl ? setTimeout(() => ctrl.abort(), opts.timeout || 15000) : null;
  let r;
  try{
    r = await fetch(path, Object.assign({}, opts, { headers, signal: ctrl ? ctrl.signal : opts.signal }));
  }catch(err){
    if (timer) clearTimeout(timer);
    if (err && err.name === 'AbortError') throw new Error('请求超时，网络可能不太好');
    throw err;
  }
  if (timer) clearTimeout(timer);
  let data = null;
  try{ data = await r.json(); }catch(e){}

  if (r.status === 401 && adminToken){
    /* token 过期或失效：清掉，退回访客态 */
    setAdmin(false);
    toast('登录已过期，请重新登录');
  }
  if (!r.ok) throw Object.assign(new Error((data && data.error) || ('请求失败 ' + r.status)), { status: r.status, data });
  return data;
}

/* ---- 登录态切换：整个页面的"能不能编辑"都靠 body.is-admin 这一个类 ---- */
function setAdmin(on){
  isAdminUser = !!on;
  document.body.classList.toggle('is-admin', isAdminUser);
  if (!on){
    adminToken = '';
    try{ localStorage.removeItem(TOKEN_KEY); }catch(e){}
  }else{
    try{ localStorage.setItem(TOKEN_KEY, adminToken); }catch(e){}
  }
  const who = $('#adminWho');
  if (who) who.textContent = isAdminUser ? '已登录 · 可以写文章了' : '';
}
/* ═══════════ 神秘入口：藏在页脚「建站天数」上 ═══════════
 *
 * 暗号分两段，故意做得不像登录：
 *   第一段：单击那个数字 5 下 → 数字亮一下 + 飘一句"触发了神秘入口…"
 *   第二段：再单击 2 下 → 数字原地变成密码输入框，输对就进管理模式
 *
 * 分两段是为了防误触：不知道暗号的人随手点几下，最多看到一句没头没尾的
 * 提示，不会真的把输入框调出来。页面上也没有任何登录按钮可点。
 *
 * （状态变量与方法都定义在 renderFoot 上方，这里是后续的行为实现）
 */

/* 每次 renderFoot() 重画页脚，这个数字元素都是新的，
   所以事件必须重新绑一遍（别的元素不用，只有它是动态的）。 */
function bindFootDays(){
  const el = $('#footDays');
  if (!el) return;

  /* 已经是输入框状态就别重复绑（重画页脚会把输入框冲掉，这里兜一下） */
  if (footPhase === 3) return;

  el.addEventListener('click', () => {
    if (footPhase === 3) return;                     /* 已经变输入框了，不再数点击 */
    if (isAdminUser) return;                          /* 登录了就不玩这套了 */

    footClicks++;
    clearTimeout(footTimer);
    footTimer = setTimeout(() => { footClicks = 0; }, FOOT_GAP);   /* 断开就重新计数 */

    if (footPhase === 1){
      if (footClicks >= FOOT_NEED_1){
        footPhase = 2;
        footClicks = 0;
        clearTimeout(footTimer);
        el.classList.add('hot');
        toast('触发了神秘入口…再点两下试试', 2600);
      }
      return;
    }

    /* 第二段 */
    if (footClicks >= FOOT_NEED_2){
      footClicks = 0;
      clearTimeout(footTimer);
      showFootPwd();
    }
  });
}

/* 把数字原地换成输入框，页脚其它文字一个字都不动 */
function showFootPwd(){
  const el = $('#footDays');
  if (!el || footPhase === 3) return;

  footPhase = 3;
  clearFootErr();

  const input = document.createElement('input');
  input.type = 'password';
  input.className = 'foot-pwd';
  input.id = 'footPwd';
  input.placeholder = '密码';
  input.autocomplete = 'current-password';
  input.spellcheck = false;
  input.value = '';                       /* 原来的数字被清掉，位置交给输入框 */
  el.replaceWith(input);
  input.focus();
  input.select();

  input.addEventListener('keydown', e => {
    if (e.key === 'Enter'){ e.preventDefault(); footLogin(); }
    else if (e.key === 'Escape'){ e.preventDefault(); restoreFootDays(); }
  });
  /* 点到别处不自动收起——输一半误点就白输了，宁可让它留着 */
}

/* 撤掉输入框、把数字放回去（Esc 或登录失败重来时用） */
function restoreFootDays(){
  const input = $('#footPwd');
  if (input) input.remove();
  clearFootErr();
  footPhase = 1;
  footClicks = 0;
  renderFoot();
}

function clearFootErr(){
  if (footErrEl && footErrEl.parentNode) footErrEl.remove();
  footErrEl = null;
}

function footError(msg){
  clearFootErr();
  const foot = $('#foot');
  if (!foot) return;
  footErrEl = document.createElement('span');
  footErrEl.className = 'foot-err';
  footErrEl.textContent = msg;
  foot.appendChild(footErrEl);
}

async function footLogin(){
  const input = $('#footPwd');
  if (!input) return;
  const pwd = input.value;
  if (!pwd){ footError('请输入密码'); input.focus(); return; }

  if (!MODE.online){
    /* 本地打开没有后端，本地模式本来就不需要登录 */
    footError('现在是本地模式（没连后端），不用登录，直接写就行');
    return;
  }

  input.disabled = true;
  clearFootErr();

  try{
    const data = await api('/api/login', {
      method: 'POST',
      body: JSON.stringify({ password: pwd })
    });
    adminToken = data.token;
    setAdmin(true);
    input.remove();
    footPhase = 1;
    renderFoot();                     /* 数字回来了，页脚恢复原样 */
    toast('欢迎回来，管理员', 2400);
    await reloadPosts();
    renderBlogList();
    renderStats();
    renderDrafts();
  }catch(e){
    input.disabled = false;
    input.value = '';
    input.focus();
    footError(e.message || '登录失败');
  }
}

$('#adminLogout').addEventListener('click', () => {
  setAdmin(false);
  footPhase = 1;
  footClicks = 0;
  toast('已退出登录');
  reloadPosts().then(() => { renderBlogList(); renderStats(); renderDrafts(); });
  switchTab('home');
});

/* ---- 文章数据层：线上用 D1，本地用 localStorage ---- */
/* 本地草稿箱单独一个键，跟线上文章分开存 —— 断网写的东西都进这里 */
function localDrafts(){
  const arr = store.get('localDrafts', []);
  return Array.isArray(arr) ? arr : [];
}
function saveLocalDrafts(arr){ store.set('localDrafts', arr); }

/* 拉文章：线上模式拿服务端的，本地模式拿 localStorage 的 */
async function reloadPosts(){
  if (!MODE.online){ return; }   /* 本地模式 posts 已经由 localStorage 初始化好了 */
  try{
    const data = await api('/api/posts');
    posts = data.posts || [];
    isAdminUser = !!data.admin;
    if (isAdminUser){
      document.body.classList.add('is-admin');
      /* 管理视角可能含草稿/未发布，不写公开缓存 */
      try{ localStorage.removeItem('cache.posts'); }catch(_){}
    }else{
      document.body.classList.remove('is-admin');
      /* 访客视角的公开列表存一份，弱网/断网时下次进站直接先显示 */
      try{ localStorage.setItem('cache.posts', JSON.stringify({ at: Date.now(), posts })); }catch(_){}
    }
  }catch(e){
    toast('文章没拉到：' + e.message);
  }
}

/* 写 / 改文章：两种模式分别落库 */
async function persistPost(p){
  if (MODE.online){
    if (isAdminUser){
      /* 登录了：直接存到线上 */
      const data = await api('/api/posts', {
        method: 'POST',
        body: JSON.stringify({
          id: p.id, title: p.title, body: p.body, tags: p.tags,
          status: p.status, created: p.created, updated: p.updated,
          pinned: !!p.pinned, shareable: p.shareable !== false
        })
      });
      return { where: 'cloud', saved: data.saved && data.saved[0] };
    }
    /* 没登录：存进本地草稿箱，等登录后再上传 */
    const drafts = localDrafts();
    const i = drafts.findIndex(d => d.id === p.id);
    if (i >= 0) drafts[i] = p; else drafts.unshift(p);
    saveLocalDrafts(drafts);
    return { where: 'local' };
  }
  /* 完全本地模式：还按老路子存 */
  const i = posts.findIndex(x => x.id === p.id);
  if (i >= 0) posts[i] = p; else posts.push(p);
  store.set('posts', posts);
  return { where: 'local-mode' };
}

async function removePost(id){
  if (MODE.online && isAdminUser){
    await api('/api/posts/' + encodeURIComponent(id), { method: 'DELETE' });
    return;
  }
  if (MODE.online){
    /* 没登录时"删"的只能是本地草稿 */
    const drafts = localDrafts().filter(d => d.id !== id);
    saveLocalDrafts(drafts);
    return;
  }
  posts = posts.filter(x => x.id !== id);
  store.set('posts', posts);
}

async function setPostStatus(id, status){
  if (MODE.online && isAdminUser){
    await api('/api/posts/' + encodeURIComponent(id), {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
  }
  const p = posts.find(x => x.id === id);
  if (p){ p.status = status; p.updated = Date.now(); }
}

/* 改置顶 / 可分享开关。跟 setPostStatus 一样：线上走后端，本地只改内存。
   flags 形如 { pinned: true } 或 { shareable: false }，可以一起传。 */
async function setPostFlag(id, flags){
  if (MODE.online && isAdminUser){
    const data = await api('/api/posts/' + encodeURIComponent(id), {
      method: 'PATCH',
      body: JSON.stringify(flags)
    });
    /* 后端回传了最新对象，直接覆盖本地副本，省得再拉一次列表 */
    const i = posts.findIndex(x => x.id === id);
    if (i >= 0 && data && data.post) posts[i] = Object.assign(posts[i], data.post);
    return;
  }
  const p = posts.find(x => x.id === id);
  if (p) Object.assign(p, flags, { updated: Date.now() });
}

/* ═══════════ 博客：文章发布 + 在线编辑器 ═══════════ */
let editingId = null, viewPostId = null, saveTimer = null;

/* ---- 内置示例文章：仅首次打开注入，之后主人删光也不会再塞回来 ---- */
if (!store.get('postsSeeded', false) && posts.length === 0){
  const DAY = 86400000, now = Date.now();
  const SEED_POSTS = [
    {
      id: 'seed-1', created: now - 9 * DAY, updated: now - 9 * DAY,
      title: '欢迎来到我的主页', tags: ['公告'],
      body: [
        '这是我的个人主页，除了自我介绍，还带一个能直接写文章的博客。',
        '',
        '## 这个站有什么',
        '- **博客**：在线写文章，Markdown 编辑器 + 实时预览',
        '- **便签**：随手记，点卡片换颜色，还能置顶和搜索',
        '- **待办**：和便签在同一页，做完勾掉',
        '- **工具**：表情密文翻译器，配了密钥，密文发出去没钥匙解不开',
        '',
        '## 数据都在本机',
        '所有内容存在浏览器本地，不经过任何服务器。换设备或清缓存前，记得在「便签」页导出一份备份 JSON。',
        '',
        '> 设置里的「外观布局」可以切换博客的展示方式：列表、网格、瀑布流，挑个顺眼的。'
      ].join('\n')
    },
    {
      id: 'seed-2', created: now - 7 * DAY, updated: now - 7 * DAY,
      title: 'Markdown 编辑器使用指南', tags: ['教程', '博客'],
      body: [
        '写文章用的是内置 Markdown 编辑器，左边写右边看，常用格式就这几个：',
        '',
        '## 基础格式',
        '- **加粗**：文字两边各两个星号',
        '- *斜体*：文字两边各一个星号',
        '- `行内代码`：两边各一个反引号',
        '- [链接文字](https://example.com)：方括号加圆括号',
        '',
        '## 结构',
        '行首 `##` 是标题，`>` 是引用块，`-` 是无序列表，`1.` 是有序列表。',
        '',
        '## 代码块',
        '三个反引号包住多行代码：',
        '',
        '```',
        'function hello(){',
        "  console.log('你好');",
        '}',
        '```',
        '',
        '小贴士：编辑器里回车会自动续列表和引用；写累了不用管保存——停手 0.8 秒自动存草稿，Ctrl+S 直接发布。'
      ].join('\n')
    },
    {
      id: 'seed-3', created: now - 5 * DAY, updated: now - 5 * DAY,
      title: 'Steam 引用卡片演示', tags: ['教程', 'Steam'],
      body: [
        '在正文里单独一行写 `@steam` 加上商店链接，就会渲染成漂亮的引用卡片，而不是一个光秃秃的链接：',
        '',
        '@steam https://store.steampowered.com/app/730/CounterStrike_2/ | Counter-Strike 2',
        '',
        '再来一张常玩的生存游戏：',
        '',
        '@steam https://store.steampowered.com/app/108600/ | Project Zomboid',
        '',
        '格式是：`@steam 商店链接 | 自定义标题`（标题可省略，页面会尝试自动拉取游戏名）。编辑器工具栏的「Steam」按钮可以一键插入模板。'
      ].join('\n')
    },
    {
      id: 'seed-4', created: now - 2 * DAY, updated: now - 2 * DAY,
      title: '最近在折腾的东西', tags: ['随笔'],
      body: [
        '记录一下最近手上的活：',
        '',
        '## 正在玩',
        'Minecraft 的机械动力整合包，一百多个模组，低配电脑跑得风扇起飞。',
        '',
        '## 正在折腾',
        '- 给自己的 AI 角色卡调提示词',
        '- 这个主页本身，也是边用边改',
        '',
        '> 主页和文章都会一直更新，常来看看。'
      ].join('\n')
    }
  ];
  posts = SEED_POSTS.concat(posts);
  store.set('posts', posts);
  store.set('postsSeeded', true);
}

/* ---- 工具 ---- */
function fmtPostDate(t){
  const d = new Date(t);
  return d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate();
}
function parseTags(s){
  return s.split(/[,，]/).map(x => x.trim()).filter(Boolean).slice(0, 6);
}

/* ---- Markdown 渲染（轻量实现，输出前全部转义） ---- */
const MD_KW = {
  js: 'const let var function return if else for while do break continue switch case default class extends super new this async await import export from try catch finally throw typeof instanceof in of delete void yield static get set true false null undefined',
  ts: 'const let var function return if else for while do break continue switch case default class extends super new this async await import export from try catch finally throw typeof instanceof in of delete void yield static get set true false null undefined interface type enum implements public private protected readonly as',
  json: 'true false null',
  py: 'def class return if elif else for while import from as with try except finally raise lambda True False None in is not and or pass break continue yield async await global nonlocal del assert',
  python: 'def class return if elif else for while import from as with try except finally raise lambda True False None in is not and or pass break continue yield async await global nonlocal del assert',
  bash: 'if then else elif fi for do done while case esac function echo export cd sudo docker git curl npm pip python3 true false',
  sh: 'if then else elif fi for do done while case esac function echo export cd sudo docker git curl npm pip python3 true false',
  sql: 'select from where insert into values update set delete create table alter drop index primary key not null default and or order by limit offset group having join left right inner outer on as distinct'
};
const MD_HASH_COMMENT = /^(py|python|sh|bash|shell|yaml|yml|toml|ini|conf|rb|sql)$/;
function hlEsc(s){ return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
/* 极简语法高亮：注释 / 字符串 / 数字 / 关键字，认不出的原样输出 */
function hlCode(code, lang){
  const l = String(lang || '').toLowerCase().replace(/^language-/, '');
  const kw = new Set(((MD_KW[l] || MD_KW.js) || '').split(/\s+/));
  const hash = MD_HASH_COMMENT.test(l);
  const src = String(code);
  const re = new RegExp('(\\/\\*[\\s\\S]*?\\*\\/|\\/\\/[^\\n]*' + (hash ? '|#[^\\n]*' : '') +
    '|"(?:\\\\.|[^"\\\\\\n])*"|\'(?:\\\\.|[^\'\\\\\\n])*\'|`(?:\\\\.|[^`])*`|\\b\\d+(?:\\.\\d+)?\\b|[A-Za-z_$][\\w$]*)', 'g');
  let out = '', last = 0, m;
  while ((m = re.exec(src))){
    out += hlEsc(src.slice(last, m.index));
    const tok = m[0];
    let cls = '';
    if (tok.startsWith('//') || tok.startsWith('/*') || (hash && tok[0] === '#')) cls = 'hl-c';
    else if (tok[0] === '"' || tok[0] === "'" || tok[0] === '`') cls = 'hl-s';
    else if (/^\d/.test(tok)) cls = 'hl-n';
    else if (kw.has(tok)) cls = 'hl-k';
    out += cls ? '<span class="' + cls + '">' + hlEsc(tok) + '</span>' : hlEsc(tok);
    last = re.lastIndex;
  }
  out += hlEsc(src.slice(last));
  return out;
}
function inlineMd(s){
  const codes = [];
  let out = escHtml(s);
  /* 行内代码先抽成占位符，里面的 * ~ = 不会被后面的规则误伤 */
  out = out.replace(/`([^`]+)`/g, (m, c) => { codes.push(c); return '\u0000C' + (codes.length - 1) + '\u0000'; });
  out = out.replace(/!\[([^\]]*)\]\(((?:https?:\/\/|data:image\/)[^\s)]+)\)/g,
    (m, alt, url) => '<img src="' + url + '" alt="' + alt + '" loading="lazy">');
  out = out.replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener">$1</a>');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/~~([^~]+)~~/g, '<del>$1</del>');
  out = out.replace(/==([^=]+)==/g, '<mark>$1</mark>');
  out = out.replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  out = out.replace(/\u0000C(\d+)\u0000/g, (m, i) => '<code>' + codes[+i] + '</code>');
  return out;
}
/* Steam 引用卡片：封面图 + 徽标 + 标题（尽量拉真名，拉不到就用自定义/占位） */
function steamCard(url, custom){
  const m = url.match(/store\.steampowered\.com\/app\/(\d+)/);
  const appid = m ? m[1] : '';
  const img = appid ? 'https://cdn.cloudflare.steamstatic.com/steam/apps/' + appid + '/header.jpg' : '';
  return '<a class="steam-card" href="' + escHtml(url) + '" target="_blank" rel="noopener"' +
    (appid ? ' data-appid="' + appid + '"' : '') + '>' +
    (img ? '<img class="sc-img" src="' + img + '" alt="" loading="lazy" onerror="this.remove()">' : '') +
    '<span class="sc-body"><span class="sc-tag">STEAM</span>' +
    '<span class="sc-title">' + escHtml(custom || 'Steam 商店页面') + '</span>' +
    '<span class="sc-host">store.steampowered.com' + (appid ? ' · App ' + appid : '') + '</span></span>' +
    '<span class="sc-go">查看 ›</span></a>';
}
function trySteamTitles(){
  document.querySelectorAll('.steam-card[data-appid]:not([data-tried])').forEach(card => {
    card.dataset.tried = '1';
    const titleEl = card.querySelector('.sc-title');
    if (titleEl.textContent !== 'Steam 商店页面') return;   /* 作者自定义了名字就不抢 */
    const id = card.dataset.appid;
    fetch('https://store.steampowered.com/api/appdetails?appids=' + id)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(d => {
        const info = d && d[id] && d[id].data;
        if (info && info.name) titleEl.textContent = info.name;
      })
      .catch(() => {});   /* Steam 接口不允许跨域就保持占位，卡片照样好看 */
  });
}
/* 表格：| 列 | 列 | + | --- | :-: | 分隔行 */
function mdSplitRow(t){
  let x = t.trim();
  if (x.startsWith('|')) x = x.slice(1);
  if (x.endsWith('|')) x = x.slice(0, -1);
  return x.split('|').map(c => c.trim());
}
function mdIsTableSep(t){
  if (!t || !t.includes('-')) return false;
  const cells = mdSplitRow(t);
  return cells.length > 0 && cells.every(c => /^:?-+:?$/.test(c));
}
function mdAlign(s){
  return /^:.*:$/.test(s) ? 'center' : /^:/.test(s) ? 'left' : /:$/.test(s) ? 'right' : '';
}
function mdTableHtml(lines, i){
  const head = mdSplitRow(lines[i]);
  const seps = mdSplitRow(lines[i + 1]);
  const align = head.map((_, k) => mdAlign(seps[k] || ''));
  let h = '<div class="md-table"><table><thead><tr>' + head.map((c, k) =>
    '<th' + (align[k] ? ' style="text-align:' + align[k] + '"' : '') + '>' + inlineMd(c) + '</th>').join('') +
    '</tr></thead><tbody>';
  let j = i + 2;
  while (j < lines.length && lines[j].trim() && lines[j].includes('|')){
    const cells = mdSplitRow(lines[j]);
    h += '<tr>' + head.map((_, k) =>
      '<td' + (align[k] ? ' style="text-align:' + align[k] + '"' : '') + '>' + inlineMd(cells[k] || '') + '</td>').join('') + '</tr>';
    j++;
  }
  h += '</tbody></table></div>';
  return { html: h, next: j };
}
function mdCodeBlock(code, lang){
  const l = String(lang || '').trim();
  return '<div class="code-block"><div class="code-head"><span>' + escHtml(l || 'code') +
    '</span><button type="button" class="code-copy">复制</button></div><pre><code' +
    (l ? ' class="lang-' + escHtml(l) + '"' : '') + '>' + hlCode(code, l) + '</code></pre></div>';
}
function mdRender(src){
  const lines = String(src || '').split('\n');
  let html = '', para = [], quote = null, list = null, code = null, codeLang = '';
  const flushPara = () => { if (para.length){ html += '<p>' + para.map(inlineMd).join('<br>') + '</p>'; para = []; } };
  const flushQuote = () => { if (quote){ html += '<blockquote>' + quote.map(inlineMd).join('<br>') + '</blockquote>'; quote = null; } };
  const flushList = () => { if (list){ html += '<' + list.tag + '>' + list.items.map(i => '<li>' + inlineMd(i) + '</li>').join('') + '</' + list.tag + '>'; list = null; } };
  const flushAll = () => { flushPara(); flushQuote(); flushList(); };
  for (let i = 0; i < lines.length; i++){
    const raw = lines[i];
    const t = raw.trim();
    if (code !== null){
      if (/^```/.test(t)){ html += mdCodeBlock(code.join('\n'), codeLang); code = null; codeLang = ''; }
      else code.push(raw);
      continue;
    }
    const fence = t.match(/^```\s*([\w+#.-]*)/);
    if (fence){ flushAll(); code = []; codeLang = fence[1] || ''; continue; }
    if (!t){ flushAll(); continue; }
    const steam = t.match(/^@steam\s+(https?:\S+)(?:\s*\|\s*(.+))?$/);
    if (steam){ flushAll(); html += steamCard(steam[1], steam[2] && steam[2].trim()); continue; }
    /* 表格：当前行含 |，下一行是 --- 分隔行 */
    if (t.includes('|') && i + 1 < lines.length && mdIsTableSep(lines[i + 1].trim())){
      flushAll();
      const tb = mdTableHtml(lines, i);
      html += tb.html; i = tb.next - 1; continue;
    }
    const h = t.match(/^(#{1,3})\s+(.*)$/);
    if (h){ flushAll(); html += '<h' + (h[1].length + 1) + '>' + inlineMd(h[2]) + '</h' + (h[1].length + 1) + '>'; continue; }
    if (/^(---|\*\*\*)$/.test(t)){ flushAll(); html += '<hr>'; continue; }
    const q = t.match(/^>\s?(.*)$/);
    if (q){ flushPara(); flushList(); (quote = quote || []).push(q[1]); continue; }
    const ul = t.match(/^[-*]\s+(.*)$/);
    if (ul){ flushPara(); flushQuote(); if (!list || list.tag !== 'ul') { flushList(); list = { tag: 'ul', items: [] }; } list.items.push(ul[1]); continue; }
    const ol = t.match(/^\d+[.、]\s+(.*)$/);
    if (ol){ flushPara(); flushQuote(); if (!list || list.tag !== 'ol') { flushList(); list = { tag: 'ol', items: [] }; } list.items.push(ol[1]); continue; }
    flushQuote(); flushList();
    para.push(t);
  }
  if (code !== null) html += mdCodeBlock(code.join('\n'), codeLang);
  flushAll();
  return html;
}
/* 代码块「复制」按钮：事件委托，预览和阅读页共用 */
document.addEventListener('click', e => {
  const btn = e.target && e.target.closest ? e.target.closest('.code-copy') : null;
  if (!btn) return;
  const block = btn.closest('.code-block');
  const codeEl = block && block.querySelector('pre code');
  if (!codeEl) return;
  copyText(codeEl.textContent).then(() => {
    btn.textContent = '已复制';
    toast('代码已复制');
    setTimeout(() => { btn.textContent = '复制'; }, 1400);
  }).catch(() => toast('复制失败，手动选一下吧'));
});

/* ---- 三视图切换 + 阅读进度条 ---- */
const readBar = $('#readProgress');
const readBarFill = readBar.querySelector('i');
let rpPend = false;
function rpUpdate(){
  rpPend = false;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  readBarFill.style.width = (max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0) + '%';
}
window.addEventListener('scroll', () => {
  if (!readBar.classList.contains('on') || rpPend) return;
  rpPend = true;
  requestAnimationFrame(rpUpdate);
}, { passive:true });

/* ---- 页面头（title / description / canonical / OG）：读文章时跟着文章走，关掉恢复首页 ---- */
const META_BASE = (function(){
  const get = sel => {
    const el = document.querySelector(sel);
    return el ? (el.getAttribute('content') || el.getAttribute('href') || '') : '';
  };
  return {
    desc: get('meta[name="description"]'),
    ogTitle: get('meta[property="og:title"]'),
    ogDesc: get('meta[property="og:description"]'),
    ogUrl: get('meta[property="og:url"]'),
    twTitle: get('meta[name="twitter:title"]'),
    twDesc: get('meta[name="twitter:description"]'),
    canonical: get('link[rel="canonical"]')
  };
})();
const SITE_ORIGIN = 'https://hhh-workbuddy-homepage.pages.dev';
function setMeta(sel, val){
  const el = document.querySelector(sel);
  if (!el || val === undefined || val === null) return;
  if (el.tagName === 'LINK') el.setAttribute('href', val);
  else el.setAttribute('content', val);
}
/* 正文摘一段纯文字做 description：去掉代码块 / 图片 / 链接 / markdown 记号 */
function postExcerpt(p, n){
  const t = String(p.body || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*`_~|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return t.slice(0, n || 110);
}
function applyPostMeta(p){
  const url = SITE_ORIGIN + '/post/' + encodeURIComponent(p.id);
  const desc = postExcerpt(p, 120) || (getName() + ' 的博客文章');
  const title = (p.title || '文章') + ' · ' + getName();
  document.title = title;
  setMeta('meta[name="description"]', desc);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', desc);
  setMeta('meta[property="og:url"]', url);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', desc);
  setMeta('link[rel="canonical"]', url);
}
function resetHomeMeta(){
  document.title = getName() + ' · 个人主页';
  setMeta('meta[name="description"]', META_BASE.desc);
  setMeta('meta[property="og:title"]', META_BASE.ogTitle);
  setMeta('meta[property="og:description"]', META_BASE.ogDesc);
  setMeta('meta[property="og:url"]', META_BASE.ogUrl);
  setMeta('meta[name="twitter:title"]', META_BASE.twTitle);
  setMeta('meta[name="twitter:description"]', META_BASE.twDesc);
  setMeta('link[rel="canonical"]', META_BASE.canonical);
}
function showBlogView(which, opts){
  $('#blogList').style.display   = which === 'list'   ? '' : 'none';
  $('#blogEditor').style.display = which === 'editor' ? '' : 'none';
  $('#blogView').style.display   = which === 'read'   ? '' : 'none';
  readBar.classList.toggle('on', which === 'read');
  if (which === 'read') rpUpdate();
  if (which !== 'read') resetHomeMeta();
  syncUrl(opts);
}

/* ---- 状态角标：只有登录后才显示（访客看到的全是已发布的，标了没意义） ---- */
function statusBadge(p){
  if (!isAdminUser) return '';
  const s = p.status || 'published';
  const map = { draft: ['st-draft', '草稿'], hidden: ['st-hidden', '已隐藏'], published: ['st-published', '已发布'] };
  const pair = map[s] || map.published;
  /* 置顶徽章：排在状态后面，谁都能看见（访客也要知道这篇是置顶的） */
  const pin = p.pinned ? '<span class="pc-status st-pinned">置顶</span>' : '';
  return pin + '<span class="pc-status ' + pair[0] + '">' + pair[1] + '</span>';
}

/* ---- 列表 / 网格 / 瀑布流：三种模式结构各不相同 ---- */
/* ---- 博客筛选 / 分页状态（只活在当前页面，不存 localStorage） ---- */
let blogQuery = '', blogTag = '', blogYear = '', blogPage = 1;
const BLOG_PAGE_SIZE = 6;

function visiblePosts(){
  return (isAdminUser ? posts : posts.filter(p => (p.status || 'published') === 'published'))
    .slice().sort((a, b) =>
      ((b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)) || ((b.updated || 0) - (a.updated || 0))
    );
}
function postMatchesFilter(p, q){
  if (blogTag && !(p.tags || []).includes(blogTag)) return false;
  if (blogYear && String(new Date(p.updated || p.created || 0).getFullYear()) !== blogYear) return false;
  if (q){
    const hay = ((p.title || '') + '\n' + (p.tags || []).join(' ') + '\n' + (p.body || '')).toLowerCase();
    return q.toLowerCase().split(/\s+/).filter(Boolean).every(w => hay.includes(w));
  }
  return true;
}
function renderBlogList(){
  const wrap = $('#postCards');
  wrap.innerHTML = '';
  wrap.className = 'blog-cards bv-' + blogViewMode;

  /* 访客只看到已发布的；登录后看全部（含草稿、隐藏） */
  const all = visiblePosts();

  /* 标签芯片 + 年份下拉：基于全部可见文章统计，不随当前筛选变化 */
  const tagCount = {};
  all.forEach(p => (p.tags || []).forEach(t => { tagCount[t] = (tagCount[t] || 0) + 1; }));
  if (blogTag && !tagCount[blogTag]) blogTag = '';
  const chips = $('#blogTagChips');
  if (chips){
    const names = Object.keys(tagCount).sort((a, b) => (tagCount[b] - tagCount[a]) || a.localeCompare(b));
    chips.innerHTML = names.map(t =>
      '<button type="button" class="bf-tag' + (t === blogTag ? ' on' : '') + '" data-tag="' + escHtml(t) + '">' +
      escHtml(t) + '<i>' + tagCount[t] + '</i></button>').join('');
  }
  const ysel = $('#blogYear');
  if (ysel){
    const years = [...new Set(all.map(p => String(new Date(p.updated || p.created || 0).getFullYear())))].sort().reverse();
    if (blogYear && !years.includes(blogYear)) blogYear = '';
    ysel.innerHTML = '<option value="">全部年份</option>' + years.map(y =>
      '<option value="' + y + '"' + (y === blogYear ? ' selected' : '') + '>' + y + ' 年</option>').join('');
  }

  const q = blogQuery.trim();
  const filtered = all.filter(p => postMatchesFilter(p, q));
  const pages = Math.max(1, Math.ceil(filtered.length / BLOG_PAGE_SIZE));
  blogPage = Math.min(Math.max(1, blogPage), pages);
  const pageItems = filtered.slice((blogPage - 1) * BLOG_PAGE_SIZE, blogPage * BLOG_PAGE_SIZE);

  pageItems.forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'post-card' + (p.pinned ? ' is-pinned' : '');
    const plain = String(p.body || '').replace(/^@steam\s+\S+.*$/gm, '').replace(/[#>*`~\[\]()!-]/g, '');
    const ex = plain.replace(/\s+/g, ' ').trim().slice(0, 90);
    const date = fmtPostDate(p.updated || p.created);
    const tagsHtml = (p.tags && p.tags.length)
      ? '<div class="pc-tags">' + p.tags.map(t => '<span class="pc-tag">' + escHtml(t) + '</span>').join('') + '</div>' : '';
    /* 编辑/删除带 need-admin：没登录时由 CSS 藏掉，不给任何可点的入口。
       「分享」对所有人生效，但有两个前提：
         1. 文章得是 published（草稿/隐藏点开是 404，分享出去丢人）
         2. 作者没关掉分享（shareable === false）
       两个都满足才显示分享按钮。 */
    const canShare = (p.status || 'published') === 'published'
                     && p.shareable !== false;
    const actsHtml =
      '<div class="pc-acts"><button class="btn" data-act="read">阅读</button>' +
      (canShare ? '<button class="pc-share" data-act="share" title="分享这篇">' +
        '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
        '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>' +
        '<path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg>分享</button>' : '') +
      '<button class="btn need-admin" data-act="edit">编辑</button>' +
      '<button class="btn danger need-admin" data-act="del">删除</button></div>';
    const badge = statusBadge(p);
    const bindActions = () => card.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.dataset.act === 'read') openPost(p.id);
      else if (b.dataset.act === 'share') openShare(p.id);
      else if (b.dataset.act === 'edit') openEditor(p.id);
      else if (b.dataset.act === 'del' && confirm('删除《' + p.title + '》？不可恢复')){
        removePost(p.id).then(() => {
          posts = posts.filter(x => x.id !== p.id);
          renderBlogList(); renderStats(); renderDrafts();
          toast('已删除');
        }).catch(err => toast('删除失败：' + err.message));
      }
    });

    if (blogViewMode === 'masonry'){
      /* 叠卡瀑布：层级递减，上面一张压住下面一张的顶部 */
      card.style.zIndex = String(400 - idx);
      card.innerHTML =
        '<div class="pc-head"><span class="pc-title">' + escHtml(p.title) + '</span>' + badge +
        '<span class="pc-date">' + date + '</span></div>' +
        (ex ? '<p class="pc-ex">' + escHtml(ex) + '…</p>' : '') +
        tagsHtml +
        '<div class="mc-more">阅读全文 →</div>';
      card.addEventListener('click', () => openPost(p.id));
    } else if (blogViewMode === 'grid'){
      /* 海报卡：渐变封面条压日期徽章，竖排内容，按钮沉底 */
      card.innerHTML =
        '<div class="pc-cover"><span class="pc-date">' + date + '</span></div>' +
        '<div class="pc-inner">' +
        '<span class="pc-title">' + escHtml(p.title) + '</span>' + badge +
        (ex ? '<p class="pc-ex">' + escHtml(ex) + '…</p>' : '') +
        tagsHtml + actsHtml + '</div>';
      bindActions();
    } else {
      /* 列表：横向信息流（默认） */
      card.innerHTML =
        '<div class="pc-head"><span class="pc-title">' + escHtml(p.title) + '</span>' + badge +
        '<span class="pc-date">' + date + '</span></div>' +
        (ex ? '<p class="pc-ex">' + escHtml(ex) + '…</p>' : '') +
        tagsHtml + actsHtml;
      bindActions();
    }
    wrap.appendChild(card);
  });

  /* 空状态 / 结果提示 / 分页 */
  const emptyEl = $('#blogEmpty');
  emptyEl.style.display = filtered.length ? 'none' : '';
  emptyEl.textContent = all.length
    ? '没有符合条件的文章，换个关键词或清掉筛选试试'
    : '还没写过文章，点右上角「写文章」开张';

  const resEl = $('#blogResult');
  if (resEl){
    const filtering = !!(q || blogTag || blogYear);
    resEl.hidden = !filtering;
    resEl.textContent = filtering
      ? '找到 ' + filtered.length + ' 篇' + (pages > 1 ? ' · 第 ' + blogPage + '/' + pages + ' 页' : '')
      : '';
  }
  const pager = $('#blogPager');
  if (pager){
    if (pages <= 1){
      pager.innerHTML = '';
    }else{
      let ph = '<button class="btn" data-page="' + (blogPage - 1) + '"' + (blogPage === 1 ? ' disabled' : '') + '>上一页</button>';
      for (let i = 1; i <= pages; i++){
        ph += '<button class="btn' + (i === blogPage ? ' primary' : '') + '" data-page="' + i + '">' + i + '</button>';
      }
      ph += '<button class="btn" data-page="' + (blogPage + 1) + '"' + (blogPage === pages ? ' disabled' : '') + '>下一页</button>';
      pager.innerHTML = ph;
    }
  }

  $('#postCount').textContent = all.length ? ' ' + all.length + ' 篇' : '';
  /* 主页动态卡片跟着变 */
  if (typeof renderStats === 'function') renderStats();
}

/* 筛选控件的事件绑定（只绑一次） */
(function bindBlogFilter(){
  const q = $('#blogSearch');
  if (q){
    let tmr = null;
    q.addEventListener('input', () => {
      clearTimeout(tmr);
      tmr = setTimeout(() => { blogQuery = q.value; blogPage = 1; renderBlogList(); }, 180);
    });
  }
  const y = $('#blogYear');
  if (y) y.addEventListener('change', () => { blogYear = y.value; blogPage = 1; renderBlogList(); });
  const chips = $('#blogTagChips');
  if (chips) chips.addEventListener('click', e => {
    const b = e.target.closest('.bf-tag');
    if (!b) return;
    blogTag = (blogTag === b.dataset.tag) ? '' : b.dataset.tag;
    blogPage = 1;
    renderBlogList();
  });
  const pager = $('#blogPager');
  if (pager) pager.addEventListener('click', e => {
    const b = e.target.closest('button[data-page]');
    if (!b || b.disabled) return;
    blogPage = parseInt(b.dataset.page, 10) || 1;
    renderBlogList();
    const list = $('#blogList');
    if (list && list.scrollIntoView) list.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
})();

/* 阅读页底部：上一篇 / 下一篇 + 相关推荐（同标签优先，没有就按新旧） */
function renderPostRelated(cur){
  const box = $('#vRelated');
  if (!box) return;
  const list = visiblePosts();
  const idx = list.findIndex(x => x.id === cur.id);
  const prev = idx > 0 ? list[idx - 1] : null;
  const next = (idx >= 0 && idx < list.length - 1) ? list[idx + 1] : null;
  const rel = list.filter(p => p.id !== cur.id).map(p => ({
    p, shared: (p.tags || []).filter(t => (cur.tags || []).includes(t)).length
  })).sort((a, b) => (b.shared - a.shared) || ((b.p.updated || 0) - (a.p.updated || 0)))
    .slice(0, 3).map(x => x.p);

  let h = '<div class="vr-links">';
  h += prev ? '<button type="button" class="btn" data-post="' + escHtml(prev.id) + '">← 上一篇：' + escHtml(prev.title) + '</button>' : '<span></span>';
  h += next ? '<button type="button" class="btn" data-post="' + escHtml(next.id) + '">下一篇：' + escHtml(next.title) + ' →</button>' : '<span></span>';
  h += '</div>';
  if (rel.length){
    h += '<div class="vr-rel"><h4>相关推荐</h4><ul>' + rel.map(p =>
      '<li><button type="button" data-post="' + escHtml(p.id) + '">' + escHtml(p.title) +
      '<span class="vr-date">' + escHtml(fmtPostDate(p.updated || p.created)) + '</span></button></li>').join('') + '</ul></div>';
  }
  box.innerHTML = h;
  box.querySelectorAll('button[data-post]').forEach(b =>
    b.addEventListener('click', () => openPost(b.dataset.post)));
}

/* ---- 编辑器 ---- */
const TOOLBAR = [
  ['B', '加粗 **文字**', sel => '**' + (sel || '加粗文字') + '**'],
  ['I', '斜体 *文字*', sel => '*' + (sel || '斜体文字') + '*'],
  ['H', '标题', sel => '\n## ' + (sel || '标题') + '\n'],
  ['引用', '引用块 >', sel => '\n> ' + (sel || '引用的内容') + '\n'],
  ['列表', '无序列表', sel => '\n- ' + (sel || '列表项') + '\n'],
  ['代码', '行内代码', sel => '`' + (sel || 'code') + '`'],
  ['代码块', '多行代码（可在 ``` 后写语言，如 ```js）', sel => '\n```\n' + (sel || '代码') + '\n```\n'],
  ['链接', '[文字](网址)', sel => '[' + (sel || '文字') + '](https://)'],
  ['删除线', '~~删除线~~', sel => '~~' + (sel || '删除线') + '~~'],
  ['高亮', '==高亮==', sel => '==' + (sel || '高亮') + '=='],
  ['表格', '插入 3 列空表格', () => '\n| 列 1 | 列 2 | 列 3 |\n| --- | --- | --- |\n| 内容 | 内容 | 内容 |\n'],
  ['Steam', '插入 Steam 引用卡片：@steam 网址 | 自定义标题(可选)', sel =>
    '\n@steam https://store.steampowered.com/app/xxxxx/ | ' + (sel || '游戏名') + '\n']
];
const edToolbar = $('#edToolbar');
TOOLBAR.forEach(([label, tip, fn]) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'ed-btn';
  b.textContent = label;
  b.title = tip;
  b.addEventListener('click', () => {
    const ta = $('#postBody');
    const s = ta.selectionStart, e = ta.selectionEnd;
    ta.setRangeText(fn(ta.value.slice(s, e)), s, e, 'end');
    ta.focus();
    updateEdMeta();
  });
  edToolbar.appendChild(b);
});

/* 插入图片：本地选图 → 压到宽 ≤1200px → 转 WebP/JPEG 的 data URL 直接写进正文。
   不依赖图床；图片太大的话会被压小，避免把文章撑爆。 */
(function bindEditorImage(){
  const inp = document.createElement('input');
  inp.type = 'file'; inp.accept = 'image/*'; inp.id = 'edImgInput'; inp.style.display = 'none';
  document.body.appendChild(inp);
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'ed-btn'; btn.textContent = '图片';
  btn.title = '从本机选一张图，压到 ≤1200px 后直接插进正文';
  btn.addEventListener('click', () => { inp.value = ''; inp.click(); });
  edToolbar.appendChild(btn);
  inp.addEventListener('change', () => {
    const f = inp.files && inp.files[0];
    if (!f) return;
    if (!/^image\//.test(f.type)){ toast('只支持图片文件'); return; }
    const fr = new FileReader();
    fr.onload = () => {
      const im = new Image();
      im.onload = () => {
        const scale = Math.min(1, 1200 / (im.naturalWidth || 1));
        const w = Math.max(1, Math.round(im.naturalWidth * scale));
        const h = Math.max(1, Math.round(im.naturalHeight * scale));
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        const ctx = cv.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h);
        ctx.drawImage(im, 0, 0, w, h);
        let url = '';
        try{ url = cv.toDataURL('image/webp', 0.82); }catch(e){}
        if (!url || url.indexOf('data:image/webp') !== 0) url = cv.toDataURL('image/jpeg', 0.82);
        const name = (f.name || '图片').replace(/\.[^.]+$/, '').replace(/[\[\]]/g, '') || '图片';
        const ta = $('#postBody');
        const s = ta.selectionStart, e = ta.selectionEnd;
        ta.setRangeText('\n![' + name + '](' + url + ')\n', s, e, 'end');
        ta.focus();
        updateEdMeta(); scheduleDraft();
        toast('图片已插入（' + w + '×' + h + '）');
      };
      im.onerror = () => toast('这张图读不出来');
      im.src = fr.result;
    };
    fr.onerror = () => toast('读取图片失败');
    fr.readAsDataURL(f);
  });
})();

function updateEdMeta(){
  const body = $('#postBody').value;
  const n = body.replace(/\s/g, '').length;
  $('#edCount').textContent = n + ' 字（' + Array.from(body).length + ' 字符）';
  $('#postPreview').innerHTML = body.trim() ? mdRender(body) :
    '<p style="color:var(--muted)">左侧写正文，这里实时预览。支持 Markdown，@steam 网址 会变成 Steam 引用卡片。</p>';
  trySteamTitles();
}
function scheduleDraft(){
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    store.set('blogDraft', {
      title: $('#postTitle').value, tags: $('#postTags').value,
      body: $('#postBody').value, editingId
    });
    const d = new Date();
    $('#edStatus').textContent = '草稿已自动保存 ' +
      String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }, 800);
}
function openEditor(id){
  editingId = id;
  editingLocalId = null;          /* 从线上文章进编辑器，先清掉"在改本地草稿"的标记 */
  const p = id ? posts.find(x => x.id === id) : null;
  if (p){
    $('#postTitle').value = p.title;
    $('#postTags').value = (p.tags || []).join(', ');
    $('#postBody').value = p.body;
    const st = p.status || 'published';
    $('#edStatus').textContent = '正在编辑《' + p.title + '》' +
      (isAdminUser && st !== 'published' ? '（' + ({ draft: '草稿', hidden: '已隐藏' }[st] || '') + '）' : '');
  } else {
    const draft = store.get('blogDraft', null);
    if (draft && (draft.title || draft.body)){
      $('#postTitle').value = draft.title || '';
      $('#postTags').value = draft.tags || '';
      $('#postBody').value = draft.body || '';
      $('#edStatus').textContent = '已恢复上次未发布的草稿';
    } else {
      $('#postTitle').value = ''; $('#postTags').value = ''; $('#postBody').value = '';
      $('#edStatus').textContent = '';
    }
  }
  showBlogView('editor');
  updateEdMeta();
}
function savePost(status){
  const title = $('#postTitle').value.trim();
  const body = $('#postBody').value.trim();
  if (!title){ toast('先给文章起个标题'); $('#postTitle').focus(); return; }
  if (!body){ toast('正文还是空的'); $('#postBody').focus(); return; }

  const now = Date.now();
  const tags = parseTags($('#postTags').value);

  /* 在改一篇本地草稿：只更新本地草稿箱，不碰线上 */
  if (editingLocalId){
    const drafts = localDrafts();
    const d = drafts.find(x => x.id === editingLocalId);
    if (d){
      Object.assign(d, { title, body, tags, updated: now });
      saveLocalDrafts(drafts);
    }
    editingLocalId = null;
    store.set('blogDraft', null);
    renderBlogList(); renderDrafts();
    showBlogView('list');
    switchTab('drafts');
    toast('本地草稿已更新');
    return;
  }

  const target = status || (editingId && posts.find(x => x.id === editingId) || {}).status || 'published';

  let p;
  if (editingId){
    p = posts.find(x => x.id === editingId);
    if (!p){ toast('这篇文章找不到了'); return; }
    Object.assign(p, { title, body, tags, status: target, updated: now });
  } else {
    p = { id: 'p' + now + '-' + Math.random().toString(36).slice(2, 6),
          title, body, tags, status: target, created: now, updated: now };
    posts.push(p);
  }

  store.set('blogDraft', null);
  editingId = null;
  renderBlogList();
  showBlogView('list');

  persistPost(p).then(res => {
    if (res.where === 'local'){
      toast('存进本地草稿箱了 —— 登录后可以在草稿箱里上传');
    } else if (target === 'draft'){
      toast('已存为草稿');
    } else if (target === 'hidden'){
      toast('已隐藏，别人看不到了');
    } else {
      toast('已发布');
    }
    renderDrafts();
  }).catch(err => {
    toast('保存失败：' + err.message);
    renderBlogList();
  });
}

/* ═══════════ 分享 ═══════════
   文章链接长这样：  站点地址/?post=<文章id>
   之所以用查询参数而不是 #hash：hash 在某些平台转发时会被吃掉，
   查询参数更稳。启动时会读 ?post= 自动打开对应文章。

   注意：只有已发布的文章才允许生成分享链接。草稿/隐藏的链接
   别人点开会显示"文章不存在"，等于白分享，索性直接拦住。 */

const SHARE_PLATFORMS = [
  {
    id: 'wechat', label: '微信', color: '#07c160',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.9 3.2C4.9 3.2 1.7 6 1.7 9.4c0 1.9 1.1 3.6 2.8 4.8l-.7 2.1 2.4-1.2c.7.2 1.5.3 2.3.3h.6a5.7 5.7 0 0 1-.2-1.5c0-3.2 3.1-5.8 6.9-5.8h.5C15.5 5.2 12.5 3.2 8.9 3.2zM6.5 6.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm5 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/><path d="M22.3 13.4c0-2.8-2.7-5-6-5s-6 2.2-6 5 2.7 5 6 5c.7 0 1.3-.1 1.9-.3l2 1-.5-1.8c1.6-1 2.6-2.4 2.6-3.9zm-8-1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zm4 0a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"/></svg>'
  },
  {
    id: 'qq', label: 'QQ', color: '#12b7f5',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c3.3 0 5.6 2.4 5.6 5.5 0 .9.3 1.6.9 2.5 1 1.4 1.6 2.7 1.9 4 .4 1.7-.6 2.4-1.7 2.1-.5-.1-.9-.5-1.2-1-.7 1.3-1.9 2.2-3.3 2.6.4.2.7.5.7.9 0 .6-.9 1-2.9 1s-2.9-.4-2.9-1c0-.4.3-.7.7-.9-1.4-.4-2.6-1.3-3.3-2.6-.3.5-.7.9-1.2 1-1.1.3-2.1-.4-1.7-2.1.3-1.3.9-2.6 1.9-4 .6-.9.9-1.6.9-2.5C6.4 4.4 8.7 2 12 2z"/></svg>'
  },
  {
    id: 'weibo', label: '微博', color: '#e6162d',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9.8 20.2c-3.9 0-7.1-1.8-7.1-4.1 0-1.2.8-2.6 2.2-3.8 1.8-1.5 3.9-2.3 5.2-1.8.6.2.7.9.4 1.7-.1.4.1.6.5.4 1.9-.8 3.6-.9 4.2.2.3.6.2 1.3-.2 2.1-.2.4 0 .6.4.7 1.4.5 2.1 1.3 1.8 2.5-.4 1.6-2.9 2.1-7.4 2.1zm-.6-2.6c-2.4.2-4.4-.9-4.5-2.4-.1-1.5 1.8-2.9 4.2-3.1 2.4-.2 4.4.9 4.5 2.4.1 1.5-1.8 2.9-4.2 3.1zm-1.3-1.9c-.8.1-1.5-.3-1.6-.9-.1-.6.5-1.1 1.3-1.2.8-.1 1.5.3 1.6.9.1.6-.5 1.1-1.3 1.2z"/><path d="M17.7 3.4c.9-.2 1.9 0 2.7.6.8.6 1.2 1.5 1.3 2.4l-1.2.2c-.1-.6-.4-1.2-.9-1.6-.5-.4-1.2-.5-1.8-.4zm.4 2.3c.4-.1.8 0 1.1.2.3.2.5.5.5.9l-1.2.2c0-.2-.1-.3-.2-.4-.1-.1-.3-.1-.4-.1z"/></svg>'
  },
  {
    id: 'twitter', label: 'X', color: '#000000',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 3h3l-6.6 7.5L21.7 21h-6l-4.7-6.1L5.6 21h-3l7-8L2.6 3h6.2l4.2 5.6L17.5 3zm-1.1 16h1.7L7.7 4.7H5.9L16.4 19z"/></svg>'
  },
  {
    id: 'telegram', label: 'Telegram', color: '#2aabee',
    svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.9 4.3 18.9 19c-.2 1-.8 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.2.2-.5.5-.9.5l.3-4.6 8.4-7.6c.4-.3-.1-.5-.6-.2L7.3 12.7l-4.4-1.4c-1-.3-1-1 .2-1.4l17-6.6c.8-.3 1.5.2 1.2 1z"/></svg>'
  },
  {
    id: 'copy', label: '复制链接', color: '#6b7280',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>'
  },
  {
    id: 'native', label: '更多', color: '#5b7a99',
    svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/><circle cx="5" cy="12" r="1.6"/></svg>'
  }
];

let sharePostId = '';

/* 拼出文章的直链。
   线上： https://站点/post/xxx （服务端直出，微信/搜索引擎都能抓到）
   本地： file:// 协议下没有可分享的地址，退回相对路径 ?post=xxx */
function postUrl(id){
  const q = '?post=' + encodeURIComponent(id);
  if (typeof location === 'undefined' || location.protocol === 'file:') return q;
  return location.origin + '/post/' + encodeURIComponent(id);
}

function shareUrlOf(id, platform, title){
  const u = postUrl(id);
  const t = title || '';
  switch (platform){
    case 'qq':       return 'https://connect.qq.com/widget/shareqq/index.html?url=' + encodeURIComponent(u) + '&title=' + encodeURIComponent(t);
    case 'weibo':    return 'https://service.weibo.com/share/share.php?url=' + encodeURIComponent(u) + '&title=' + encodeURIComponent(t);
    case 'twitter':  return 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(u) + '&text=' + encodeURIComponent(t);
    case 'telegram': return 'https://t.me/share/url?url=' + encodeURIComponent(u) + '&text=' + encodeURIComponent(t);
    default:         return u;
  }
}

/* 复制文本：优先用现代 API；http 环境下 navigator.clipboard 不可用，
   所以留一个 execCommand 兜底，否则分享面板里复制按钮会静默失效。 */
async function copyText(text){
  try{
    if (navigator.clipboard && window.isSecureContext){
      await navigator.clipboard.writeText(text);
      return true;
    }
  }catch(e){}
  try{
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:-1000px;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  }catch(e){ return false; }
}

function buildShareGrid(){
  const grid = $('#shGrid');
  if (!grid || grid.dataset.built) return;
  grid.dataset.built = '1';
  grid.innerHTML = SHARE_PLATFORMS.map(p =>
    '<button class="sh-item" data-sh="' + p.id + '" type="button">' +
      '<i style="background:' + p.color + '">' + p.svg + '</i>' +
      '<span>' + escHtml(p.label) + '</span>' +
    '</button>').join('');
}

function openShare(id){
  const p = posts.find(x => x.id === id);
  if (!p) return;

  /* 草稿和隐藏文章不给分享——别人点开是 404，分享出去没意义 */
  const st = p.status || 'published';
  if (st !== 'published'){
    toast(st === 'draft' ? '这是草稿，先发布才能分享' : '这篇已隐藏，先发布才能分享');
    return;
  }
  /* 作者关掉了分享：管理员自己还能看一眼链接，访客直接被劝退 */
  if (p.shareable === false && !isAdminUser){
    toast('作者关闭了这篇的分享');
    return;
  }

  sharePostId = id;
  buildShareGrid();

  const url = postUrl(id);
  const input = $('#shUrl');
  if (input) input.value = url;
  const tip = $('#shTip');
  if (tip) tip.textContent = '';

  /* 不支持 Web Share 就把「更多」隐藏掉，免得点了没反应 */
  const nativeBtn = $('#shGrid .sh-item[data-sh="native"]');
  if (nativeBtn) nativeBtn.style.display = (navigator.share ? '' : 'none');

  $('#shMask').classList.add('open');
}

function closeShare(){
  $('#shMask').classList.remove('open');
  sharePostId = '';
}

async function doShare(platform){
  const p = posts.find(x => x.id === sharePostId);
  if (!p) return;
  const url = postUrl(p.id);
  const title = p.title + ' · ' + getName();
  const tip = $('#shTip');

  if (platform === 'copy'){
    const done = await copyText(url);
    if (tip) tip.textContent = done ? '链接已复制，去粘贴给朋友吧' : '复制失败，手动选中上面的链接复制';
    if (done) toast('链接已复制');
    return;
  }

  if (platform === 'native'){
    try{
      await navigator.share({ title: p.title, text: p.title, url: url });
      closeShare();
    }catch(e){
      /* 用户取消不算错，不弹提示 */
      if (e && e.name !== 'AbortError' && tip) tip.textContent = '系统分享没成功，试试复制链接';
    }
    return;
  }

  if (platform === 'wechat'){
    /* 微信不开放网页分享接口，只能引导用户复制链接 */
    const done = await copyText(url);
    if (tip) tip.textContent = done
      ? '链接已复制 —— 微信里粘贴给朋友或发朋友圈即可'
      : '复制失败，手动选中上面的链接复制';
    return;
  }

  const target = shareUrlOf(p.id, platform, title);
  window.open(target, '_blank', 'noopener,noreferrer,width=680,height=620');
}

/* ═══════════ 阅读 ═══════════ */

function openPost(id, opts){
  const p = posts.find(x => x.id === id);
  if (!p) return;
  viewPostId = id;
  $('#vTitle').textContent = p.title;
  $('#vMeta').textContent = fmtPostDate(p.updated || p.created) +
    (p.tags && p.tags.length ? ' · ' + p.tags.join(' / ') : '');

  const st = $('#vStatus');
  if (st){
    const s = p.status || 'published';
    const bits = [];
    if (isAdminUser){
      bits.push({ draft: '草稿（别人看不到）', hidden: '已隐藏（别人看不到）', published: '已发布' }[s] || '');
      if (p.pinned) bits.push('已置顶');
      if (p.shareable === false) bits.push('分享已关闭');
    }
    st.textContent = bits.filter(Boolean).join(' · ');
  }

  /* 置顶按钮：文字随当前状态变，点了就切 */
  const pinBtn = $('#vPin');
  if (pinBtn){
    pinBtn.textContent = p.pinned ? '取消置顶' : '置顶';
    pinBtn.title = p.pinned ? '取消置顶，回到按时间排序' : '置顶这篇，让它排在列表最前面';
  }

  /* 分享开关按钮：这是「这篇文章能不能被分享」，
     跟旁边那个「分享」按钮（分享给别人）不是一回事。 */
  const shBtn = $('#vShareToggle');
  if (shBtn){
    const on = p.shareable !== false;
    shBtn.textContent = on ? '关闭分享' : '开放分享';
    shBtn.title = on ? '关掉后这篇不显示分享按钮' : '重新允许分享这篇';
  }

  /* 分享按钮本身：文章被设成不可分享时，管理员仍看得到但点不了（方便改回来），
     访客直接不给看到。 */
  const shareBtn = $('#vShare');
  if (shareBtn){
    const on = p.shareable !== false;
    shareBtn.style.display = (on || isAdminUser) ? '' : 'none';
    shareBtn.disabled = !on;
    shareBtn.style.opacity = on ? '' : '.45';
    shareBtn.title = on ? '分享这篇文章' : '作者关闭了这篇的分享';
  }

  $('#vBody').innerHTML = mdRender(String(p.body || ''));
  trySteamTitles();
  renderPostRelated(p);
  applyPostMeta(p);
  showBlogView('read', { push: !(opts && opts.noPush) });
}

/* 置顶 / 取消置顶 */
function togglePin(){
  const p = posts.find(x => x.id === viewPostId);
  if (!p) return;
  const next = !p.pinned;
  setPostFlag(p.id, { pinned: next }).then(() => {
    openPost(viewPostId, { noPush: true });
    renderBlogList(); renderDrafts();
    toast(next ? '已置顶，列表里排最前' : '已取消置顶');
  }).catch(err => toast('操作失败：' + err.message));
}

/* 开放 / 关闭分享 */
function toggleShareable(){
  const p = posts.find(x => x.id === viewPostId);
  if (!p) return;
  const next = (p.shareable === false);   /* 当前关着 → 要开 */
  setPostFlag(p.id, { shareable: next }).then(() => {
    /* 关掉分享时如果分享面板正开着，顺手关掉免得尴尬 */
    if (!next) closeShare();
    openPost(viewPostId, { noPush: true });
    renderBlogList(); renderDrafts();
    toast(next ? '已开放分享' : '已关闭分享，别人看不到分享按钮了');
  }).catch(err => toast('操作失败：' + err.message));
}

/* 阅读页改状态：点一下就切，不用回草稿箱 */
function quickStatus(status){
  const p = posts.find(x => x.id === viewPostId);
  if (!p) return;
  setPostStatus(p.id, status).then(() => {
    openPost(viewPostId, { noPush: true });
    renderBlogList(); renderDrafts();
    toast({ draft: '已转为草稿', hidden: '已隐藏', published: '已发布' }[status] || '已更新');
  }).catch(err => toast('改状态失败：' + err.message));
}

/* ---- 事件 ---- */
$('#blogNew').addEventListener('click', () => {
  if (MODE.online && !isAdminUser){ toast('请先登录（点右上角头像 5 下）'); return; }
  openEditor(null);
});
$('#edBack').addEventListener('click', () => { editingId = null; renderBlogList(); showBlogView('list'); });
$('#vBack').addEventListener('click', () => {
  /* 从列表点进来的 → 后退一步（历史那条自己消失）；直链进来的 → 直接回列表 */
  if (history.state && history.state.post){ history.back(); return; }
  renderBlogList(); showBlogView('list');
});
/* 浏览器返回键 / 手机返回手势：有 ?post= 就打开文章，没有就回到列表 */
window.addEventListener('popstate', () => {
  try{
    const qs = new URLSearchParams(location.search);
    const pid = postIdFromLocation();
    const tab = qs.get('tab');
    const curTab = document.querySelector('.tab.active');
    if (pid){
      const hit = posts.find(x => x.id === pid);
      if (hit){
        if (!curTab || curTab.dataset.tab !== 'blog') switchTab('blog');
        openPost(pid, { noPush: true });
      }else{
        renderBlogList(); showBlogView('list');
      }
      return;
    }
    if (tab && TABS.includes(tab) && tab !== 'drafts'){
      if (!curTab || curTab.dataset.tab !== tab) switchTab(tab);
    }else if (curTab && curTab.dataset.tab !== 'home'){
      /* 无参数 = 首页 */
      switchTab('home');
    }
    renderBlogList();
    showBlogView('list');
  }catch(e){}
});
$('#vEdit').addEventListener('click', () => openEditor(viewPostId));
$('#vToDraft').addEventListener('click', () => quickStatus('draft'));
$('#vToHidden').addEventListener('click', () => quickStatus('hidden'));
$('#vToPub').addEventListener('click', () => quickStatus('published'));
$('#vDelete').addEventListener('click', () => {
  const p = posts.find(x => x.id === viewPostId);
  if (p && confirm('删除《' + p.title + '》？不可恢复')){
    removePost(p.id).then(() => {
      posts = posts.filter(x => x.id !== p.id);
      renderBlogList(); renderStats(); renderDrafts();
      showBlogView('list');
      toast('已删除');
    }).catch(err => toast('删除失败：' + err.message));
  }
});

/* ---- 置顶 / 可分享 ---- */
$('#vPin').addEventListener('click', togglePin);
$('#vShareToggle').addEventListener('click', toggleShareable);

/* ---- 分享 ---- */
$('#vShare').addEventListener('click', () => openShare(viewPostId));
$('#shClose').addEventListener('click', closeShare);
$('#shMask').addEventListener('click', e => { if (e.target === $('#shMask')) closeShare(); });
$('#shCopy').addEventListener('click', () => doShare('copy'));
$('#shGrid').addEventListener('click', e => {
  const btn = e.target.closest('.sh-item');
  if (btn) doShare(btn.dataset.sh);
});
/* 链接输入框：点一下全选，方便手动复制 */
$('#shUrl').addEventListener('click', e => e.target.select());
/* Esc 关闭分享面板 */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#shMask').classList.contains('open')) closeShare();
});
$('#edPublish').addEventListener('click', () => savePost('published'));
$('#edSaveDraft').addEventListener('click', () => savePost('draft'));
$('#edSaveHidden').addEventListener('click', () => savePost('hidden'));
$('#edPreviewToggle').addEventListener('click', () => {
  const split = $('#edSplit');
  split.classList.toggle('no-preview');
  $('#edPreviewToggle').textContent = split.classList.contains('no-preview') ? '显示预览' : '隐藏预览';
});
['#postTitle', '#postTags', '#postBody'].forEach(sel => {
  $(sel).addEventListener('input', () => { updateEdMeta(); scheduleDraft(); });
});
/* 列表 / 引用自动续行：回车继承上一行前缀，空项回车自动跳出 */
$('#postBody').addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const ta = e.target;
  const s = ta.selectionStart;
  if (s !== ta.selectionEnd) return;
  const lineStart = ta.value.lastIndexOf('\n', s - 1) + 1;
  const cur = ta.value.slice(lineStart, s);
  const m = cur.match(/^(\s*)([-*]\s+|>\s+|\d+[.、]\s+)/);
  if (!m) return;
  e.preventDefault();
  const rest = cur.slice(m[0].length);
  let ins;
  if (!rest.trim()){
    ins = '\n';   /* 空列表项：回车跳出格式 */
  } else {
    let prefix = m[2];
    const num = prefix.match(/^(\d+)[.、]\s+/);
    if (num) prefix = (parseInt(num[1]) + 1) + '. ';
    ins = '\n' + m[1] + prefix;
  }
  ta.setRangeText(ins, s, s, 'end');
  updateEdMeta(); scheduleDraft();
});
/* 编辑器里 Ctrl+S / Cmd+S 直接发布 */
$('#postBody').addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's'){
    e.preventDefault();
    savePost();
  }
});

renderBlogList();

/* ═══════════ 草稿箱：线上文章 / 本地草稿 两块 ═══════════
 *
 * 线上那块列的是 D1 里的全部文章（含草稿、隐藏），每条能直接切状态；
 * 本地那块列的是这台机器上断网写的东西，登录后可以逐条或一键传上去。
 * 只有管理员能看到这个页面（tab 上挂了 need-admin）。
 */
function dbItemHtml(p, isLocal){
  const date = fmtPostDate(p.updated || p.created || Date.now());
  const st = p.status || (isLocal ? 'published' : 'draft');
  const stTxt = { draft: '草稿', hidden: '已隐藏', published: '已发布' }[st] || st;
  const cls = { draft: 'st-draft', hidden: 'st-hidden', published: 'st-published' }[st] || 'st-draft';

  let acts;
  if (isLocal){
    acts = '<button class="pri" data-a="push">上传到线上</button>' +
           '<button data-a="edit">编辑</button>' +
           '<button class="dan" data-a="drop">丢弃</button>';
  } else {
    /* 线上：按当前状态给出能做的操作，不显示"已经是这个状态"的按钮 */
    const btns = [];
    if (st !== 'published') btns.push('<button class="pri" data-a="pub">发布</button>');
    if (st !== 'draft')     btns.push('<button data-a="draft">转草稿</button>');
    if (st !== 'hidden')    btns.push('<button data-a="hid">隐藏</button>');
    btns.push('<button data-a="edit">编辑</button>');
    btns.push('<button class="dan" data-a="del">删除</button>');
    acts = btns.join('');
  }

  return '<div class="db-item' + (isLocal ? ' local' : '') + '" data-id="' + escHtml(p.id) + '">' +
    '<span class="t">' + escHtml(p.title || '(无标题)') + '</span>' +
    '<span class="pc-status ' + cls + '">' + stTxt + '</span>' +
    '<span class="d">' + date + '</span>' +
    '<span class="acts">' + acts + '</span>' +
  '</div>';
}

function renderDrafts(){
  if (!MODE.checked) return;

  /* ---- 线上 ---- */
  const cloudList = $('#dbCloudList');
  const cloudEmpty = $('#dbCloudEmpty');
  const cloudN = $('#dbCloudN');
  if (cloudList){
    if (!MODE.online){
      cloudList.innerHTML = '';
      cloudEmpty.style.display = '';
      cloudEmpty.textContent = '现在没连上后端（本地打开或断网了），线上文章要等部署后才能看';
      cloudN.textContent = '—';
    } else if (!isAdminUser){
      cloudList.innerHTML = '';
      cloudEmpty.style.display = '';
      cloudEmpty.textContent = '请先登录';
      cloudN.textContent = '—';
    } else {
      const sorted = posts.slice().sort((a, b) => (b.updated || 0) - (a.updated || 0));
      cloudList.innerHTML = sorted.map(p => dbItemHtml(p, false)).join('');
      cloudEmpty.style.display = sorted.length ? 'none' : '';
      cloudEmpty.textContent = '线上还没有文章';
      cloudN.textContent = sorted.length;
      bindDraftActions(cloudList, false);
    }
  }

  /* ---- 本地 ---- */
  const locList = $('#dbLocalList');
  const locEmpty = $('#dbLocalEmpty');
  const locN = $('#dbLocalN');
  if (locList){
    const drafts = localDrafts();
    locList.innerHTML = drafts.map(p => dbItemHtml(p, true)).join('');
    locEmpty.style.display = drafts.length ? 'none' : '';
    locN.textContent = drafts.length;
    bindDraftActions(locList, true);

    const note = $('#dbSyncNote');
    if (note){
      if (!MODE.online){
        note.textContent = '本地模式：写的东西都存在这台机器上，随时能改。等部署到线上并登录后，可以在这里一键传上去。';
      } else if (!isAdminUser){
        note.textContent = '这里有 ' + drafts.length + ' 篇本地草稿。登录后就能上传到线上，所有人都能看到。';
      } else {
        note.textContent = drafts.length
          ? '这 ' + drafts.length + ' 篇是本机写的，还没同步到线上。点「上传到线上」让所有人都能看见。'
          : '本地没有待上传的草稿。断网时写的东西会先存在这里。';
      }
    }
  }
}

function bindDraftActions(box, isLocal){
  box.querySelectorAll('.db-item').forEach(item => {
    const id = item.dataset.id;
    item.querySelectorAll('button[data-a]').forEach(btn => {
      btn.addEventListener('click', () => {
        const a = btn.dataset.a;

        /* ---- 本地草稿的操作 ---- */
        if (isLocal){
          if (a === 'drop'){
            if (!confirm('丢弃这篇本地草稿？删了就没了')) return;
            saveLocalDrafts(localDrafts().filter(d => d.id !== id));
            renderDrafts();
            toast('已丢弃');
          } else if (a === 'edit'){
            const d = localDrafts().find(x => x.id === id);
            if (!d) return;
            editingLocalId = id;
            $('#postTitle').value = d.title || '';
            $('#postTags').value = (d.tags || []).join(', ');
            $('#postBody').value = d.body || '';
            $('#edStatus').textContent = '正在编辑本地草稿';
            switchTab('blog');
            showBlogView('editor');
            updateEdMeta();
          } else if (a === 'push'){
            pushLocalDraft(id);
          }
          return;
        }

        /* ---- 线上文章的操作 ---- */
        const p = posts.find(x => x.id === id);
        if (!p) return;
        if (a === 'edit'){ switchTab('blog'); openEditor(id); return; }

        let job;
        if (a === 'pub' || a === 'draft' || a === 'hid'){
          const map = { pub: 'published', draft: 'draft', hid: 'hidden' };
          job = setPostStatus(id, map[a]).then(() => {
            renderBlogList();
            toast({ pub: '已发布', draft: '已转为草稿', hid: '已隐藏' }[a]);
          });
        } else if (a === 'del'){
          if (!confirm('删除《' + p.title + '》？不可恢复')) return;
          job = removePost(id).then(() => {
            posts = posts.filter(x => x.id !== id);
            renderBlogList(); renderStats();
            toast('已删除');
          });
        }
        if (job) job.then(renderDrafts).catch(err => toast('操作失败：' + err.message));
      });
    });
  });
}

/* 把一篇本地草稿传到线上 */
async function pushLocalDraft(id){
  if (!MODE.online || !isAdminUser){ toast('要先登录才能上传'); return; }
  const d = localDrafts().find(x => x.id === id);
  if (!d) return;
  try{
    await persistPost({ id: d.id, title: d.title, body: d.body, tags: d.tags || [],
                        status: 'published', created: d.created || Date.now(), updated: Date.now() });
    saveLocalDrafts(localDrafts().filter(x => x.id !== id));
    await reloadPosts();
    renderBlogList(); renderStats(); renderDrafts();
    toast('已上传并发布');
  }catch(e){
    toast('上传失败：' + e.message);
  }
}

/* 一键上传全部本地草稿 */
async function pushAllLocalDrafts(){
  if (!MODE.online || !isAdminUser){ toast('要先登录才能上传'); return; }
  const drafts = localDrafts();
  if (!drafts.length){ toast('本地草稿箱是空的'); return; }
  if (!confirm('把 ' + drafts.length + ' 篇本地草稿全部上传并发布？')) return;

  const items = drafts.map(d => ({
    id: d.id, title: d.title, body: d.body, tags: d.tags || [],
    status: 'published', created: d.created || Date.now(), updated: Date.now()
  }));
  try{
    const data = await api('/api/posts', { method: 'POST', body: JSON.stringify({ items }) });
    const doneIds = new Set((data.saved || []).map(s => s.id));
    saveLocalDrafts(drafts.filter(d => !doneIds.has(d.id)));
    await reloadPosts();
    renderBlogList(); renderStats(); renderDrafts();
    toast('已上传 ' + doneIds.size + ' 篇');
  }catch(e){
    toast('上传失败：' + e.message);
  }
}

$('#dbCloudReload').addEventListener('click', () => {
  reloadPosts().then(() => { renderBlogList(); renderDrafts(); toast('已刷新'); });
});
$('#dbPushAll').addEventListener('click', pushAllLocalDrafts);

/* 编辑本地草稿时，保存要回写到本地草稿箱而不是新建一篇 */
let editingLocalId = null;


/* ═══════════ 赞赏码（有图就显示） ═══════════ */
/* 把 weixin_qr.webp / alipay_qr.webp 放进 public/ 就会自动出现；
   没有这两个文件时保留占位提示，不会报错。
   图片加载成功后给容器加 .has-qr：去掉灰底和最小高度，让白底收款码铺满。 */
[['weixin_qr.webp','qrWxPh'],['alipay_qr.webp','qrAliPh']].forEach(([src, id]) => {
  const box = $('#' + id);
  const img = new Image();
  const absSrc = (location.protocol === 'file:' ? '' : '/') + src;   /* /post/<id> 页面里相对路径会跑偏 */
  img.alt = id === 'qrWxPh' ? '微信收款码' : '支付宝收款码';
  img.loading = 'lazy';          /* 关于页不打开就不下载这两张图 */
  img.decoding = 'async';
  /* 先挂进占位框（透明，但保留布局盒子），lazy 才会生效——没进 DOM 或在
     display:none 里的图片浏览器不会懒加载；加载成功再露出来并清掉占位文字。 */
  img.style.opacity = '0';
  img.onload = () => {
    img.style.opacity = '';
    [...box.childNodes].forEach(n => { if (n !== img) n.remove(); });
    box.classList.add('has-qr');
  };
  img.onerror = () => { img.remove(); };   /* 没图就保持占位提示 */
  box.appendChild(img);
  img.src = absSrc;
});

/* ═══════════ 工具：表情密文翻译器 v3（密钥版） ═══════════
   基于 mimi 原版的改造史：
   1. v2：确定性编码——每个中文字 = 4 个「中文数字表情」（十六进制），
      告别原版"每次刷新随机映射、密文只有本机能解"的问题；
      解密按 Unicode 码点扫描，规避 🖐️（3 编码单元）解不回来的问题
   2. v3（本次）：密钥机制——密码本由密钥决定：
      英文/标点映射整体位移 + 数字表情表按密钥洗牌 + 密文头部 2 位校验和。
      没有正确密钥，密文就是天书；密钥不对直接拒绝解密
   3. 复制时弹窗提醒「密钥 + 密文」一起发，对方整段粘贴自动识别 */

const cipherInput = $('#cipherIn');
const cipherOutput = $('#cipherOut');
const OUTPUT_PLACEHOLDER = '加密或解密后的结果将显示在这里…';

const animalEmojis = [
  "🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮","🐷","🐸","🐵",
  "🐔","🐧","🐦","🐤","🦆","🦅","🦉","🦇","🐺","🐗","🐴","🦄","🐝","🐛","🦋",
  "🐌","🐞","🐜","🦗","🕷","🦂","🐢","🐍","🦎","🐊","🐅","🐆","🦓","🦍","🐘",
  "🦏","🐪","🐫","🦒","🐃","🐂","🐄","🐎","🐖","🐏","🐑","🐐","🦌","🐕","🐩",
  "🐈","🐓","🦃","🕊","🐇","🐁","🐀","🐿","🦔","🐾","🐉","🐲","🌵","🎄","🌲",
  "🌳","🌴","🌱","🌿","☘️","🍀","🎍","🎋","🍃","🍂","🍁","🍄","🌾","💐","🌷",
  "🌹","🥀","🌺","🌸","🌼","🌻","🌞","🌝","🌛","🌜","🌚","🌕","🌖","🌗","🌘",
  "🌑","🌒","🌓","🌔","🌙","🌎","🌍","🌏","🪐","💫","⭐","🌟","✨","⚡","☄️",
  "💥","🔥","🌪","🌈","☀️","🌤","⛅","🌥","☁️","🌦","🌧","⛈","🌩","🌨","❄️",
  "☃️","⛄","🌬","💨","💧","💦","☔","☂️","🌊","🌫"
];
const personEmojis = [
  "😀","😃","😄","😁","😆","😅","😂","🤣","☺️","😊","😇","🙂","🙃","😉","😌",
  "😍","🥰","😘","😗","😙","😚","😋","😛","😝","😜","🤪","🤨","🧐","🤓","😎",
  "🤩","🥳","😏","😒","😞","😔","😟","😕","🙁","☹️","😣","😖","😫","😩",
  "🥺","😢","😭","😤","😠","😡","🤬","🤯","😳","🥵","🥶","😱","😨","😰","😥",
  "😓","🤗","🤔","🤭","🤫","🤥","😶","😐","😑","😬","🙄","😯","😦","😧","😮",
  "😲","🥱","😴","🤤","😪","😵","🤐","🥴","🤢","🤮","🤧","😷","🤒","🤕","🤑",
  "🤠","😈","👿","👹","👺","🤡","💩","👻","💀","☠️","👽","👾","🤖","🎃","😺",
  "😸","😹","😻","😼","😽","🙀","😿","😾","👋","🤚","🖐️","✋","🖖","👌","🤌",
  "🤏","✌️","🤞","🤟","🤘","🤙","👈","👉","👆","🖕","👇","☝️","👍","👎","✊",
  "👊","🤛","🤜","👏","🙌","👐","🤲","🤝","🙏","✍️","💅","🤳","💪","🦾","🦿"
];

let charToEmojiMap = {};
let emojiToCharMap = {};

/* 【v3 创新】密钥机制：密码本由密钥决定。
   密钥哈希 → ① 英文映射整体位移 ② 中文标点映射整体位移
   → ③ 数字表情表按密钥洗牌 ④ 密文头部写入 2 位校验和。
   换个密钥就是另一本密码本——密钥不对，密文就是天书 */
const ZH_DIGITS = ['😵','😖','😫','😩','🥺','😢','😭','😤','😠','😡','🤬','🤯','😳','🥵','🥶','😱'];
let zhDigitIndex = {};          /* 当前映射下：数字表情 → 0~15 */
let zhPermDigits = ZH_DIGITS.slice();  /* 当前映射下的数字表情表（已按密钥洗牌） */
let ESC = personEmojis[57];     /* 转义符，随映射重算，保证永不和密码本撞车 */

function keyHash(k){
  /* FNV-1a 32 位：确定性，同密钥永远同哈希 */
  let h = 2166136261 >>> 0;
  for (let i = 0; i < k.length; i++){
    h ^= k.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

/* 用哈希做种子洗牌（LCG + Fisher-Yates，确定性） */
function shuffledWithSeed(arr, h){
  const a = arr.slice();
  let s = h || 1;
  const rnd = n => { s = (Math.imul(s, 1103515245) + 12345) >>> 0; return s % n; };
  for (let i = a.length - 1; i > 0; i--){
    const j = rnd(i + 1);
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function buildEmojiMapping(animalOrder, personOrder, perm, escEmoji){
  /* animalOrder/personOrder：整个表情表按密钥洗牌后的顺序，
     按槽位顺序取用——结构上保证数字/大小写/标点/转义符互不重叠 */
  charToEmojiMap = {};
  emojiToCharMap = {};
  zhDigitIndex = {};
  zhPermDigits = perm;
  ESC = escEmoji;
  perm.forEach((e, i) => zhDigitIndex[e] = i);
  /* 数字 */
  for (let i = 0; i <= 9; i++){
    const ch = i.toString();
    const e = animalOrder[i];
    charToEmojiMap[ch] = e; emojiToCharMap[e] = ch;
  }
  /* 大写字母 */
  for (let i = 0; i < 26; i++){
    const ch = String.fromCharCode(65 + i);
    const e = animalOrder[10 + i];
    charToEmojiMap[ch] = e; emojiToCharMap[e] = ch;
  }
  /* 小写字母 */
  for (let i = 0; i < 26; i++){
    const ch = String.fromCharCode(97 + i);
    const e = animalOrder[36 + i];
    charToEmojiMap[ch] = e; emojiToCharMap[e] = ch;
  }
  /* 英文标点 */
  const enPunc = ['!','@','#','$','%','^','&','*','(',')','_','+','-','=',
    '[',']','{','}','|','\\',';',':','"',"'",',','.','<','>','/','?','`','~'];
  enPunc.forEach((ch, i) => {
    const e = animalOrder[62 + i];
    charToEmojiMap[ch] = e; emojiToCharMap[e] = ch;
  });
  /* 中文标点 → 人物表情 */
  const zhPunc = ['，','。','！','？','、','；','：','「','」','『','』',
    '（','）','《','》','【','】','｛','｝','·','～','＠','＃','￥','％','＆','＊','＋','－','＝','＿'];
  zhPunc.forEach((ch, i) => {
    const e = personOrder[i];
    charToEmojiMap[ch] = e; emojiToCharMap[e] = ch;
  });
}

/* 由密钥构建整套密码本，返回校验和（会写进密文头部 2 位）。
   槽位规划：人物表洗牌后 0-30 中文标点、31-46 数字表情、47 转义符，天然互斥 */
function generateEmojiMapping(key){
  const h = keyHash(key);
  const shufA = shuffledWithSeed(animalEmojis, h);
  const shufP = shuffledWithSeed(personEmojis, h ^ 0x9E3779B9);
  buildEmojiMapping(shufA, shufP,
    shuffledWithSeed(shufP.slice(31, 47), h), shufP[47]);
  return (h >>> 24) & 0xFF;
}

/* 旧版 v2 映射（无密钥时代）：不洗牌、数字表固定、转义符固定 */
function buildLegacyMapping(){
  buildEmojiMapping(animalEmojis, personEmojis, ZH_DIGITS.slice(), personEmojis[57]);
}

/* 词法重组：✌️ 这类带变体选择符（U+FE0F）的表情按码点切开会裂成两半，
   解密前把连续码点重新拼回已知表情，保证查表命中 */
const KNOWN_EMOJI = new Set([...animalEmojis, ...personEmojis]);
function tokenizeCipher(text){
  const cps = Array.from(text);
  const out = [];
  for (let i = 0; i < cps.length; i++){
    let matched = null;
    for (let len = 4; len >= 1; len--){
      const s = cps.slice(i, i + len).join('');
      if (KNOWN_EMOJI.has(s)){ matched = s; break; }
    }
    if (matched){
      out.push(matched);
      i += Array.from(matched).length - 1;
    } else out.push(cps[i]);
  }
  return out;
}

/* 【v2 删除】原版 getEmojiForChineseChar：哈希+顺延找空位，
   映射依赖调用顺序，每次刷新页面都不同 → 密文不可移植，已废弃 */

function getCharType(ch){
  if (ch.match(/[0-9]/)) return 'number';
  if (ch.match(/[a-zA-Z]/)) return 'english';
  if (ch.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~`]/)) return 'english-punctuation';
  if (ch.match(/[，。！？、；："'（）《》【】｛｝·～＠＃￥％＆＊＋－＝＿]/)) return 'chinese-punctuation';
  if (ch.match(/[\u4e00-\u9fff]/)) return 'chinese';
  if (ch.match(/\s/)) return 'space';
  return 'other';
}

/* 【v2 创新】输出分两层：rawOut 是真实密文（复制用它），显示层可按 4 个一组加分隔 */
let rawOut = '';
function renderCipherOut(){
  if (!rawOut){
    cipherOutput.textContent = OUTPUT_PLACEHOLDER;
    cipherOutput.classList.remove('filled');
    return;
  }
  cipherOutput.classList.add('filled');
  if ($('#groupDisplay').checked){
    const t = tokenizeCipher(rawOut);
    let out = '';
    for (let i = 0; i < t.length; i++){
      out += t[i];
      if ((i + 1) % 4 === 0 && i + 1 < t.length) out += '\u2009';
    }
    cipherOutput.textContent = out;
  } else {
    cipherOutput.textContent = rawOut;
  }
}
$('#groupDisplay').addEventListener('change', renderCipherOut);

/* 随机密钥：22 位复杂字符（避开易混淆的 0O1lI） */
function randomKey(){
  const cs = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*+=?~';
  let out = '';
  try{
    const buf = new Uint32Array(22);
    crypto.getRandomValues(buf);
    for (let i = 0; i < 22; i++) out += cs[buf[i] % cs.length];
  }catch(e){
    for (let i = 0; i < 22; i++) out += cs[Math.floor(Math.random() * cs.length)];
  }
  return out;
}

const keyInput = $('#cipherKey');
/* 密钥默认只活在内存里：刷新页面就没了，谁也翻不到。
   想要跨刷新保留就勾「记住密钥」，明文写进 localStorage。 */
keyInput.value = sessionStorage.getItem('cipherKey') || '';
let rememberKey = false;
try{ rememberKey = localStorage.getItem('cipherKeyRemember') === '1'; }catch(e){}
function persistKey(){
  const k = keyInput.value.trim();
  if (rememberKey && k){
    store.set('cipherKey', k);
    sessionStorage.setItem('cipherKey', k);
  } else {
    store.set('cipherKey', '');
    try{ sessionStorage.setItem('cipherKey', k); }catch(e){}
  }
}
if (rememberKey) keyInput.value = store.get('cipherKey', keyInput.value);
$('#keyRemember').checked = rememberKey;
$('#keyRemember').addEventListener('change', e => {
  rememberKey = e.target.checked;
  try{ store.set('cipherKeyRemember', rememberKey ? '1' : '0'); }catch(err){}
  persistKey();
  toast(rememberKey ? '密钥会保存在本机' : '密钥只留在当前页面，刷新即失效');
});
keyInput.addEventListener('change', () => {
  persistKey();
  /* 换密钥立刻换密码本，对照表跟着变 */
  if (keyInput.value.trim()) generateEmojiMapping(keyInput.value.trim());
  else buildLegacyMapping();
  updateEmojiGrids();
});
$('#keyGen').addEventListener('click', () => {
  keyInput.value = randomKey();
  persistKey();
  generateEmojiMapping(keyInput.value);
  updateEmojiGrids();
  toast('已生成随机密钥，解密必须用它');
});

/* 加密（v3：密钥决定密码本，密文头部带 2 位校验和） */
$('#encryptBtn').addEventListener('click', () => {
  const text = cipherInput.value;
  if (!text.trim()){ toast('请输入要加密的文本'); return; }
  let key = keyInput.value.trim();
  if (!key){
    key = randomKey();
    keyInput.value = key;
    persistKey();
    toast('没填密钥，已自动生成一个——解密时必须用它');
  }
  const sum = generateEmojiMapping(key);
  const includeNumbers = $('#includeNumbers').checked;
  const includePunctuation = $('#includePunctuation').checked;

  let result = zhPermDigits[(sum >> 4) & 15] + zhPermDigits[sum & 15];
  let animalCount = 0, personCount = 0;
  for (const ch of text){
    const type = getCharType(ch);
    let shouldEncrypt = false;
    if (type === 'number') shouldEncrypt = includeNumbers;
    else if (type === 'english-punctuation' || type === 'chinese-punctuation') shouldEncrypt = includePunctuation;
    else if (type === 'english' || type === 'chinese') shouldEncrypt = true;

    if (shouldEncrypt){
      if (type === 'chinese'){
        /* 便携编码：码点 → 4 位十六进制 → 4 个数字表情（顺序由密钥洗牌） */
        const hex = ch.codePointAt(0).toString(16).padStart(4, '0');
        for (const d of hex){
          result += zhPermDigits[parseInt(d, 16)];
          personCount++;
        }
        continue;
      }
      const e = charToEmojiMap[ch];
      if (e){
        result += e;
        if (animalEmojis.includes(e)) animalCount++;
        else if (personEmojis.includes(e)) personCount++;
      } else result += ch;
    } else {
      /* 空格等原样保留；但密表内的表情若原样出现会被解密误认 → 自动转义 */
      if (type !== 'space' &&
          (emojiToCharMap[ch] || zhDigitIndex[ch] !== undefined || ch === ESC)){
        result += ESC;
        const hex = ch.codePointAt(0).toString(16).padStart(6, '0');
        for (const d of hex){
          result += zhPermDigits[parseInt(d, 16)];
          personCount++;
        }
      } else result += ch;
    }
  }
  rawOut = result || '加密结果为空';
  renderCipherOut();
  updateCipherStats();
  updateEmojiGrids();
  let msg = '加密完成';
  if (animalCount > 0) msg += '，动物表情 ' + animalCount + ' 个';
  if (personCount > 0) msg += '，人物表情 ' + personCount + ' 个';
  toast(msg);
});

/* 解密（v3：先验密钥校验头，不对直接拒绝；支持整段粘贴「密钥：… 输出结果：…」自动识别） */
$('#decryptBtn').addEventListener('click', () => {
  let text = cipherInput.value;
  if (!text.trim()){ toast('请输入要解密的文本'); return; }

  /* 智能识别复制弹窗生成的完整格式，自动填密钥、剥掉前缀 */
  const km = text.match(/密钥\s*[：:]\s*([^\n]+)/);
  if (km){
    const k = km[1].trim();
    if (k){
      keyInput.value = k;
      persistKey();
      const om = text.match(/输出结果\s*[：:]\s*([\s\S]+)$/);
      text = om ? om[1].trim() : text.replace(km[0], '').trim();
      cipherInput.value = text;
      toast('已自动识别并填入密钥');
    }
  }

  const key = keyInput.value.trim();
  const tokens = tokenizeCipher(text);
  let result = '', decryptedCount = 0;

  if (key){
    const sum = generateEmojiMapping(key);
    if (tokens.length >= 2 &&
        zhDigitIndex[tokens[0]] !== undefined && zhDigitIndex[tokens[1]] !== undefined &&
        zhDigitIndex[tokens[0]] * 16 + zhDigitIndex[tokens[1]] === sum){
      tokens.splice(0, 2);                       /* 校验通过，剥掉 2 位校验头 */
    } else {
      buildLegacyMapping();                      /* 别让错误密钥的密码本留在内存里 */
      rawOut = '';
      renderCipherOut();
      updateCipherStats();
      toast('密钥错误，无法解密（若是旧版无密钥密文，清空密钥框再试）');
      return;
    }
  } else {
    buildLegacyMapping();
    toast('未填密钥，按旧版无密钥格式解密');
  }

  for (let i = 0; i < tokens.length; i++){
    const t = tokens[i];
    if (t === ESC &&
        i + 6 < tokens.length &&
        zhDigitIndex[tokens[i + 1]] !== undefined &&
        zhDigitIndex[tokens[i + 2]] !== undefined &&
        zhDigitIndex[tokens[i + 3]] !== undefined &&
        zhDigitIndex[tokens[i + 4]] !== undefined &&
        zhDigitIndex[tokens[i + 5]] !== undefined &&
        zhDigitIndex[tokens[i + 6]] !== undefined){
      /* 转义的表情：转义符 + 6 位十六进制码点（高位在前） */
      const cp = zhDigitIndex[tokens[i + 1]] * 1048576 +   /* 16^5 */
                 zhDigitIndex[tokens[i + 2]] * 65536 +     /* 16^4 */
                 zhDigitIndex[tokens[i + 3]] * 4096 +      /* 16^3 */
                 zhDigitIndex[tokens[i + 4]] * 256 +       /* 16^2 */
                 zhDigitIndex[tokens[i + 5]] * 16 +        /* 16^1 */
                 zhDigitIndex[tokens[i + 6]];              /* 16^0 */
      result += String.fromCodePoint(cp);
      decryptedCount += 6;
      i += 6;
    } else if (emojiToCharMap[t]){
      result += emojiToCharMap[t];
      decryptedCount++;
    } else if (zhDigitIndex[t] !== undefined &&
               i + 3 < tokens.length &&
               zhDigitIndex[tokens[i + 1]] !== undefined &&
               zhDigitIndex[tokens[i + 2]] !== undefined &&
               zhDigitIndex[tokens[i + 3]] !== undefined){
      const cp = (zhDigitIndex[t] << 12) | (zhDigitIndex[tokens[i + 1]] << 8) |
                 (zhDigitIndex[tokens[i + 2]] << 4) | zhDigitIndex[tokens[i + 3]];
      result += String.fromCodePoint(cp);
      decryptedCount += 4;
      i += 3;
    } else {
      result += t;
    }
  }
  rawOut = result || '解密结果为空';
  renderCipherOut();
  updateCipherStats();
  toast('解密完成，共还原 ' + decryptedCount + ' 个表情');
});

/* 复制：弹出提醒窗——密文必须连密钥一起发，对方才能解开 */
$('#copyBtn').addEventListener('click', () => {
  if (!rawOut){ toast('没有内容可复制'); return; }
  const key = keyInput.value.trim();
  $('#copyPayload').value =
    '密钥：' + (key || '（未设置，解密前必须先定一个密钥）') + '\n输出结果：' + rawOut;
  $('#copyMask').classList.add('open');
});
function closeCopyMask(){ $('#copyMask').classList.remove('open'); }
$('#copyClose').addEventListener('click', closeCopyMask);
$('#copyMask').addEventListener('click', e => { if (e.target === $('#copyMask')) closeCopyMask(); });
$('#copyAllBtn').addEventListener('click', () => {
  const v = $('#copyPayload').value;
  (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject())
    .then(() => toast('密钥 + 密文已一起复制'))
    .catch(() => {
      const ta = document.createElement('textarea');
      ta.value = v;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      toast('密钥 + 密文已一起复制');
    });
});
$('#copyOnlyBtn').addEventListener('click', () => {
  (navigator.clipboard ? navigator.clipboard.writeText(rawOut) : Promise.reject())
    .then(() => toast('已复制密文——记得把密钥也发给对方'))
    .catch(() => {
      const ta = document.createElement('textarea');
      ta.value = rawOut;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      toast('已复制密文——记得把密钥也发给对方');
    });
});

/* 清空 */
$('#clearBtn').addEventListener('click', () => {
  cipherInput.value = '';
  rawOut = '';
  renderCipherOut();
  updateCipherStats();
  toast('已清空所有内容');
});

/* 交换文本 */
$('#swapBtn').addEventListener('click', () => {
  const tmp = cipherInput.value;
  cipherInput.value = rawOut || '';
  rawOut = tmp;
  renderCipherOut();
  updateCipherStats();
  toast('已交换输入和输出文本');
});

/* 加载示例 */
$('#exampleBtn').addEventListener('click', () => {
  const examples = [
    "你好世界！Hello World! 123 这是一段测试文本。",
    "数字：1234567890，英文：ABCDEFG abcdefg，中文：中华人民共和国",
    "标点符号测试：!@#$%^&*()，中文标点：，。！？",
    "混合文本：Hello 你好！123 数字，标点符号：,.;:!?",
    "加密测试：这是一段包含数字123和英文ABC的中文文本。"
  ];
  cipherInput.value = examples[Math.floor(Math.random() * examples.length)];
  updateCipherStats();
  toast('已加载示例文本');
});

/* 自检：正确密钥加密→解密往返 + 错误密钥必须被拒绝 */
$('#testBtn').addEventListener('click', () => {
  const testText = "你好世界！Hello World! 123 这是一段测试文本。";
  const realKey = keyInput.value.trim() || randomKey();
  keyInput.value = realKey;
  cipherInput.value = testText;
  $('#encryptBtn').click();
  const cipherText = rawOut;
  $('#swapBtn').click();
  $('#decryptBtn').click();
  const ok = rawOut === testText;

  /* 错误密钥测试：找一个校验和确实不同的错误密钥 */
  let rejected = false, badKey = realKey + 'x';
  for (const suffix of ['x', 'xx', 'y', 'z', 'w', 'v']){
    const cand = realKey + suffix;
    if (keyHash(cand) >>> 24 !== keyHash(realKey) >>> 24){ badKey = cand; break; }
  }
  keyInput.value = badKey;
  cipherInput.value = cipherText;
  $('#decryptBtn').click();
  rejected = rawOut === '';

  /* 恢复现场 */
  keyInput.value = realKey;
  cipherInput.value = testText;
  if (ok && rejected) toast('自检通过：往返正确，错误密钥被拒绝');
  else if (ok) toast('自检异常：错误密钥竟然解开了！');
  else toast('自检失败，原文和解密结果不一致');
});

/* 统计（基于 rawOut，分组空格不影响数字） */
function updateCipherStats(){
  const text = cipherInput.value;
  $('#charCount').textContent = text.length;
  if (rawOut){
    let animalCount = 0, personCount = 0;
    for (const e of animalEmojis){
      const m = rawOut.match(new RegExp(e.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'));
      if (m) animalCount += m.length;
    }
    for (const e of personEmojis){
      const m = rawOut.match(new RegExp(e.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'));
      if (m) personCount += m.length;
    }
    $('#animalEmojiCount').textContent = animalCount;
    $('#personEmojiCount').textContent = personCount;
    $('#encryptionStrength').textContent =
      Math.round((animalCount + personCount) / Math.max(Array.from(text).length, 1) * 100) + '%';
  } else {
    $('#animalEmojiCount').textContent = '0';
    $('#personEmojiCount').textContent = '0';
    $('#encryptionStrength').textContent = '0%';
  }
}
cipherInput.addEventListener('input', updateCipherStats);

/* 对照表：动物 = 数字/英文（前 30），人物前 31 = 中文标点，数字表情 = 中文编码 */
function updateEmojiGrids(){
  const ag = $('#animalGrid');
  ag.innerHTML = '';
  animalEmojis.slice(0, 30).forEach(e => {
    const d = document.createElement('div');
    d.className = 'emoji-item';
    d.textContent = e;
    d.title = emojiToCharMap[e] ? '对应: ' + emojiToCharMap[e] : '';
    ag.appendChild(d);
  });
  const pg = $('#personGrid');
  pg.innerHTML = '';
  personEmojis.slice(0, 31).forEach(e => {
    const d = document.createElement('div');
    d.className = 'emoji-item';
    d.textContent = e;
    d.title = emojiToCharMap[e] ? '对应: ' + emojiToCharMap[e] : '';
    pg.appendChild(d);
  });
  const zg = $('#zhDigitGrid');
  zg.innerHTML = '';
  zhPermDigits.forEach((e, i) => {
    const d = document.createElement('div');
    d.className = 'emoji-item';
    d.textContent = e;
    d.title = '对应: ' + i.toString(16);
    zg.appendChild(d);
  });
}
/* 启动时按已保存的密钥恢复密码本（没有就先用旧版映射占位） */
if (keyInput.value.trim()) generateEmojiMapping(keyInput.value.trim());
else buildLegacyMapping();
updateEmojiGrids();

/* ═══════════ 命令面板 ═══════════ */
const cmdLabel = c => typeof c.label === 'function' ? c.label() : c.label;
const COMMANDS = [
  { label:'切换深色 / 浅色', hint:'主题', run(){ setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'); } },
  { label:() => (FX.particles ? '关闭' : '开启') + '粒子连线动画', hint:'特效',
    run(){ FX.particles = !FX.particles; store.set('fx', FX); applyFx(); } },
  { label:() => (FX.glow ? '关闭' : '开启') + '渐变光斑背景', hint:'特效',
    run(){ FX.glow = !FX.glow; store.set('fx', FX); applyFx(); } },
  { label:() => (FX.glass ? '关闭' : '开启') + '毛玻璃质感', hint:'特效',
    run(){ FX.glass = !FX.glass; store.set('fx', FX); applyFx(); } },
  { label:'打开设置', hint:'设置',
    run(){ closeCmdk(); openSettings(); } },
  { label:'前往「主页」', hint:'导航', run(){ closeCmdk(); switchTab('home'); } },
  { label:'前往「博客」', hint:'导航', run(){ closeCmdk(); switchTab('blog'); } },
  { label:'前往「关于」', hint:'导航', run(){ closeCmdk(); switchTab('about'); } },
  { label:'前往「工具箱」', hint:'导航', run(){ closeCmdk(); switchTab('tools'); } },
  { label:'前往「表情加密器」', hint:'工具', run(){ closeCmdk(); switchTab('tools'); showTool('cipher'); } },
  { label:'前往「便签墙」', hint:'工具', run(){ closeCmdk(); switchTab('tools'); showTool('notes'); } },
  { label:'前往「待办清单」', hint:'工具', run(){ closeCmdk(); switchTab('tools'); showTool('todos'); } },
  { label:'前往「二维码生成」', hint:'工具', run(){ closeCmdk(); switchTab('tools'); showTool('qrcode'); } },
  { label:'前往「Base64 / URL 编解码」', hint:'工具', run(){ closeCmdk(); switchTab('tools'); showTool('codec'); } },
  { label:'前往「JSON 格式化」', hint:'工具', run(){ closeCmdk(); switchTab('tools'); showTool('json'); } },
  { label:'前往「时间戳转换」', hint:'工具', run(){ closeCmdk(); switchTab('tools'); showTool('timestamp'); } },
  { label:'前往「颜色工具」', hint:'工具', run(){ closeCmdk(); switchTab('tools'); showTool('color'); } },
  { label:'前往「文本统计」', hint:'工具', run(){ closeCmdk(); switchTab('tools'); showTool('text'); } },
  { label:'写新文章', hint:'博客', run(){ closeCmdk(); switchTab('blog'); openEditor(null); } },
  { label:'导出备份（文章 + 待办 + 便签）', hint:'数据', run(){ closeCmdk(); $('#todoExport').click(); } },
  { label:'清掉已完成的待办', hint:'数据', run(){ closeCmdk(); $('#todoClearDone').click(); } },
  { label:'复制邮箱', hint:'联系', run(){ closeCmdk();
      (navigator.clipboard ? navigator.clipboard.writeText(CONFIG.emails[0]) : Promise.reject())
        .then(() => toast('已复制'))
        .catch(() => toast(CONFIG.emails[0])); } }
];
let cmdkSel = 0;
function renderCmdk(filter){
  const list = $('#cmdkList');
  const items = COMMANDS.filter(c => {
    const l = cmdLabel(c).toLowerCase();
    return !filter || l.includes(filter.toLowerCase());
  });
  list.innerHTML = '';
  items.forEach((c, i) => {
    const d = document.createElement('div');
    d.className = 'cmd-item' + (i === cmdkSel ? ' sel' : '');
    d.innerHTML = '<span style="color:var(--text)">' + escHtml(cmdLabel(c)) + '</span><span>' + escHtml(c.hint) + '</span>';
    d.addEventListener('click', () => { closeCmdk(); c.run(); });
    list.appendChild(d);
  });
  if (!items.length) list.innerHTML = '<p class="empty">没有匹配的命令</p>';
  return items;
}
function openCmdk(){
  $('#cmdkMask').classList.add('open');
  $('#cmdkInput').value = '';
  cmdkSel = 0;
  renderCmdk('');
  $('#cmdkInput').focus();
}
function closeCmdk(){ $('#cmdkMask').classList.remove('open'); }
$('#cmdkBtn').addEventListener('click', openCmdk);
$('#cmdkMask').addEventListener('click', e => { if (e.target === $('#cmdkMask')) closeCmdk(); });
$('#cmdkInput').addEventListener('input', () => { cmdkSel = 0; renderCmdk($('#cmdkInput').value); });
$('#cmdkInput').addEventListener('keydown', e => {
  const items = renderCmdk($('#cmdkInput').value);
  if (e.key === 'ArrowDown'){ e.preventDefault(); cmdkSel = Math.min(cmdkSel + 1, items.length - 1); renderCmdk($('#cmdkInput').value); }
  else if (e.key === 'ArrowUp'){ e.preventDefault(); cmdkSel = Math.max(cmdkSel - 1, 0); renderCmdk($('#cmdkInput').value); }
  else if (e.key === 'Enter' && items[cmdkSel]){ closeCmdk(); items[cmdkSel].run(); }
  else if (e.key === 'Escape') closeCmdk();
});
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){
    e.preventDefault();
    $('#cmdkMask').classList.contains('open') ? closeCmdk() : openCmdk();
  }
});

/* ═══════════ 启动 ═══════════ */
/* 先按上次的标签页摆好；地址栏带了 ?tab= / ?post= 的直链就留给下面 boot 处理，
   两边都切会互相打架（切回来会把地址又清掉）。 */
if (!/[?&](tab|post)=/.test(location.search) && !/^\/post\//.test(location.pathname))
  switchTab(store.get('tab', 'home'));
/* 兼容旧数据里存的 tab 名（todo/cipher/support 已合并） */

/* ══════════════════════════════════════════════════════════════
   本地工具集：二维码 / Base64·URL / JSON / 时间戳 / 颜色 / 文本统计

   这一整块全部纯本地计算——不发任何网络请求，断网也能用。
   写法上刻意跟前面对齐：$() 取元素、toast() 提示、tool-out 出结果、
   按钮点完给 toast 反馈。所以没有独立命名空间，直接铺在全局。

   下面先放几个大家共用的小工具，再逐个工具实现。
   ══════════════════════════════════════════════════════════════ */

/* 往结果区写文本；isErr 时加红调，空内容则还原成占位符 */
function setOut(el, text, isErr){
  if (!text){
    el.textContent = el.dataset.ph || '';
    el.classList.remove('filled', 'err');
    return;
  }
  el.textContent = text;
  el.classList.add('filled');
  el.classList.toggle('err', !!isErr);
}
/* 结果区初始化：记住占位文字，方便 setOut('') 时还原 */
function initOut(el){
  el.dataset.ph = el.textContent;
}
/* 下载一段文本 */
function downloadText(name, text, mime){
  try{
    const blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
    return true;
  }catch(e){ return false; }
}
/* 复制文本：优先用 Clipboard API，老浏览器/无权限时退回 execCommand */
function copyText(text){
  if (!text) return Promise.reject(new Error('空内容'));
  if (navigator.clipboard && window.isSecureContext !== false){
    return navigator.clipboard.writeText(text).catch(() => copyFallback(text));
  }
  try{ return Promise.resolve(copyFallback(text)); }
  catch(e){ return Promise.reject(e); }
}
function copyFallback(text){
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.cssText = 'position:fixed;left:-9999px;top:0';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(ta);
  if (!ok) throw new Error('复制失败');
  return true;
}
/* 复制按钮统一挂载：点一下复制 source()，并 toast 反馈 */
function bindCopy(btnSel, source, okMsg){
  const btn = $(btnSel);
  if (!btn) return;
  btn.addEventListener('click', () => {
    const v = source();
    if (!v){ toast('还没有内容可复制'); return; }
    copyText(v)
      .then(() => toast(okMsg || '已复制'))
      .catch(() => toast('复制失败，手动选一下文字吧'));
  });
}

/* ──────────────────────────────────────────────────────────────
   1) Base64 / URL 编解码
   坑点：btoa 只吃 Latin-1，直接喂中文会抛 InvalidCharacterError。
   所以中文必须先经 TextEncoder 转成 UTF-8 字节，再逐字节拼成
   二进制字符串喂给 btoa。解码方向同理，反过来用 TextDecoder。
   ────────────────────────────────────────────────────────────── */
(function initCodec(){
  const input = $('#codecIn'), out = $('#codecOut'), meta = $('#codecMeta');
  if (!input) return;
  initOut(out);

  /* 字符串 → UTF-8 二进制字符串（给 btoa 用） */
  function toBinStr(str){
    const bytes = new TextEncoder().encode(str);
    let s = '';
    const CH = 0x8000;                 /* 分块拼接，避免超长文本爆栈 */
    for (let i = 0; i < bytes.length; i += CH){
      s += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
    }
    return s;
  }
  /* UTF-8 二进制字符串 → 字符串（给 atob 的结果还原） */
  function fromBinStr(bin){
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
  }

  const MODES = {
    b64enc: s => toBase64(toBinStr(s)),
    b64dec: s => fromBinStr(fromBase64(s.replace(/\s+/g, ''))),
    urlenc: s => encodeURIComponent(s),
    urldec: s => decodeURIComponent(s.replace(/\+/g, ' '))
  };
  function toBase64(bin){
    let b = btoa(bin);
    if ($('#codecUrlSafe').checked) b = b.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return b;
  }
  function fromBase64(b){
    /* 兼容 URL 安全变体和缺失的补位等号 */
    let s = b.replace(/-/g, '+').replace(/_/g, '/').replace(/\s+/g, '');
    const pad = s.length % 4;
    if (pad === 1) throw new Error('Base64 长度不合法');
    if (pad) s += '='.repeat(4 - pad);
    return atob(s);
  }

  function currentMode(){
    const r = document.querySelector('input[name="codecMode"]:checked');
    return r ? r.value : 'b64enc';
  }
  const MODE_NAME = { b64enc:'Base64 编码', b64dec:'Base64 解码', urlenc:'URL 编码', urldec:'URL 解码' };

  function run(){
    const raw = input.value;
    if (!raw){
      setOut(out, '');
      meta.textContent = '';
      return;
    }
    const mode = currentMode();
    try{
      const res = MODES[mode](raw);
      setOut(out, res);
      meta.textContent = MODE_NAME[mode] + ' · 输入 ' + raw.length + ' 字符 → 输出 ' +
        res.length + ' 字符' + (mode === 'b64dec' || mode === 'urldec' ? '（已按 UTF-8 还原）' : '');
    }catch(e){
      const hint = (mode === 'b64dec')
        ? '这段不是合法的 Base64，检查下有没有混进空格或中文标点'
        : '这段不是合法的 URL 编码，% 后面要跟两位十六进制';
      setOut(out, '解不开：' + hint, true);
      meta.textContent = '';
    }
  }
  input.addEventListener('input', run);
  document.querySelectorAll('input[name="codecMode"]').forEach(r => r.addEventListener('change', run));
  $('#codecUrlSafe').addEventListener('change', run);

  $('#codecSwap').addEventListener('click', () => {
    const cur = out.textContent;
    if (!out.classList.contains('filled')){ toast('还没有结果'); return; }
    input.value = cur;
    /* 编码结果填回去，通常是想反向解一遍——顺手切模式 */
    const m = currentMode();
    const flip = { b64enc:'b64dec', b64dec:'b64enc', urlenc:'urldec', urldec:'urlenc' }[m];
    const radio = document.querySelector('input[name="codecMode"][value="' + flip + '"]');
    if (radio) radio.checked = true;
    run();
    toast('已填回输入，模式换成了「' + MODE_NAME[flip] + '」');
  });
  $('#codecExample').addEventListener('click', () => {
    input.value = '你好，世界！Hello World 123 —— 这是一段中英混排的测试文本。';
    const radio = document.querySelector('input[name="codecMode"][value="b64enc"]');
    if (radio) radio.checked = true;
    run();
  });
  $('#codecClear').addEventListener('click', () => {
    input.value = '';
    run();
    toast('已清空');
  });
  bindCopy('#codecCopy', () => out.classList.contains('filled') ? out.textContent : '', '结果已复制');
})();

/* ──────────────────────────────────────────────────────────────
   2) JSON 格式化
   JSON.parse 报错只给「position N」，这里把它换算成行号+列号，
   并把出错那一行挖出来、用 ▶ 指到出错字符——找错快得多。
   ────────────────────────────────────────────────────────────── */
(function initJson(){
  const input = $('#jsonIn'), out = $('#jsonOut'), meta = $('#jsonMeta');
  if (!input) return;
  initOut(out);

  function indentUnit(){
    const v = $('#jsonIndent').value;
    return v === '1' ? '\t' : Number(v);
  }
  /* 递归给对象的键排序（数组顺序保持不动，顺序本身有意义） */
  function sortKeys(v){
    if (Array.isArray(v)) return v.map(sortKeys);
    if (v && typeof v === 'object'){
      const o = {};
      Object.keys(v).sort().forEach(k => { o[k] = sortKeys(v[k]); });
      return o;
    }
    return v;
  }
  /* position → 行列号 + 那一行的文本 */
  function locate(text, pos){
    const before = text.slice(0, pos);
    const line = before.split('\n').length;
    const col = pos - before.lastIndexOf('\n');
    const lineText = text.split('\n')[line - 1] || '';
    return { line, col, lineText };
  }
  /* 出错时把位置信息渲染出来。
     现代 V8 的 JSON 报错有两种形态：
       ① 「Expected ':' after property name in JSON at position 5 (line 1 column 6)」
          ——直接给了位置，用它就行。
       ② 「Unexpected token 'o', ..."1, |   "b": oops | }" is not valid JSON」
          ——这种最常见（写错标识符、漏引号、用了中文标点全走这条），但**不给位置**。
          它消息里带的那段窗口格式很不固定（引号会被转义、还可能带 ... 省略），
          拿正则去扒既脆又容易误伤，所以改用「前缀试探法」自己定位：
          逐步把原文按候选位置截断再 parse，找到第一个「开始报不同的错」的位置，
          那一位就是出错点。比正则扒窗口可靠得多。 */
  function showError(e){
    const msg = e.message || '';
    const text = input.value;

    let pos = -1;
    const mPos = /position\s+(\d+)/i.exec(msg);
    if (mPos){
      pos = Number(mPos[1]);
    } else {
      pos = findBadPos(text);
    }

    /* 原因翻译成中文——英文原文对用户没意义 */
    let reason = msg;
    const tm2 = /Unexpected token '([^']*)'/.exec(msg);
    const tokenChar = tm2 ? tm2[1] : '';
    if (tokenChar === "'"){
      reason = '这里用了单引号，JSON 的字符串和键名只认双引号 "';
    } else if (tokenChar && /[\u4e00-\u9fa5\u3000-\u303f\uff00-\uffef]/.test(tokenChar)){
      reason = '这里混进了中文标点「' + tokenChar + '」，JSON 只认英文半角符号';
    } else if (tm2){
      reason = '这里不该出现「' + tokenChar + '」这个字符';
    } else if (/Unexpected end/i.test(msg)){
      reason = '内容没写完，末尾少了东西（比如少了个 } 或 ]）';
    } else if (/Expected ':'/i.test(msg)){
      reason = '键名后面少了冒号，或者冒号写成了全角的：';
    } else if (/property name/i.test(msg)){
      reason = '这里该是一个用双引号包起来的键名——常见原因是键名没加引号，或者上一项后面多了个逗号';
    } else if (/Expected ',' or '\}'/i.test(msg)){
      reason = '对象里少了逗号，或者少了结尾的 }';
    } else if (/Expected ',' or '\]'/i.test(msg)){
      reason = '数组里少了逗号，或者少了结尾的 ]';
    } else if (/Unexpected non-whitespace/i.test(msg)){
      reason = '这里多了一段内容，可能是少了逗号';
    } else if (/Bad control character/i.test(msg)){
      reason = '字符串里有没转义的控制字符（比如直接敲了回车）';
    } else if (/Bad escaped character/i.test(msg)){
      reason = '字符串里的反斜杠转义不合法';
    } else if (/Bad Unicode escape/i.test(msg)){
      reason = '这里有不合法的 \\u 转义';
    }

    if (pos < 0){
      setOut(out, '解析失败\n\n原因：' + reason, true);
      meta.textContent = '提示：常见原因是多了一个逗号、少了引号，或者用了单引号 / 中文标点';
      return;
    }

    const { line, col, lineText } = locate(text, pos);
    const shown = lineText.length > 200 ? lineText.slice(Math.max(0, col - 60), col + 140) : lineText;
    const off = lineText.length > 200 ? Math.max(0, col - 60) : 0;
    const caret = ' '.repeat(Math.max(0, col - 1 - off)) + '▶';
    setOut(out,
      '解析失败\n' +
      '第 ' + line + ' 行，第 ' + col + ' 列\n\n' +
      shown + '\n' + caret + '\n\n' +
      '原因：' + reason, true);
    meta.textContent = '提示：常见原因是多了一个逗号、少了引号，或者用了单引号 / 中文标点';
  }
  /* 给不给位置的报错找个位置。
     不依赖 V8 的消息格式——自己拿一个小扫描器走一遍：
     逐字符前进，跳过字符串和空白，遇到第一个「不该出现在这里」的字符就停下。
     这比从错误消息里反推可靠得多，也不会因为浏览器版本换了文案就失灵。 */
  function findBadPos(text){
    let i = 0;
    const n = text.length;
    const skipWs = () => { while (i < n && /[\s]/.test(text[i])) i++; };
    /* 期望遇到某个值（对象/数组/字符串/数字/true/false/null） */
    function value(){
      skipWs();
      if (i >= n) return false;
      const c = text[i];
      if (c === '{') return object();
      if (c === '[') return array();
      if (c === '"') return str();
      if (/[-0-9]/.test(c)) return num();
      if (/[a-z]/.test(c)) return lit();
      return false;                     /* 别的字符都不是合法的值开头 */
    }
    function str(){
      i++;                              /* 跳过开引号 */
      while (i < n){
        const c = text[i];
        if (c === '\\'){ i += 2; continue; }
        if (c === '"'){ i++; return true; }
        i++;
      }
      return false;                     /* 字符串没闭合 */
    }
    function num(){
      const s = i;
      if (text[i] === '-') i++;
      while (i < n && /[0-9]/.test(text[i])) i++;
      if (text[i] === '.'){ i++; while (i < n && /[0-9]/.test(text[i])) i++; }
      if (/[eE]/.test(text[i] || '')){ i++; if (/[+-]/.test(text[i] || '')) i++; while (i < n && /[0-9]/.test(text[i])) i++; }
      return i > s;
    }
    function lit(){
      for (const w of ['true', 'false', 'null']){
        if (text.startsWith(w, i)){ i += w.length; return true; }
      }
      return false;                     /* 比如 oops、undefined */
    }
    function object(){
      i++;                              /* { */
      skipWs();
      if (text[i] === '}'){ i++; return true; }
      for (;;){
        skipWs();
        if (text[i] !== '"') return false;   /* 键名必须双引号（{a:1}、{'a':1} 都在这挂） */
        if (!str()) return false;
        skipWs();
        if (text[i] !== ':') return false;   /* 冒号（全角：也在这挂） */
        i++;
        if (!value()) return false;
        skipWs();
        if (text[i] === ','){ i++; continue; }
        if (text[i] === '}'){ i++; return true; }
        return false;                        /* 少了逗号或收尾 } */
      }
    }
    function array(){
      i++;                              /* [ */
      skipWs();
      if (text[i] === ']'){ i++; return true; }
      for (;;){
        if (!value()) return false;
        skipWs();
        if (text[i] === ','){ i++; continue; }
        if (text[i] === ']'){ i++; return true; }
        return false;
      }
    }

    const ok = value();
    skipWs();
    if (ok && i >= n) return -1;        /* 其实合法，不该走到这 */
    /* 扫描停在的地方就是出错点 */
    return Math.min(i, n - 1);
  }

  function handle(mode){
    const raw = input.value.trim();
    if (!raw){ toast('先粘点 JSON 进来'); return; }
    let parsed;
    try{
      parsed = JSON.parse(raw);
    }catch(e){ showError(e); toast('JSON 有语法错误'); return; }

    if (mode === 'validate'){
      const kind = Array.isArray(parsed) ? '数组' : (parsed === null ? 'null' : typeof parsed);
      const n = Array.isArray(parsed) ? parsed.length
              : (parsed && typeof parsed === 'object' ? Object.keys(parsed).length : 0);
      setOut(out, '✓ 格式正确\n类型：' + kind + (n ? '\n顶层元素：' + n + ' 个' : ''));
      meta.textContent = '原文本 ' + raw.length + ' 字符';
      toast('JSON 格式正确');
      return;
    }

    const val = $('#jsonSort').checked ? sortKeys(parsed) : parsed;
    const res = mode === 'minify'
      ? JSON.stringify(val)
      : JSON.stringify(val, null, indentUnit());
    setOut(out, res);
    const saved = raw.length - res.length;
    meta.textContent = mode === 'minify'
      ? '压缩后 ' + res.length + ' 字符' + (saved > 0 ? '（省了 ' + saved + ' 个字符）' : '')
      : '美化后 ' + res.length + ' 字符 · ' + res.split('\n').length + ' 行';
    toast(mode === 'minify' ? '已压缩成一行' : '已美化');
  }
  $('#jsonBeautify').addEventListener('click', () => handle('beautify'));
  $('#jsonMinify').addEventListener('click', () => handle('minify'));
  $('#jsonValidate').addEventListener('click', () => handle('validate'));
  $('#jsonExample').addEventListener('click', () => {
    input.value = '{"name":"林天策","site":{"title":"个人主页","since":"2024-06-01"},"tags":["代码","折腾","SillyTavern"],"stats":{"posts":3,"visits":128},"active":true}';
    handle('beautify');
  });
  $('#jsonClear').addEventListener('click', () => {
    input.value = '';
    setOut(out, '');
    meta.textContent = '';
    toast('已清空');
  });
  bindCopy('#jsonCopy', () => out.classList.contains('filled') ? out.textContent : '', '结果已复制');
})();

/* ──────────────────────────────────────────────────────────────
   3) 时间戳转换
   10 位当秒、13 位当毫秒自动识别；填日期文字则反向算出时间戳。
   ────────────────────────────────────────────────────────────── */
(function initTimestamp(){
  const input = $('#tsIn'), out = $('#tsOut');
  if (!input) return;
  initOut(out);

  function pad(n, w){ return String(Math.abs(n)).padStart(w || 2, '0'); }
  function fmtLocal(d){
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' +
           pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }
  function fmtUtc(d){
    return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()) + ' ' +
           pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + ':' + pad(d.getUTCSeconds()) + ' UTC';
  }
  function ago(d){
    const s = Math.floor((Date.now() - d.getTime()) / 1000);
    const abs = Math.abs(s);
    const unit = abs < 60 ? [abs, '秒'] : abs < 3600 ? [Math.floor(abs/60), '分钟']
               : abs < 86400 ? [Math.floor(abs/3600), '小时'] : abs < 2592000 ? [Math.floor(abs/86400), '天']
               : abs < 31536000 ? [Math.floor(abs/2592000), '个月'] : [Math.floor(abs/31536000), '年'];
    return s >= 0 ? unit[0] + ' ' + unit[1] + '前' : unit[0] + ' ' + unit[1] + '后';
  }
  function weekday(d){
    return '星期' + ['日','一','二','三','四','五','六'][d.getDay()];
  }

  function run(){
    const raw = input.value.trim();
    if (!raw){ setOut(out, ''); return; }

    /* 纯数字 → 时间戳；10 位按秒，13 位按毫秒，其余按位数猜 */
    if (/^-?\d+$/.test(raw)){
      const n = Number(raw);
      let ms;
      if (raw.replace('-','').length <= 11) ms = n * 1000;   /* 秒 */
      else ms = n;                                            /* 毫秒 */
      const d = new Date(ms);
      if (isNaN(d.getTime())){ setOut(out, '这个时间戳超出可表示范围了', true); return; }
      setOut(out,
        '识别为：' + (raw.replace('-','').length <= 11 ? '秒级' : '毫秒级') + '时间戳\n\n' +
        '本地时间   ' + fmtLocal(d) + '  ' + weekday(d) + '\n' +
        'UTC 时间   ' + fmtUtc(d) + '\n' +
        'ISO 8601   ' + d.toISOString() + '\n' +
        '相对现在   ' + ago(d) + '\n' +
        '另一个单位 ' + (raw.replace('-','').length <= 11 ? d.getTime() + '（毫秒）' : Math.floor(n / 1000) + '（秒）'));
      return;
    }

    /* 非纯数字 → 当日期解析 */
    let d = new Date(raw);
    /* Safari / 部分浏览器不认 "2026-10-04 13:20:00" 这种带空格的写法，补个 T */
    if (isNaN(d.getTime())) d = new Date(raw.replace(' ', 'T'));
    if (isNaN(d.getTime())) d = new Date(raw.replace(/\//g, '-').replace(' ', 'T'));
    if (isNaN(d.getTime())){
      setOut(out, '认不出这个时间\n\n能接受的写法：\n  1759550000            （纯数字，时间戳）\n  2026-10-04 13:20:00   （日期时间）\n  2026-10-04T13:20:00Z  （ISO 格式）', true);
      return;
    }
    setOut(out,
      '解析为：' + fmtLocal(d) + '  ' + weekday(d) + '\n\n' +
      '秒级时间戳   ' + Math.floor(d.getTime() / 1000) + '\n' +
      '毫秒时间戳   ' + d.getTime() + '\n' +
      'UTC 时间     ' + fmtUtc(d) + '\n' +
      '相对现在     ' + ago(d));
  }
  input.addEventListener('input', run);
  $('#tsConvert').addEventListener('click', run);
  $('#tsUseNow').addEventListener('click', () => {
    const d = new Date();
    input.value = fmtLocal(d);
    run();
  });
  $('#tsClear').addEventListener('click', () => {
    input.value = '';
    run();
    toast('已清空');
  });
  bindCopy('#tsCopy', () => out.classList.contains('filled') ? out.textContent : '', '结果已复制');

  /* 顶部实时时钟：秒级跳动，点数字可复制 */
  const els = ['#tsNowSec', '#tsNowMs', '#tsNowDate'].map(s => $(s));
  if (!els[0]) return;
  function tick(){
    const d = new Date();
    els[0].textContent = Math.floor(d.getTime() / 1000);
    els[1].textContent = d.getTime();
    els[2].textContent = fmtLocal(d);
  }
  tick();
  setInterval(tick, 1000);
  els.forEach((el, i) => el.addEventListener('click', () => {
    copyText(el.textContent).then(() => toast(i === 2 ? '已复制时间' : '已复制时间戳')).catch(() => {});
  }));
})();

/* ──────────────────────────────────────────────────────────────
   4) 颜色工具
   HEX / RGB / HSL 三向互转，改哪个以哪个为准，其余实时跟着变。
   顺带算一下黑白文字放上去的对比度，挑字色时有用。
   ────────────────────────────────────────────────────────────── */
(function initColor(){
  const hexIn = $('#colorHex'), rgbIn = $('#colorRgb'), hslIn = $('#colorHsl');
  const prev = $('#colorPreview'), stats = $('#colorStats'), contrastEl = $('#colorContrast');
  const native = $('#colorNative');
  if (!hexIn) return;

  let current = { r: 91, g: 122, b: 153 };
  let syncing = false;                 /* 防止回填时触发死循环 */

  /* ── 换算公式（都是标准定义，没有近似） ── */
  function clamp(n, lo, hi){ return Math.min(hi, Math.max(lo, n)); }

  function hexToRgb(h){
    let s = String(h).trim().replace(/^#/, '');
    if (/^[0-9a-f]{3}$/i.test(s)) s = s.split('').map(c => c + c).join('');
    if (!/^[0-9a-f]{6}$/i.test(s)) return null;
    return {
      r: parseInt(s.slice(0, 2), 16),
      g: parseInt(s.slice(2, 4), 16),
      b: parseInt(s.slice(4, 6), 16)
    };
  }
  function rgbToHex(c){
    return '#' + [c.r, c.g, c.b].map(v => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('').toUpperCase();
  }
  function rgbToHsl(c){
    const r = c.r / 255, g = c.g / 255, b = c.b / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let h = 0, s = 0;
    if (max !== min){
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
  }
  function hslToRgb(h, s, l){
    h = ((h % 360) + 360) % 360; s = clamp(s, 0, 100) / 100; l = clamp(l, 0, 100) / 100;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60){ r = c; g = x; }
    else if (h < 120){ r = x; g = c; }
    else if (h < 180){ g = c; b = x; }
    else if (h < 240){ g = x; b = c; }
    else if (h < 300){ r = x; b = c; }
    else { r = c; b = x; }
    return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
  }
  /* 相对亮度 → 对比度（WCAG 公式） */
  function luminance(c){
    const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }
  function contrastWith(c, white){
    const l1 = white ? 1 : 0, l2 = luminance(c);
    const a = Math.max(l1, l2), b = Math.min(l1, l2);
    return (a + 0.05) / (b + 0.05);
  }

  function render(){
    const c = current;
    const hex = rgbToHex(c);
    const hsl = rgbToHsl(c);

    prev.style.background = hex;
    /* 自动选黑或白字，保证色块上的字看得清 */
    const white = contrastWith(c, true) > contrastWith(c, false);
    prev.style.color = white ? '#fff' : '#111';
    prev.textContent = hex;

    /* 回填三个输入框（正在编辑的那个不动，免得光标乱跳） */
    syncing = true;
    const mode = (document.querySelector('input[name="colorMode"]:checked') || {}).value || 'hex';
    if (mode !== 'hex') hexIn.value = hex;
    if (mode !== 'rgb') rgbIn.value = c.r + ', ' + c.g + ', ' + c.b;
    if (mode !== 'hsl') hslIn.value = hsl.h + ', ' + hsl.s + '%, ' + hsl.l + '%';
    syncing = false;

    native.value = hex;
    stats.innerHTML =
      '<div class="stat"><b>' + c.r + '</b><span>红 R</span></div>' +
      '<div class="stat"><b>' + c.g + '</b><span>绿 G</span></div>' +
      '<div class="stat"><b>' + c.b + '</b><span>蓝 B</span></div>' +
      '<div class="stat"><b>' + hsl.h + '°</b><span>色相 H</span></div>' +
      '<div class="stat"><b>' + hsl.s + '%</b><span>饱和 S</span></div>' +
      '<div class="stat"><b>' + hsl.l + '%</b><span>亮度 L</span></div>';

    const cw = contrastWith(c, true), cb = contrastWith(c, false);
    contrastEl.textContent =
      '对比度：配白字 ' + cw.toFixed(1) + ':1 · 配黑字 ' + cb.toFixed(1) + ':1' +
      '（AA 标准要 4.5:1 以上，正文才够清楚）';
  }

  function fromHex(){
    const c = hexToRgb(hexIn.value);
    if (!c){ toast('HEX 写法不对，像 #5B7A99 或 5b7a99 这样'); return; }
    current = c; render();
  }
  function fromRgb(){
    const parts = rgbIn.value.split(/[,\s]+/).filter(Boolean).map(Number);
    if (parts.length < 3 || parts.some(n => isNaN(n))){ toast('RGB 要写三个数字，像 91, 122, 153'); return; }
    current = {
      r: clamp(Math.round(parts[0]), 0, 255),
      g: clamp(Math.round(parts[1]), 0, 255),
      b: clamp(Math.round(parts[2]), 0, 255)
    };
    render();
  }
  function fromHsl(){
    const parts = hslIn.value.replace(/%/g, '').split(/[,\s]+/).filter(Boolean).map(Number);
    if (parts.length < 3 || parts.some(n => isNaN(n))){ toast('HSL 要写三个数字，像 207, 25, 48'); return; }
    current = hslToRgb(parts[0], parts[1], parts[2]);
    render();
  }

  hexIn.addEventListener('input', () => { if (!syncing) fromHex(); });
  rgbIn.addEventListener('input', () => { if (!syncing) fromRgb(); });
  hslIn.addEventListener('input', () => { if (!syncing) fromHsl(); });
  document.querySelectorAll('input[name="colorMode"]').forEach(r =>
    r.addEventListener('change', () => {
      /* 换主格式：把新主格式的框按当前颜色刷新一下 */
      render();
    }));
  native.addEventListener('input', () => {
    const c = hexToRgb(native.value);
    if (c){ current = c; hexIn.value = native.value.toUpperCase(); render(); }
  });
  $('#colorPick').addEventListener('click', () => native.click());
  $('#colorClear').addEventListener('click', () => {
    current = { r: 91, g: 122, b: 153 };
    ['colorMode'].forEach(() => {});
    const radio = document.querySelector('input[name="colorMode"][value="hex"]');
    if (radio) radio.checked = true;
    hexIn.value = '#5B7A99';
    render();
    toast('已重置成主题色');
  });
  bindCopy('#colorCopy', () => rgbToHex(current), 'HEX 已复制');

  /* ── 从图片取色 ── */
  const canvas = $('#colorCanvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let imgLoaded = false;
  $('#colorImgPick').addEventListener('click', () => $('#colorImgFile').click());
  $('#colorImgFile').addEventListener('change', e => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const img = new Image();
    img.onload = () => {
      /* 太大先缩一下，既省内存又好点准 */
      const maxW = 760;
      const scale = Math.min(1, maxW / img.width);
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.hidden = false;
      imgLoaded = true;
      URL.revokeObjectURL(img.src);
      toast('图好了，点哪取哪');
    };
    img.onerror = () => { toast('这张图打不开'); URL.revokeObjectURL(img.src); };
    img.src = URL.createObjectURL(f);
    e.target.value = '';                 /* 允许重复选同一张 */
  });
  function pickAt(clientX, clientY){
    if (!imgLoaded) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((clientX - rect.left) * canvas.width / rect.width);
    const y = Math.floor((clientY - rect.top) * canvas.height / rect.height);
    if (x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) return;
    try{
      const d = ctx.getImageData(x, y, 1, 1).data;
      current = { r: d[0], g: d[1], b: d[2] };
      const radio = document.querySelector('input[name="colorMode"][value="hex"]');
      if (radio) radio.checked = true;
      hexIn.value = rgbToHex(current);
      render();
    }catch(err){ toast('这张图读不了像素（可能是跨域图）'); }
  }
  canvas.addEventListener('click', e => pickAt(e.clientX, e.clientY));
  canvas.addEventListener('touchstart', e => {
    if (e.touches[0]){ e.preventDefault(); pickAt(e.touches[0].clientX, e.touches[0].clientY); }
  }, { passive: false });
  $('#colorImgClear').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvas.hidden = true;
    imgLoaded = false;
    toast('图片已清掉');
  });

  hexIn.value = '#5B7A99';
  render();
})();

/* ──────────────────────────────────────────────────────────────
   5) 文本统计
   只做数数 + 常用的行级清理，不碰内容本身的内容。
   ────────────────────────────────────────────────────────────── */
(function initText(){
  const input = $('#txtIn'), out = $('#txtOut'), stats = $('#txtStats');
  if (!input) return;
  initOut(out);

  /* UTF-8 字节数：中文 3 字节、emoji 4 字节，所以不能用 length */
  function utf8Len(s){
    let n = 0;
    for (const ch of s){
      const c = ch.codePointAt(0);
      n += c < 0x80 ? 1 : c < 0x800 ? 2 : c < 0x10000 ? 3 : 4;
    }
    return n;
  }
  function count(){
    const t = input.value;
    const cn = (t.match(/[\u4e00-\u9fa5]/g) || []).length;             /* 中文汉字 */
    const en = (t.match(/[A-Za-z]+/g) || []).length;                    /* 英文单词 */
    const num = (t.match(/\d+/g) || []).length;                         /* 数字串 */
    const punct = (t.match(/[，。！？；：、""''（）《》,.!?;:"'()\[\]{}]/g) || []).length;
    const lines = t ? t.split('\n').length : 0;
    const chars = Array.from(t).length;                                 /* 按码点算，emoji 算 1 个 */
    const bytes = utf8Len(t);
    const noSpace = Array.from(t.replace(/\s/g, '')).length;

    stats.innerHTML =
      '<div class="stat"><b>' + chars + '</b><span>总字符</span></div>' +
      '<div class="stat"><b>' + bytes + '</b><span>UTF-8 字节</span></div>' +
      '<div class="stat"><b>' + cn + '</b><span>中文字</span></div>' +
      '<div class="stat"><b>' + en + '</b><span>英文单词</span></div>' +
      '<div class="stat"><b>' + num + '</b><span>数字串</span></div>' +
      '<div class="stat"><b>' + punct + '</b><span>标点</span></div>' +
      '<div class="stat"><b>' + lines + '</b><span>行数</span></div>' +
      '<div class="stat"><b>' + noSpace + '</b><span>不含空格</span></div>';
  }
  input.addEventListener('input', count);
  count();

  /* 所有清理动作都走这里：算出结果 → 放结果区 → 等主人决定要不要填回 */
  function apply(fn, label){
    const t = input.value;
    if (!t){ toast('先输入点文本'); return; }
    const res = fn(t);
    if (res === t){ toast(label + '：内容没变化'); }
    setOut(out, res || '（结果是空的）');
    out.dataset.label = label;
    toast(label + '完成——确认后点「填回上面的框」');
  }
  $('#txtDedupe').addEventListener('click', () => apply(t => {
    const seen = new Set();
    return t.split('\n').filter(line => {
      const k = line.trim();
      if (k && seen.has(k)) return false;
      if (k) seen.add(k);
      return true;
    }).join('\n');
  }, '去重'));
  $('#txtTrimLines').addEventListener('click', () => apply(
    t => t.split('\n').map(l => l.trim()).join('\n'), '去首尾空格'));
  $('#txtDropEmpty').addEventListener('click', () => apply(
    t => t.split('\n').filter(l => l.trim()).join('\n'), '删空行'));
  $('#txtUpper').addEventListener('click', () => apply(t => t.toUpperCase(), '转大写'));
  $('#txtLower').addEventListener('click', () => apply(t => t.toLowerCase(), '转小写'));
  $('#txtSort').addEventListener('click', () => apply(t => {
    const hasCn = /[\u4e00-\u9fa5]/.test(t);
    return t.split('\n').sort((a, b) =>
      hasCn ? a.localeCompare(b, 'zh-Hans-CN') : a.localeCompare(b)
    ).join('\n');
  }, '排序'));

  $('#txtClear').addEventListener('click', () => {
    input.value = '';
    setOut(out, '');
    count();
    toast('已清空');
  });
  $('#txtApply').addEventListener('click', () => {
    if (!out.classList.contains('filled')){ toast('还没有清理结果'); return; }
    input.value = out.textContent;
    count();
    toast('已填回，可以继续处理');
  });
  bindCopy('#txtCopy', () => out.classList.contains('filled') ? out.textContent : '', '结果已复制');
})();

/* ──────────────────────────────────────────────────────────────
   6) 二维码生成
   ── 完全自己实现，不调任何接口 ──

   二维码标准（ISO/IEC 18004）的编码流程：
     ① 数据编码：文本 → 比特流（模式指示符 + 长度 + 内容 + 终止符 + 补齐）
     ② 分块 + Reed-Solomon 纠错编码（在 GF(256) 上做多项式除法）
     ③ 按「之」字形交错把数据块填进矩阵
     ④ 放功能图样：定位图案、分隔符、定位校正图案、时序图案、暗模块
     ⑤ 8 种掩码逐个试，按 4 条罚分规则挑最优的
     ⑥ 填格式信息（纠错等级 + 掩码号，BCH 编码后异或固定掩码 101010000010010）
     ⑦ 版本 ≥7 还要填版本信息

   这里支持版本 1–10、纠错等级 L/M/Q/H，足够装下网址和短文本。
   ────────────────────────────────────────────────────────────── */
(function initQrcode(){
  const input = $('#qrIn'), canvas = $('#qrCanvas'), meta = $('#qrMeta');
  if (!input || !canvas) return;
  const ctx = canvas.getContext('2d');

  /* ══ GF(256) 有限域：Reed-Solomon 纠错的基础 ══
     本原多项式 0x11D（x^8+x^4+x^3+x^2+1）。 */
  const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
  (function(){
    let x = 1;
    for (let i = 0; i < 255; i++){
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11D;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();
  const gmul = (a, b) => (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]];

  /* 生成多项式 ∏(x - α^i)，i = 0..n-1 */
  function rsGenPoly(n){
    let poly = [1];
    for (let i = 0; i < n; i++){
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++){
        next[j] ^= gmul(poly[j], 1);
        next[j + 1] ^= gmul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }
  /* 多项式除法取余 → 纠错码字 */
  function rsEncode(data, ecLen){
    const gen = rsGenPoly(ecLen);
    const res = new Uint8Array(data.length + ecLen);
    res.set(data);
    for (let i = 0; i < data.length; i++){
      const coef = res[i];
      if (coef === 0) continue;
      for (let j = 0; j < gen.length; j++) res[i + j] ^= gmul(gen[j], coef);
    }
    /* 余数在尾部——前面的数据已经被减成 0 了 */
    return Array.from(res.subarray(data.length));
  }

  /* ══ 各版本的分块参数 ══
     [每块数据码字数, 每块纠错码字数, 块数, 长块数]
     标准规定短块在前、长块在后（长块 = 短块 +1 个数据码字）。
     这张表是二维码标准的固定参数，错一个数就会导致整个二维码扫不出来——
     当初写这份实现时表就填错过（把「总数据码字」当成「每块数据码字」），
     结果低版本碰巧能扫、高版本全废。现在逐个版本对齐权威实现。 */
  const RS_TABLE = {
    1: { L:[19,7,1,0], M:[16,10,1,0], Q:[13,13,1,0], H:[9,17,1,0] },
    2: { L:[34,10,1,0], M:[28,16,1,0], Q:[22,22,1,0], H:[16,28,1,0] },
    3: { L:[55,15,1,0], M:[44,26,1,0], Q:[17,18,2,0], H:[13,22,2,0] },
    4: { L:[80,20,1,0], M:[32,18,2,0], Q:[24,26,2,0], H:[9,16,4,0] },
    5: { L:[108,26,1,0], M:[43,24,2,0], Q:[15,18,4,2], H:[11,22,4,2] },
    6: { L:[68,18,2,0], M:[27,16,4,0], Q:[19,24,4,0], H:[15,28,4,0] },
    7: { L:[78,20,2,0], M:[31,18,4,0], Q:[14,18,6,4], H:[13,26,5,1] },
    8: { L:[97,24,2,0], M:[38,22,4,2], Q:[18,22,6,2], H:[14,26,6,2] },
    9: { L:[116,30,2,0], M:[36,22,5,2], Q:[16,20,8,4], H:[12,24,8,4] },
    10: { L:[68,18,4,2], M:[43,26,5,1], Q:[19,24,8,2], H:[15,28,8,2] }
  };
  /* 版本 → 定位校正图案中心坐标 */
  const ALIGN = {
    1:[], 2:[6,18], 3:[6,22], 4:[6,26], 5:[6,30],
    6:[6,34], 7:[6,22,38], 8:[6,24,42], 9:[6,26,46], 10:[6,28,50]
  };
  /* 数据容量（比特）
     = (短块数据码字 × 块数 + 长块数) × 8
     长块比短块多 1 个码字，这个 +longCount 不能漏——
     只按短块长度乘块数会少算，单块的版本碰巧对得上，
     一旦出现长块（v5-Q 起）整条流就短了，二维码直接扫不出来。
     踩过的坑：v8-Q 算成 108 应该是 110、v10-H 算成 120 应该是 122。 */
  function dataCapacityBits(ver, level){
    const [shortLen, , blockCount, longCount] = RS_TABLE[ver][level];
    return (shortLen * blockCount + longCount) * 8;
  }
  /* 8 位模式下的字符计数指示符位数：版本 1-9 是 8 位，10+ 是 16 位 */
  function countBits(ver){ return ver <= 9 ? 8 : 16; }

  /* ══ ① 数据编码：字节模式（UTF-8） ══
     字节模式最通用，中文也能装（按 UTF-8 逐字节写进去）。

     这里把整条数据流**一次性**补到标称容量（终止符→对齐→0xEC/0x11 交替）。
     填充必须在切块之前完成：标准的分块就是在这条完整流上连续切，
     分成「短块在前、长块在后」若干份（见 buildCodewords）。 */
  function encodeData(text, ver, level){
    const bytes = Array.from(new TextEncoder().encode(text));
    const cap = dataCapacityBits(ver, level);
    const bits = [];
    const push = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };

    push(0b0100, 4);                       /* 模式指示符：字节模式 = 0100 */
    push(bytes.length, countBits(ver));    /* 字符数 */
    bytes.forEach(b => push(b, 8));

    if (bits.length > cap) return null;    /* 装不下 */

    /* 终止符：最多 4 个 0 */
    for (let i = 0; i < 4 && bits.length < cap; i++) bits.push(0);
    /* 补到字节边界 */
    while (bits.length % 8 !== 0) bits.push(0);
    /* 填充码字：0xEC / 0x11 交替，直到填满整条流 */
    const PAD = [0xEC, 0x11];
    let pi = 0;
    while (bits.length < cap){
      push(PAD[pi % 2], 8);
      pi++;
    }
    /* 比特流 → 码字 */
    const codewords = [];
    for (let i = 0; i < bits.length; i += 8){
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      codewords.push(b);
    }
    return codewords;
  }

  /* ══ ②③ 分块 + 纠错 + 交错 ══
     顺序是：
       ① 把整条数据流连续切成 blockCount 份：**短块在前、长块在后**
          （长块比短块多 1 个码字，长块数由 RS_TABLE 第 4 项给出）
       ② 每块独立算 Reed-Solomon 纠错码
       ③ 数据按列交错、纠错码按列交错，拼成最终码字流
     交错的意思是「先取各块第 0 个、再取各块第 1 个……」——
     这样即使局部污损也只影响每块一小部分，纠错才救得回来。 */
  function buildCodewords(dataCw, ver, level){
    const [shortLen, ecPerBlock, blockCount, longCount] = RS_TABLE[ver][level];
    const dataBlocks = [], ecBlocks = [];
    let pos = 0;
    for (let i = 0; i < blockCount; i++){
      /* 长块排在后面：块序号 >= 总数-长块数 的才是长块 */
      const len = shortLen + (i >= blockCount - longCount ? 1 : 0);
      const blk = dataCw.slice(pos, pos + len);
      pos += len;
      dataBlocks.push(blk);
      ecBlocks.push(rsEncode(Uint8Array.from(blk), ecPerBlock));
    }

    /* 交错：先按列取所有数据块的第 i 个，再按列取纠错块的第 i 个 */
    const out = [];
    const maxData = Math.max(...dataBlocks.map(b => b.length));
    for (let i = 0; i < maxData; i++){
      for (const b of dataBlocks) if (i < b.length) out.push(b[i]);
    }
    for (let i = 0; i < ecPerBlock; i++){
      for (const b of ecBlocks) if (i < b.length) out.push(b[i]);
    }
    return out;
  }

  /* ══ ④ 矩阵与功能图样 ══ */
  function makeMatrix(ver){
    const size = ver * 4 + 17;
    const m = Array.from({ length: size }, () => new Array(size).fill(null));  /* null = 空 */
    const fixed = Array.from({ length: size }, () => new Array(size).fill(false)); /* true = 功能图样，不参与掩码 */

    /* 定位图案（三个角，7×7）+ 分隔符 */
    function finder(r0, c0){
      for (let r = -1; r <= 7; r++){
        for (let c = -1; c <= 7; c++){
          const rr = r0 + r, cc = c0 + c;
          if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
          const inRing = (r === 0 || r === 6 || c === 0 || c === 6) && r >= 0 && r <= 6 && c >= 0 && c <= 6;
          const inCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          m[rr][cc] = (inRing || inCore) ? 1 : 0;
          fixed[rr][cc] = true;
        }
      }
    }
    finder(0, 0); finder(0, size - 7); finder(size - 7, 0);

    /* 时序图案：第 6 行和第 6 列交替黑白 */
    for (let i = 8; i < size - 8; i++){
      m[6][i] = (i % 2 === 0) ? 1 : 0; fixed[6][i] = true;
      m[i][6] = (i % 2 === 0) ? 1 : 0; fixed[i][6] = true;
    }

    /* 定位校正图案（5×5 同心方框）：中心不在定位图案附近才放 */
    const centers = ALIGN[ver] || [];
    for (const r of centers){
      for (const c of centers){
        /* 跳过跟三个定位图案重叠的位置 */
        const nearTL = (r <= 8 && c <= 8);
        const nearTR = (r <= 8 && c >= size - 9);
        const nearBL = (r >= size - 9 && c <= 8);
        if (nearTL || nearTR || nearBL) continue;
        for (let dr = -2; dr <= 2; dr++){
          for (let dc = -2; dc <= 2; dc++){
            const rr = r + dr, cc = c + dc;
            const on = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;   /* 外圈 + 中心实心 */
            m[rr][cc] = on ? 1 : 0;
            fixed[rr][cc] = true;
          }
        }
      }
    }

    /* 暗模块：固定黑点，帮助扫码器定位 */
    m[size - 8][8] = 1; fixed[size - 8][8] = true;

    /* 预留格式信息区（先占位，最后填真值） */
    for (let i = 0; i < 9; i++){
      if (!fixed[8][i]){ fixed[8][i] = true; }
      if (!fixed[i][8]){ fixed[i][8] = true; }
    }
    for (let i = 0; i < 8; i++){
      fixed[8][size - 1 - i] = true;
      fixed[size - 1 - i][8] = true;
    }
    /* 版本信息区（版本 ≥7 才有，18 位） */
    if (ver >= 7){
      for (let i = 0; i < 6; i++){
        for (let j = 0; j < 3; j++){
          fixed[size - 11 + j][i] = true;
          fixed[i][size - 11 + j] = true;
        }
      }
    }
    return { m, fixed, size };
  }

  /* 按「之」字形从右下往左上走，填数据位（跳过功能图样和时序列） */
  function placeData(m, fixed, size, codewords){
    const bits = [];
    codewords.forEach(cw => { for (let i = 7; i >= 0; i--) bits.push((cw >>> i) & 1); });

    let idx = 0, up = true;
    for (let col = size - 1; col > 0; col -= 2){
      if (col === 6) col--;                 /* 第 6 列是时序图案，整列跳过 */
      for (let n = 0; n < size; n++){
        const row = up ? size - 1 - n : n;
        for (let k = 0; k < 2; k++){
          const c = col - k;
          if (fixed[row][c]) continue;
          m[row][c] = idx < bits.length ? bits[idx] : 0;
          idx++;
        }
      }
      up = !up;
    }
  }

  /* ══ ⑤ 掩码 ══
     8 种掩码按位运算翻转数据区，选罚分最低的那个。 */
  const MASK_FN = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (r, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => (r * c) % 2 + (r * c) % 3 === 0,
    (r, c) => ((r * c) % 2 + (r * c) % 3) % 2 === 0,
    (r, c) => ((r + c) % 2 + (r * c) % 3) % 2 === 0
  ];
  function applyMask(base, fixed, size, maskId){
    const m = base.map(row => row.slice());
    const fn = MASK_FN[maskId];
    for (let r = 0; r < size; r++){
      for (let c = 0; c < size; c++){
        if (!fixed[r][c] && fn(r, c)) m[r][c] ^= 1;
      }
    }
    return m;
  }

  /* ══ ⑥ 格式信息：纠错等级 + 掩码号 ══
     BCH(15,5) 编码后异或固定掩码 101010000010010。 */
  const EC_BITS = { L: 0b01, M: 0b00, Q: 0b11, H: 0b10 };
  function formatBits(level, maskId){
    const data = (EC_BITS[level] << 3) | maskId;
    let v = data << 10;
    /* BCH 生成多项式 0b10100110111 */
    for (let i = 14; i >= 10; i--){
      if ((v >>> i) & 1) v ^= 0b10100110111 << (i - 10);
    }
    return ((data << 10) | v) ^ 0b101010000010010;
  }
  function placeFormat(m, size, level, maskId){
    const bits = formatBits(level, maskId);
    const bit = i => (bits >>> i) & 1;
    /* 格式信息一共 15 位，拆成两段，各放两份（冗余，坏了也能读）。
       注意方向：规范里 bit0 是「最低位」，
         · 列 8 的纵向段：bit0 在 (0,8) 往上排
         · 行 8 的横向段：bit0 在 (8,0) 往右排
       这里容易把行列写反——当初就是写反了才扫不出来，
       靠跟 qrcode 库逐格对比才定位到（差异恰好 4 格）。 */
    /* 第一段：列 8（纵向），bit0→bit8 从上往下 */
    for (let i = 0; i <= 5; i++) m[i][8] = bit(i);
    m[7][8] = bit(6);
    m[8][8] = bit(7);
    m[8][7] = bit(8);
    /* 第二段：行 8（横向），bit9→bit14 从右往左接在 (8,7) 之后 */
    for (let i = 9; i <= 14; i++) m[8][14 - i] = bit(i);
    /* 右上副本：行 8 最右 8 格，bit0 在最右 */
    for (let i = 0; i <= 7; i++) m[8][size - 1 - i] = bit(i);
    /* 左下副本：列 8 最下 7 格 */
    for (let i = 8; i <= 14; i++) m[size - 15 + i][8] = bit(i);
  }
  /* 版本信息（版本 ≥7）：18 位，BCH(18,6) */
  function versionBits(ver){
    let v = ver << 12;
    for (let i = 17; i >= 12; i--){
      if ((v >>> i) & 1) v ^= 0b1111100100101 << (i - 12);
    }
    return (ver << 12) | v;
  }
  function placeVersion(m, size, ver){
    if (ver < 7) return;
    const bits = versionBits(ver);
    for (let i = 0; i < 18; i++){
      const b = (bits >>> i) & 1;
      const r = Math.floor(i / 3), c = i % 3;
      m[size - 11 + c][r] = b;
      m[r][size - 11 + c] = b;
    }
  }

  /* ══ 罚分规则（标准里 4 条，用于选最优掩码） ══ */
  function penalty(m, size){
    let p = 0;
    /* 规则 1：同色连续 5 个以上，每多一个 +1（行和列都算） */
    for (let i = 0; i < size; i++){
      let runR = 1, runC = 1;
      for (let j = 1; j < size; j++){
        if (m[i][j] === m[i][j - 1]) runR++; else { if (runR >= 5) p += runR - 2; runR = 1; }
        if (m[j][i] === m[j - 1][i]) runC++; else { if (runC >= 5) p += runC - 2; runC = 1; }
      }
      if (runR >= 5) p += runR - 2;
      if (runC >= 5) p += runC - 2;
    }
    /* 规则 2：2×2 同色方块，每个 +3 */
    for (let r = 0; r < size - 1; r++){
      for (let c = 0; c < size - 1; c++){
        const v = m[r][c];
        if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) p += 3;
      }
    }
    /* 规则 3：出现 1:1:3:1:1 的类定位图案，每个 +40 */
    const pat1 = [1,0,1,1,1,0,1,0,0,0,0];
    const pat2 = [0,0,0,0,1,0,1,1,1,0,1];
    const matchAt = (get, i, pat) => {
      for (let k = 0; k < 11; k++) if (get(i + k) !== pat[k]) return false;
      return true;
    };
    for (let i = 0; i < size; i++){
      for (let j = 0; j + 11 <= size; j++){
        const rowGet = k => m[i][k];
        const colGet = k => m[k][i];
        if (matchAt(rowGet, j, pat1) || matchAt(rowGet, j, pat2)) p += 40;
        if (matchAt(colGet, j, pat1) || matchAt(colGet, j, pat2)) p += 40;
      }
    }
    /* 规则 4：黑白比例偏离 50% 越多分越高 */
    let dark = 0;
    for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) if (m[r][c] === 1) dark++;
    const ratio = dark * 100 / (size * size);
    p += Math.floor(Math.abs(ratio - 50) / 5) * 10;
    return p;
  }

  /* ══ 主流程：文本 → 矩阵 ══ */
  function encode(text, level){
    if (!text) return { error: '内容为空' };
    const bytes = new TextEncoder().encode(text);
    /* 自动挑最小能装下的版本 */
    let ver = 0, dataCw = null;
    for (let v = 1; v <= 10; v++){
      const d = encodeData(text, v, level);
      if (d){ ver = v; dataCw = d; break; }
    }
    if (!ver){
      /* 容量不够：算一下版本 10 在各个等级下的上限，给个明确提示 */
      const maxBytes = Math.floor((dataCapacityBits(10, level) - 4 - countBits(10)) / 8);
      return { error: '内容太长了，' + level + ' 级最多装 ' + maxBytes + ' 字节（UTF-8），现在有 ' + bytes.length + ' 字节。\n换个短一点的内容，或者把纠错等级降到 L 再试。' };
    }

    const { m, fixed, size } = makeMatrix(ver);
    const cw = buildCodewords(dataCw, ver, level);
    placeData(m, fixed, size, cw);

    /* 8 种掩码逐一试，挑罚分最低的 */
    let best = null, bestScore = Infinity, bestId = 0;
    for (let id = 0; id < 8; id++){
      const cand = applyMask(m, fixed, size, id);
      placeFormat(cand, size, level, id);
      placeVersion(cand, size, ver);
      const score = penalty(cand, size);
      if (score < bestScore){ bestScore = score; best = cand; bestId = id; }
    }
    return { matrix: best, size, version: ver, mask: bestId };
  }

  /* ══ 画到 canvas ══ */
  const MARGIN_MODULES = 4;              /* 标准要求至少 4 模块留白 */
  function draw(res, withMargin){
    if (!res || !res.matrix) return;
    const { matrix, size } = res;
    const quiet = withMargin ? MARGIN_MODULES : 0;
    const total = size + quiet * 2;
    /* 每模块取整数像素，避免边缘发虚导致扫不出来 */
    const scale = Math.max(2, Math.floor(640 / total));
    const px = total * scale;
    canvas.width = px;
    canvas.height = px;
    canvas.style.width = Math.min(px, 320) + 'px';
    canvas.style.height = 'auto';

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, px, px);
    ctx.fillStyle = '#000000';
    for (let r = 0; r < size; r++){
      for (let c = 0; c < size; c++){
        if (matrix[r][c] === 1){
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
  }

  let lastRes = null;
  function generate(){
    const text = input.value;
    if (!text.trim()){
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      meta.textContent = '还没生成';
      meta.classList.remove('warn');
      lastRes = null;
      return;
    }
    const level = $('#qrLevel').value;
    const res = encode(text, level);
    if (res.error){
      lastRes = null;
      meta.textContent = res.error;
      meta.classList.add('warn');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
      return;
    }
    lastRes = res;
    draw(res, $('#qrMargin').checked);
    const bytes = new TextEncoder().encode(text).length;
    meta.classList.remove('warn');
    meta.textContent = '版本 ' + res.version + ' · 纠错 ' + level + ' · ' +
      res.size + '×' + res.size + ' · 掩码 ' + res.mask + ' · ' + bytes + ' 字节';
  }

  /* 输入变化 debounce 400ms，别每敲一个字就重算一遍矩阵 */
  let qrTimer = null;
  input.addEventListener('input', () => {
    clearTimeout(qrTimer);
    qrTimer = setTimeout(generate, 400);
  });
  $('#qrLevel').addEventListener('change', generate);
  $('#qrMargin').addEventListener('change', generate);
  $('#qrGen').addEventListener('click', () => { generate(); if (lastRes) toast('生成好了'); });
  $('#qrExample').addEventListener('click', () => {
    input.value = 'https://github.com/lintiance078';
    generate();
  });
  $('#qrClear').addEventListener('click', () => {
    input.value = '';
    generate();
    toast('已清空');
  });

  /* 下载 PNG：本地画的 canvas 没有跨域污染，toDataURL 可以直接用 */
  $('#qrDownload').addEventListener('click', () => {
    if (!lastRes){ toast('先生成一个二维码'); return; }
    try{
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = 'qrcode-' + Date.now() + '.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      toast('已下载 PNG');
    }catch(e){ toast('下载失败：' + e.message); }
  });
  $('#qrCopyImg').addEventListener('click', () => {
    if (!lastRes){ toast('先生成一个二维码'); return; }
    if (!navigator.clipboard || !window.ClipboardItem){
      toast('这个浏览器不支持复制图片，用「下载 PNG」吧');
      return;
    }
    canvas.toBlob(blob => {
      if (!blob){ toast('取图片失败'); return; }
      navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
        .then(() => toast('图片已复制，可以直接粘贴'))
        .catch(() => toast('复制图片失败，用「下载 PNG」吧'));
    }, 'image/png');
  });

  generate();
})();

/* ═══════════ 启动：先探后端，再决定文章从哪来 ═══════════
 * 顺序很讲究：必须等 probeBackend() 有结果，renderBlogList 才知道该
 * 按访客还是管理员来渲染。所以这里整段是异步的，不能提前渲染。
 */
(async function boot(){
  /* /post/<id> 服务端直出的正文块：正式界面接管后移除，避免看到两份 */
  const ssrEl = document.getElementById('ssrArticle');
  if (ssrEl) ssrEl.remove();
  const ssrCss = document.getElementById('ssrCss');
  if (ssrCss) ssrCss.remove();

  await probeBackend();

  /* 线上模式：先用上次的缓存把页面填上（弱网下不用干等接口），
     再并行拉最新资料和文章，回来了再覆盖刷新。 */
  if (MODE.online){
    try{
      const cp = JSON.parse(localStorage.getItem('cache.profile') || 'null');
      if (cp && typeof cp === 'object'){
        if (cp.name) profileStore.name = cp.name;
        if (cp.about) profileStore.about = cp.about;
        if (cp.slogan) profileStore.slogan = cp.slogan;
      }
      const cps = JSON.parse(localStorage.getItem('cache.posts') || 'null');
      if (cps && Array.isArray(cps.posts)){
        posts = cps.posts;
        renderBlogList();
        renderStats();
      }
    }catch(e){ /* 缓存坏了就当没有 */ }
  }

  /* 拉网站资料（站名/简介/标语）：成功就更新并缓存 */
  async function refreshProfileOnline(){
    try{
      const r = await fetch('/api/profile', { headers: { 'Accept': 'application/json' } });
      if (r.ok){
        const data = await r.json();
        if (data && data.ok && data.profile){
          const p = data.profile;
          if (p.name) profileStore.name = p.name;
          if (p.about) profileStore.about = p.about;
          if (p.slogan) profileStore.slogan = p.slogan;
          store.set(PROFILE_KEY, profileStore);
          try{ localStorage.setItem('cache.profile', JSON.stringify({
            name: profileStore.name || '', about: profileStore.about || '',
            slogan: profileStore.slogan || '' })); }catch(_){}
        }
      }
    }catch(e){ /* 拉不到就用本地存档，不阻塞启动 */ }
  }

  if (MODE.online){
    /* 有 token 但可能过期了，reloadPosts 里会验一次，401 自动退回访客 */
    if (adminToken) setAdmin(true);
    await Promise.all([refreshProfileOnline(), reloadPosts(), refreshVisits()]);
    if (!isAdminUser) setAdmin(false);
  } else {
    /* 本地模式：没有登录这回事，直接放开写权限，体验跟以前一样 */
    document.body.classList.add('is-admin');
    setAdmin(true);
    /* 没有后端就用本机计数兜底，标签也会显示「本机访问」 */
    visitCount = bumpVisit();
    renderStats();
    renderFoot();
    /* 本地模式把老的 posts 也当作"线上"展示，草稿箱两块都能用 */
  }

  renderBlogList();
  renderStats();
  renderDrafts();

  /* 从分享链接进来：?post=<id> 直接打开那篇文章；?tab=<标签页> 直接落在那页。
     要等 posts 加载完才能查，所以必须放在 renderBlogList() 之后。
     post 找不到（或对方是访客、这篇没发布）就回博客列表，别让人对着空白发呆。 */
  let opened = false;
  try{
    const qs = new URLSearchParams(location.search);
    const pid = postIdFromLocation();
    const tab = qs.get('tab');
    if (pid){
      const hit = posts.find(x => x.id === pid);
      if (hit){
        switchTab('blog');
        openPost(pid, { noPush: true });
        opened = true;
      }else{
        switchTab('blog');
        toast(MODE.online && !isAdminUser
          ? '这篇文章不存在，或者作者还没公开'
          : '找不到这篇文章，可能已被删除');
        opened = true;   /* 停在博客列表页，也算处理过了 */
      }
    }else if (tab && TABS.includes(tab) && tab !== 'drafts'){
      switchTab(tab);
      opened = true;
    }
  }catch(e){ /* 老浏览器没有 URLSearchParams 就安静跳过 */ }

  /* 回到上次看的标签页；但草稿箱这种管理页不做自动恢复，免得别人进来看到 */
  if (!opened){
    const last = store.get('tab', 'home');
    if (last && last !== 'drafts') switchTab(last);
  }
})();

/* ═══════════ 弹窗焦点管理（P2 无障碍） ═══════════
   打开时把焦点送进弹窗、Tab 在弹窗内循环；关闭后焦点回到打开前的位置 */
(function modalA11y(){
  const SEL = '#fxMask, #settingsDrawer, #profileMask, #shMask, #copyMask, #cmdkMask';
  const last = new WeakMap();
  let cur = null;
  const isOpen = el => el.classList.contains('open');
  const focusables = el => [...el.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])')]
    .filter(x => x.offsetParent !== null);
  function onOpen(el){
    if (cur === el) return;
    last.set(el, document.activeElement);
    cur = el;
    setTimeout(() => {
      if (!isOpen(el) || cur !== el) return;
      if (el.contains(document.activeElement)) return;
      const f = focusables(el);
      if (f.length) f[0].focus();
    }, 80);
  }
  function onClose(el){
    if (cur !== el) return;
    cur = null;
    const prev = last.get(el);
    if (prev && document.contains(prev) && prev.focus){ try{ prev.focus(); }catch(e){} }
  }
  try{
    const obs = new MutationObserver(muts => {
      for (const m of muts){
        const el = m.target;
        if (isOpen(el)) onOpen(el); else if (cur === el) onClose(el);
      }
    });
    document.querySelectorAll(SEL).forEach(el => obs.observe(el, { attributes: true, attributeFilter: ['class'] }));
  }catch(e){}
  document.addEventListener('keydown', e => {
    if (!cur || e.key !== 'Tab' || !isOpen(cur)) return;
    const f = focusables(cur);
    if (!f.length) return;
    const first = f[0], lastEl = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first){ e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && document.activeElement === lastEl){ e.preventDefault(); first.focus(); }
  });
})();
