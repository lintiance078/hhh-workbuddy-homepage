(function () {
            'use strict';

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
            ].forEach(id => { el[id] = document.getElementById(id); });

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
                document.body.dataset.theme = theme;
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
