// ================================================================
//  SVG ICON HELPERS
// ================================================================
const ICONS = {
  check: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  sun: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
  edit: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
  target: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  // Stat icons
  clipboard: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/></svg>',
  pin: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  zap: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>',
  book: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>',
  party: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5.8 11.3L2 22l10.7-3.79"/><path d="M4 3h.01"/><path d="M22 8h.01"/><path d="M15 2h.01"/><path d="M22 20h.01"/><path d="M22 2l-2.24.75a2.9 2.9 0 00-1.96 3.12v0c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10"/><path d="M22 13l-3.26-1.09a2.97 2.97 0 00-3.58 1.47l-.37.7"/></svg>',
  // OKR icons per type
  okr_target: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  okr_rocket: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 3 0 3 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-3 0-3"/></svg>',
  okr_bulb: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0018 8 6 6 0 006 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 018.91 14"/></svg>',
  okr_chart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
  okr_star: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  okr_trophy: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 010-5H6"/><path d="M18 9h1.5a2.5 2.5 0 000-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22"/><path d="M18 2H6v7a6 6 0 0012 0V2z"/></svg>',
};

const OKR_ICONS_KEYS = ['okr_target','okr_rocket','okr_bulb','okr_chart','okr_star','okr_trophy'];

// ================================================================
//  SUPABASE CONFIG
//  ⚠️  SECURITY NOTE: The anon key below is safe for client-side use
//  (Row Level Security must be enabled in Supabase dashboard).
//  For production, consider using environment variables via a build step.
// ================================================================
const SUPABASE_URL = 'https://guplutkrbjsauqijdiia.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd1cGx1dGtyYmpzYXVxaWpkaWlhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI4NTc4ODksImV4cCI6MjEwODQzMzg4OX0.xblXTlJGSD-7L0rBgWtSc94sAcCVnXh-D4plhm6Y8Ec';
let supa = null;
let currentUser = null;
let saveTimer = null;
let localSaveTimer = null;

try {
  supa = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
} catch(e) {
  console.warn('Supabase init failed:', e);
  // Defer toast — DOM may not be ready yet
  setTimeout(() => {
    if (typeof showToast === 'function') showToast('云端同步服务初始化失败，数据将仅保存在本地', 'warning', 5000);
  }, 2000);
}

// ================================================================
//  DATA LAYER
// ================================================================
const STORAGE_KEY = 'tasknote_data';
const DATA_VERSION = 3; // v3: 热力图改为由 todos 实时派生

function getDefaultData() {
  return { version: DATA_VERSION, todos: [], okrs: [], notes: [], categories: [], nextId: 1 };
}

function calcNextId(d) {
  let max = 0;
  const scan = arr => {
    if (!Array.isArray(arr)) return;
    arr.forEach(item => {
      if (!item || typeof item !== 'object') return;
      if (Number.isFinite(item.id) && item.id > max) max = item.id;
      if (Array.isArray(item.krs)) scan(item.krs);
    });
  };
  scan(d.todos); scan(d.okrs); scan(d.notes); scan(d.categories);
  return max + 1;
}

/**
 * Migrate data to current DATA_VERSION.
 * Each case upgrades from version N to N+1.
 */
function migrateData(d) {
  if (!d || typeof d !== 'object' || Array.isArray(d)) return getDefaultData();
  const v = d.version || 1;

  // 防御损坏或缺字段的导入文件/旧云端数据
  if (!Array.isArray(d.todos)) d.todos = [];
  if (!Array.isArray(d.okrs)) d.okrs = [];
  if (!Array.isArray(d.notes)) d.notes = [];
  if (!Array.isArray(d.categories)) d.categories = [];

  // v1 → v2: add flag to todos, ensure note fields, add categories
  if (v < 2) {
    d.notes.forEach(n => {
      if (!n || typeof n !== 'object') return;
      if (n.pinned === undefined) n.pinned = false;
      if (n.starred === undefined) n.starred = false;
      if (n.categoryId === undefined) n.categoryId = null;
      if (!Array.isArray(n.tags)) n.tags = [];
    });
    d.todos.forEach(t => {
      if (!t || typeof t !== 'object') return;
      if (t.flag === undefined) {
        if (t.urgent && t.important) t.flag = 1;
        else if (t.urgent || t.important) t.flag = 2;
        else if (t.priority === 'high') t.flag = 1;
        else if (t.priority === 'medium') t.flag = 2;
        else t.flag = 4;
      }
    });
  }

  // v2 → v3: 移除独立热力图计数器，历史值由 todos 重新派生，避免新旧口径混算
  if (v < 3) {
    delete d.heatmap;
  }

  // 统一补齐关键字段，避免导入/旧云端数据缺字段导致渲染报错
  d.todos.forEach(t => {
    if (!t || typeof t !== 'object') return;
    if (typeof t.text !== 'string') t.text = String(t.text ?? '');
    if (typeof t.date !== 'string' || !t.date) t.date = today();
    if (!Number.isFinite(t.id)) t.id = 0; // 无效 id 会被下方 nextId 修正后重新分配前仍可显示
    t.flag = t.flag || 4;
    t.done = !!t.done;
    // 用时统一存为分钟（0 < duration <= 1440，即单日上限 24 小时）；缺失/非法一律置空
    if (t.duration == null || t.duration === '') t.duration = null;
    else {
      const dm = Math.round(Number(t.duration));
      t.duration = Number.isFinite(dm) && dm > 0 ? Math.min(dm, 1440) : null;
    }
    // 兼容旧数据：时间统一成 HH:MM:SS
    if (t.time != null && typeof t.time !== 'string') t.time = null;
    if (typeof t.time === 'string' && /^\d{1,2}:\d{2}$/.test(t.time)) t.time = t.time.padStart(5, '0') + ':00';
    if (typeof t.time === 'string' && !/^\d{2}:\d{2}:\d{2}$/.test(t.time)) t.time = null;
  });
  d.notes.forEach(n => {
    if (!n || typeof n !== 'object') return;
    if (typeof n.title !== 'string') n.title = '无标题笔记';
    if (typeof n.content !== 'string') n.content = '';
    if (!Array.isArray(n.tags)) n.tags = [];
    if (!n.updatedAt) n.updatedAt = n.createdAt || new Date().toISOString();
    if (!n.createdAt) n.createdAt = n.updatedAt;
  });

  // 保证 nextId 不会与已有记录冲突（导入的旧备份可能缺失或偏小）
  const nextByData = calcNextId(d);
  let nextId = Math.max(Number.isFinite(d.nextId) ? d.nextId : 1, nextByData);
  // 修正缺失/非法 id，避免同一文件里重复 id 导致操作错乱
  const seen = new Set();
  const fixId = item => { if (!item || typeof item !== 'object') return; if (!Number.isFinite(item.id) || item.id <= 0 || seen.has(item.id)) { item.id = nextId++; } seen.add(item.id); };
  d.todos.forEach(fixId); d.okrs.forEach(fixId); d.notes.forEach(fixId); d.categories.forEach(fixId);
  d.nextId = nextId;
  d.version = DATA_VERSION;
  return d;
}

function loadData() {
  try {
    const r = localStorage.getItem(STORAGE_KEY);
    if (r) {
      const d = JSON.parse(r);
      return migrateData(d);
    }
  } catch(e) {
    console.error('Failed to load local data:', e);
    if (typeof showToast === 'function') showToast('本地数据读取失败，已重置为默认数据', 'error', 5000);
  }
  return getDefaultData();
}

function writeLocalNow() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    localStorage.setItem('tasknote_last_save', Date.now().toString());
    return true;
  } catch(e) {
    console.error('Local save failed:', e);
    if (typeof showToast === 'function') showToast('本地保存失败，请检查浏览器存储空间', 'error', 5000);
    return false;
  }
}

// 只把“尚未落盘的防抖写入”立即执行；没有待写内容时不改动保存时间戳
function flushLocal() {
  if (!localSaveTimer) return false;
  clearTimeout(localSaveTimer);
  localSaveTimer = null;
  return writeLocalNow();
}

function saveData() {
  // Debounce localStorage writes to avoid excessive I/O on every keystroke
  clearTimeout(localSaveTimer);
  localSaveTimer = setTimeout(() => {
    localSaveTimer = null;
    writeLocalNow();
  }, 300);

  // 已登录：标记本地有未同步改动，防抖上传云端
  if (currentUser && supa) scheduleCloudPush();
}

async function pushToCloud() {
  if (!supa || !currentUser) return false;
  const { error } = await supa.from('user_data').upsert({
    user_id: currentUser.id,
    data: data,
    updated_at: new Date().toISOString()
  });
  // supabase-js 查询失败通常是 resolve({ error }) 而不是 reject，必须显式检查
  if (error) throw error;
  return true;
}

let cloudDirty = false;     // 本地有改动尚未确认写入云端
let syncInFlight = false;   // 云端写入进行中
let pushQueued = false;     // 写入期间又有新改动
let authSyncing = false;    // 登录后的合并同步进行中

function scheduleCloudPush(delay = 800) {
  if (!currentUser || !supa) return;
  cloudDirty = true;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    pushCloudNow();
  }, delay);
  updateSyncIndicator('syncing');
}

async function pushCloudNow() {
  if (!currentUser || !supa) return false;
  clearTimeout(saveTimer);
  saveTimer = null;
  if (authSyncing) { scheduleCloudPush(300); return false; }
  if (syncInFlight) { pushQueued = true; return false; }
  syncInFlight = true;
  try {
    await pushToCloud();
    cloudDirty = false;
    updateSyncIndicator('synced');
    return true;
  } catch(e) {
    console.warn('Cloud save failed:', e);
    cloudDirty = true;
    updateSyncIndicator('error');
    showToast('云端同步失败，数据已保存到本地', 'error');
    return false;
  } finally {
    syncInFlight = false;
    if (pushQueued) {
      pushQueued = false;
      if (cloudDirty && currentUser) scheduleCloudPush(300);
    }
  }
}

let data = loadData();
function genId() { return data.nextId++; }

// ================================================================
//  AUTH
// ================================================================
let authMode = 'login';
let authLastFocus = null;
let lastAuthUserId = null;

async function syncLocalToCloud() {
  if (!supa || !currentUser) return null;
  // 若有尚未落盘的防抖写入，先同步落盘，保证下面的本地时间戳是最新的
  flushLocal();
  try {
    const { data: row, error } = await supa.from('user_data')
      .select('data, updated_at').eq('user_id', currentUser.id).single();

    if (error && error.code !== 'PGRST116') throw error;

    const localTime = parseInt(localStorage.getItem('tasknote_last_save') || '0', 10);

    if (!row || !row.data) {
      // 云端还没有数据：上传本地
      await pushToCloud();
      cloudDirty = false;
      return { data, source: 'local' };
    }

    const cloudData = migrateData(row.data);
    const cloudTime = row.updated_at ? new Date(row.updated_at).getTime() : 0;
    // 查询期间如果用户又有新输入（本地防抖计时器被重新挂起），不能用云端结果覆盖
    const editedDuringFetch = !!localSaveTimer;

    // 云端更新（或本地从未保存过）：采用云端并立即写回本地，避免刷新后重复覆盖
    if ((cloudTime > localTime || localTime === 0) && !editedDuringFetch) {
      data = cloudData;
      writeLocalNow();
      cloudDirty = false;
      return { data, source: 'cloud' };
    }

    // 本地不早于云端：以本地为准上传
    await pushToCloud();
    cloudDirty = false;
    return { data, source: 'local' };
  } catch(e) {
    console.warn('Sync failed:', e);
    cloudDirty = true;
    showToast('数据同步失败，请稍后重试', 'error');
    return null;
  }
}

function showAuthModal() {
  authLastFocus = document.activeElement;
  document.getElementById('auth-overlay').classList.add('show');
  setTimeout(() => document.getElementById('auth-email').focus(), 100);
}

function hideAuthModal() {
  document.getElementById('auth-overlay').classList.remove('show');
  clearAuthMessage();
  if (authLastFocus && typeof authLastFocus.focus === 'function') authLastFocus.focus();
  authLastFocus = null;
}

function setAuthMessage(msg, isSuccess = false) {
  const errEl = document.getElementById('auth-error');
  errEl.textContent = msg;
  errEl.classList.toggle('success', isSuccess);
  errEl.classList.add('show');
}

function clearAuthMessage() {
  const errEl = document.getElementById('auth-error');
  errEl.classList.remove('show', 'success');
  errEl.textContent = '';
}

function switchAuthTab(mode) {
authMode = mode;
const isLogin = mode === 'login';
const loginTab = document.getElementById('auth-tab-login');
const registerTab = document.getElementById('auth-tab-register');
loginTab.classList.toggle('active', isLogin);
loginTab.setAttribute('aria-selected', isLogin ? 'true' : 'false');
registerTab.classList.toggle('active', !isLogin);
registerTab.setAttribute('aria-selected', !isLogin ? 'true' : 'false');
document.getElementById('auth-title').textContent = isLogin ? '登录' : '注册';
document.getElementById('auth-subtitle').textContent = isLogin ? '登录后数据将在所有设备间同步' : '注册新账号，开启云端同步';
document.getElementById('auth-confirm-field').classList.toggle('open', !isLogin);
document.getElementById('auth-submit').textContent = isLogin ? '登录' : '注册';
clearAuthMessage();
}

async function handleAuth() {
  const email = document.getElementById('auth-email').value.trim();
  const password = document.getElementById('auth-password').value;
  const btn = document.getElementById('auth-submit');

  if (!email || !password) { setAuthMessage('请填写邮箱和密码'); return; }
  if (password.length < 8) { setAuthMessage('密码至少 8 位'); return; }

  if (authMode === 'register') {
    const confirm = document.getElementById('auth-confirm').value;
    if (password !== confirm) { setAuthMessage('两次密码不一致'); return; }
  }

  btn.disabled = true; btn.textContent = '处理中…';
  clearAuthMessage();

  try {
    let result;
    if (authMode === 'login') {
      result = await supa.auth.signInWithPassword({ email, password });
    } else {
      result = await supa.auth.signUp({ email, password });
      if (result.data.user && !result.data.session) {
        setAuthMessage('注册成功！请检查邮箱验证后登录。', true);
        btn.disabled = false; btn.textContent = '注册';
        return;
      }
    }
    if (result.error) throw result.error;
    hideAuthModal();
  } catch(e) {
    setAuthMessage(e.message || '操作失败');
  }
  btn.disabled = false; btn.textContent = authMode === 'login' ? '登录' : '注册';
}

async function handleLogout() {
  if (!confirm('确认登出？登出后数据将保存在本地。')) return;
  flushLocal();
  // 尽量把最后改动推到云端；失败也不阻塞登出（本地已落盘）
  if (cloudDirty && currentUser) await pushCloudNow();
  await supa.auth.signOut();
}

function updateSidebarUser() {
  const el = document.getElementById('sidebar-user');
  if (currentUser) {
    const email = currentUser.email || '';
    const name = email.split('@')[0] || '用户';
    const initial = name.charAt(0).toUpperCase();
    el.innerHTML = `
      <div class="sidebar-user-avatar">${escHtml(initial)}</div>
      <div class="sidebar-user-info">
        <div class="sidebar-user-name">${escHtml(name)}</div>
        <div class="sidebar-user-email">${escHtml(email)}</div>
      </div>
      <button class="btn btn-sm btn-ghost" onclick="handleLogout()" title="登出" aria-label="登出" style="color:var(--text-tertiary);padding:4px 8px">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
      </button>`;
  } else {
    el.innerHTML = '<button class="sidebar-login-btn" onclick="showAuthModal()">登录 / 注册</button>';
  }
}

// 登录后的合并同步：独立于 auth 回调执行，避免阻塞事件派发；防重入
async function runAuthSync({ announce = false } = {}) {
  if (!supa || !currentUser || authSyncing) return;
  const uid = currentUser.id;
  authSyncing = true;
  updateSyncIndicator('syncing');
  if (announce) showToast('登录成功，正在同步数据…', 'info');
  try {
    const result = await syncLocalToCloud();
    if (!currentUser || currentUser.id !== uid) return; // 同步期间已登出/切换账号
    if (result) {
      data = result.data;
      refreshCurrentPage();
      if (announce) {
        showToast(result.source === 'cloud' ? '已同步：已采用云端较新的数据' : '数据同步完成', 'success');
      }
    }
  } finally {
    authSyncing = false;
    updateSyncIndicator(!currentUser ? 'idle' : cloudDirty ? 'error' : 'synced');
  }
}

// 仅负责同步更新用户状态；网络同步放到微/宏任务里执行
async function onAuthChange(event, session) {
  const prevUserId = lastAuthUserId;
  currentUser = session?.user || null;
  const userId = currentUser ? currentUser.id : null;
  lastAuthUserId = userId;
  updateSidebarUser();

  if (!supa) return;

  if (currentUser) {
    if (userId !== prevUserId) {
      // INITIAL_SESSION 静默合并，不提示“登录成功”；仅主动登录（SIGNED_IN）提示
      await runAuthSync({ announce: event === 'SIGNED_IN' });
    }
  } else {
    updateSyncIndicator('idle');
    if (prevUserId) {
      flushLocal();
      data = loadData();
      refreshCurrentPage();
      showToast('已退出登录', 'info');
    }
  }
}

// Close auth modal on overlay click / Esc / Tab trap
document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('auth-overlay');
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) hideAuthModal();
  });
  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); hideAuthModal(); return; }
    if (e.key !== 'Tab') return;
    const focusables = Array.from(overlay.querySelectorAll(
      'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
    )).filter(el => el.offsetParent !== null && !el.closest('#auth-confirm-field:not(.open)'));
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  document.getElementById('auth-password').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing && authMode === 'login') handleAuth();
  });
  document.getElementById('auth-confirm').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing) handleAuth();
  });
  // 同步失败时点击指示器手动重试
  const syncEl = document.getElementById('sync-indicator');
  if (syncEl) syncEl.addEventListener('click', () => {
    if (!currentUser || authSyncing) return;
    if (cloudDirty || syncEl.classList.contains('error')) runAuthSync({ announce: false });
  });

  // 编辑待办弹窗：点击遮罩 / Esc 关闭，Tab 焦点陷阱，回车保存
  const editOverlay = document.getElementById('edit-overlay');
  if (editOverlay) {
    editOverlay.addEventListener('click', (e) => {
      if (e.target === editOverlay) closeEditTodo();
    });
    editOverlay.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { e.preventDefault(); closeEditTodo(); return; }
      if (e.key !== 'Tab') return;
      const focusables = Array.from(editOverlay.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), select:not([disabled])'
      )).filter(el => el.offsetParent !== null);
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    document.getElementById('edit-text').addEventListener('keydown', (e) => {
      if (isSubmitEnter(e)) { e.preventDefault(); saveEditedTodo(); }
    });
    document.getElementById('edit-date').addEventListener('keydown', (e) => {
      if (isSubmitEnter(e)) { e.preventDefault(); saveEditedTodo(); }
    });
  }
});

// ================================================================
//  SIDEBAR TOGGLE (mobile)
// ================================================================
function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const ov = document.getElementById('sidebar-overlay');
  sb.classList.toggle('open');
  ov.classList.toggle('show');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('show');
}

// ================================================================
//  TOAST SYSTEM
// ================================================================
function showToast(message, type = 'info', duration = 3000) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  const icons = {
    success: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
    error: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
    info: '<svg class="toast-icon" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
  };
  toast.innerHTML = icons[type] || icons.info;
  const msgSpan = document.createElement('span');
  msgSpan.textContent = message;
  toast.appendChild(msgSpan);
  container.appendChild(toast);
  requestAnimationFrame(() => { requestAnimationFrame(() => { toast.classList.add('show'); }); });
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, duration);
}

// ================================================================
//  SYNC INDICATOR
// ================================================================
function updateSyncIndicator(state) {
  const el = document.getElementById('sync-indicator');
  if (!el) return;
  if (!currentUser) {
    el.style.display = 'none';
    el.classList.remove('syncing', 'error');
    return;
  }
  el.style.display = 'inline-flex';
  el.classList.toggle('syncing', state === 'syncing');
  el.classList.toggle('error', state === 'error');
  document.getElementById('sync-text').textContent =
    state === 'syncing' ? '同步中…' : state === 'error' ? '同步失败，点击重试' : '已同步';
}

// ================================================================
//  UTILS
// ================================================================
function formatDate(d) {
  const dt = new Date(d);
  return `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}-${String(dt.getDate()).padStart(2,'0')}`;
}
function today() { return formatDate(new Date()); }

// 回车提交时排除输入法合成状态（中文选词回车不应触发提交）
function isSubmitEnter(e) {
  return !!e && e.key === 'Enter' && !e.isComposing && e.keyCode !== 229;
}

const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
function escHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ESC_MAP[c]);
}

// 热力图单一事实源：由 todos 实时派生，不再维护独立计数器
function getHeatmapCounts() {
  const map = {};
  data.todos.forEach(t => {
    if (t && t.done && t.date) map[t.date] = (map[t.date] || 0) + 1;
  });
  return map;
}

// ================================================================
//  NAVIGATION
// ================================================================
const pageTitles = {
  dashboard: ['仪表盘', '全局概览你的任务与目标'],
  todo: ['待办事项', '高效管理你的每一项任务'],
  calendar: ['日历视图', '以日历形式查看任务分布'],
  heatmap: ['人生热力图', '记录你每一天的努力'],
  okr: ['OKR 目标', '年/季/月/周目标管理与追踪'],
  knowledge: ['知识库', '沉淀你的知识与想法'],
  settings: ['数据管理', '导入导出与系统设置']
};

function switchPage(page) {
document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
document.querySelectorAll('.nav-item').forEach(n => {
  n.classList.remove('active');
  n.setAttribute('aria-selected', 'false');
});
const pageEl = document.getElementById('page-' + page);
pageEl.classList.add('active');
const navItem = document.querySelector(`.nav-item[data-page="${page}"]`);
navItem.classList.add('active');
navItem.setAttribute('aria-selected', 'true');
const [title, sub] = pageTitles[page] || ['', ''];
document.getElementById('topbar-title').textContent = title;
document.getElementById('topbar-subtitle').textContent = sub;
if (page === 'dashboard') renderDashboard();
if (page === 'todo') renderTodos();
if (page === 'calendar') renderCalendar();
if (page === 'heatmap') renderHeatmap();
if (page === 'okr') renderOkrs();
if (page === 'knowledge') renderNotes();
// Close sidebar on mobile
if (window.innerWidth <= 768) closeSidebar();
// Scroll content to top
document.querySelector('.content').scrollTop = 0;
}

// 数据整体变化（登录合并、登出、同步）后刷新当前可见页面
function refreshCurrentPage() {
  const active = document.querySelector('.page.active');
  const page = active ? active.id.replace('page-', '') : 'dashboard';
  if (page === 'dashboard') renderDashboard();
  else if (page === 'todo') renderTodos();
  else if (page === 'calendar') renderCalendar();
  else if (page === 'heatmap') renderHeatmap();
  else if (page === 'okr') renderOkrs();
  else if (page === 'knowledge') renderNotes();
  updateBadge();
  updateSidebarCounts();
}

// ================================================================
//  DASHBOARD
// ================================================================
function renderDashboard() {
  const todayStr = today();
  const todayTodos = data.todos.filter(t => t.date === todayStr);
  const doneTodos = todayTodos.filter(t => t.done);
  const totalPending = data.todos.filter(t => !t.done).length;

  const heatCounts = getHeatmapCounts();
  let streak = 0;
  const d = new Date();
  while(true) { const ds = formatDate(d); if ((heatCounts[ds]||0) > 0) { streak++; d.setDate(d.getDate()-1); } else break; }

  const allDone = doneTodos.length === todayTodos.length && todayTodos.length > 0;

  // Calculate yesterday's data for trend comparison
  const yStr = (() => { const y = new Date(); y.setDate(y.getDate()-1); return formatDate(y); })();
  const yTodos = data.todos.filter(t => t.date === yStr);
  const yDone = yTodos.filter(t => t.done).length;
  const todayDoneCount = doneTodos.length;

  // 重写卡片前先清理旧卡片的动画循环与观察器，避免泄漏
  const statsGrid = document.getElementById('stats-grid');
  statsGrid.querySelectorAll('.stat-card[data-theme]').forEach(card => {
    if (typeof card._particleCleanup === 'function') card._particleCleanup();
  });
  statsGrid.innerHTML = `
    <div class="stat-card" data-theme="${allDone ? 'success' : 'indigo'}">
      <canvas class="particle-canvas" aria-hidden="true"></canvas>
      <div class="card-glare"></div>
      <div class="stat-content">
        <div class="stat-icon">${allDone ? ICONS.party : ICONS.clipboard}</div>
        <div class="stat-value">${doneTodos.length}/${todayTodos.length}</div>
        <div class="stat-label">今日完成</div>
        ${todayDoneCount > yDone ? '<div class="stat-trend"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg> 超越昨天</div>' : ''}
      </div>
    </div>
    <div class="stat-card" data-theme="amber">
      <canvas class="particle-canvas" aria-hidden="true"></canvas>
      <div class="card-glare"></div>
      <div class="stat-content">
        <div class="stat-icon">${ICONS.pin}</div>
        <div class="stat-value">${totalPending}</div>
        <div class="stat-label">待办总数</div>
        ${totalPending > 0 && totalPending <= 3 ? '<div class="stat-trend">就差一点</div>' : ''}
      </div>
    </div>
    <div class="stat-card" data-theme="emerald">
      <canvas class="particle-canvas" aria-hidden="true"></canvas>
      <div class="card-glare"></div>
      <div class="stat-content">
        <div class="stat-icon">${ICONS.zap}</div>
        <div class="stat-value">${streak}</div>
        <div class="stat-label">连续打卡</div>
        ${streak >= 7 ? '<div class="stat-trend">🔥 一周达成</div>' : streak >= 3 ? '<div class="stat-trend">💪 坚持中</div>' : ''}
      </div>
    </div>
    <div class="stat-card" data-theme="violet">
      <canvas class="particle-canvas" aria-hidden="true"></canvas>
      <div class="card-glare"></div>
      <div class="stat-content">
        <div class="stat-icon">${ICONS.book}</div>
        <div class="stat-value">${data.notes.length}</div>
        <div class="stat-label">知识笔记</div>
      </div>
    </div>`;

  // Initialize 3D particle effects for stat cards
  initParticleCards();

  // Today todos preview
  const el = document.getElementById('today-todos');
  if (todayTodos.length === 0) {
    el.innerHTML = `<div class="empty-state"><div class="empty-icon">${ICONS.sun}</div><p>今天还没有待办</p><p class="empty-sub">去待办页面添加任务吧</p></div>`;
  } else {
    el.innerHTML = todayTodos.slice(0,5).map(t => {
      const flagColors = {1:'#dc2626',2:'#f59e0b',3:'#3b82f6',4:'#94a3b8'};
      const fc = flagColors[t.flag||4];
      return `<div style="display:flex;align-items:center;gap:12px;padding:10px 0;${t.done?'opacity:0.4':''}">
        <div style="width:8px;height:8px;border-radius:50%;background:${t.done?'var(--success)':fc};flex-shrink:0"></div>
        <span style="flex:1;font-size:13px;font-weight:500;${t.done?'text-decoration:line-through;color:var(--text-tertiary)':''}">${escHtml(t.text)}</span>
        ${t.flag && t.flag < 4 ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="${fc}" stroke="${fc}" stroke-width="1.5" style="flex-shrink:0"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>` : ''}
      </div>`;
    }).join('');
  }

  // OKR preview
  const okrEl = document.getElementById('current-okrs');
  const active = data.okrs.filter(o => o.level==='month'||o.level==='quarter').slice(0,3);
  if (active.length === 0) {
    okrEl.innerHTML = `<div class="empty-state"><div class="empty-icon">${ICONS.target}</div><p>暂无进行中的目标</p><p class="empty-sub">去 OKR 页面创建目标</p></div>`;
  } else {
    okrEl.innerHTML = active.map(o => {
      const pct = o.krs.length ? Math.round(o.krs.reduce((s,k)=>s+k.progress,0)/o.krs.length) : 0;
      return `<div style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <span style="font-size:13px;font-weight:600;min-width:0;overflow-wrap:anywhere">${escHtml(o.objective)}</span>
          <span style="font-size:12px;font-weight:700;color:var(--primary);flex-shrink:0;margin-left:8px">${pct}%</span>
        </div>
        <div class="okr-progress-bar" style="margin:0"><div class="okr-progress-fill" style="width:${pct}%"></div></div>
      </div>`;
    }).join('');
  }

  // Mini heatmap
  const mc = document.getElementById('mini-heatmap');
  const weeks = 16; const end2 = new Date();
  const dow = (end2.getDay()+6)%7; end2.setDate(end2.getDate()+(6-dow));
  let mh = '<div style="display:flex;gap:3px;justify-content:center">';
  for (let w = weeks-1; w >= 0; w--) {
    mh += '<div style="display:flex;flex-direction:column;gap:3px">';
    for (let dd = 0; dd < 7; dd++) {
      const date2 = new Date(end2); date2.setDate(end2.getDate() - w*7 - (6-dd));
      const ds2 = formatDate(date2); const c2 = heatCounts[ds2] || 0;
      const lv = c2===0?0:c2<=2?1:c2<=4?2:c2<=6?3:4;
      if (date2 > new Date()) mh += '<div style="width:11px;height:11px;border-radius:3px;background:transparent"></div>';
      else mh += `<div style="width:11px;height:11px;border-radius:3px;background:var(--heatmap-${lv})" title="${ds2}: ${c2}"></div>`;
    }
    mh += '</div>';
  }
  mh += '</div>';
  mc.innerHTML = mh;

  renderKline();
}

// ================================================================
//  DASHBOARD — 日程 K 线（日 / 周 / 月）
//  口径：任务数量（count）｜工作时间（duration，小时，单日封顶 24h）
// ================================================================
const KLINE_DAYS = 30;
const KLINE_MAX_DAY_MIN = 24 * 60; // 单日工时上限 24 小时
const KLINE_COLORS = {
  up: '#ef4444', upDeep: '#dc2626',
  down: '#10b981', downDeep: '#059669',
  flat: '#94a3b8',
  lineDay: '#6366f1', lineWeek: '#f59e0b', lineMonth: '#0ea5e9',
  grid: '#eff3f8', gridBase: '#e2e8f0', axis: '#94a3b8', axisStrong: '#475569',
  crosshair: 'rgba(100,116,139,0.55)', band: 'rgba(99,102,241,0.055)',
  pillBg: '#1e293b', pillText: '#ffffff'
};
let klineMetric = 'count'; // 'count' 任务数量 | 'duration' 工作时间（小时，单日上限 24h）
let klineHover = -1;
let klineData = null;
let klineTouchTimer = null;

function getTodoStatsByDate() {
  const map = {};
  (data.todos || []).forEach(t => {
    if (!t || typeof t.date !== 'string' || !t.date) return;
    const m = map[t.date] || (map[t.date] = { total: 0, done: 0, plannedMin: 0, doneMin: 0 });
    m.total++;
    if (t.done) m.done++;
    const dur = Number(t.duration);
    if (Number.isFinite(dur) && dur > 0) {
      const d = Math.min(dur, KLINE_MAX_DAY_MIN);
      m.plannedMin += d;
      if (t.done) m.doneMin += d;
    }
  });
  // 单日工时封顶 24 小时（计划与已完成分别封顶）
  Object.keys(map).forEach(k => {
    const m = map[k];
    if (m.plannedMin > KLINE_MAX_DAY_MIN) m.plannedMin = KLINE_MAX_DAY_MIN;
    if (m.doneMin > KLINE_MAX_DAY_MIN) m.doneMin = KLINE_MAX_DAY_MIN;
  });
  return map;
}

// 生成 K 线数据：
// - 每个自然日一根蜡烛；开盘 = 前一日完成值，收盘 = 当日完成值
// - 任务数量口径：收盘 = 当日完成数，上影线顶端 = max(开, 收, 当日计划任务数)
// - 工作时间口径：收盘 = 当日已完成工时（h），上影线顶端 = max(开, 收, 当日计划工时)；单日均封顶 24h
// - 最低 = min(开, 收)；日线 = 当日完成值，周线/月线 = 近 7 / 30 日日均完成值
function buildKlineData(metric = 'count', days = KLINE_DAYS, end = new Date()) {
  const map = getTodoStatsByDate();
  const isDur = metric === 'duration';
  const toHours = mins => Math.min(KLINE_MAX_DAY_MIN, mins) / 60;
  const windowSum = (endStr, n) => {
    let sum = 0;
    const d = new Date(endStr + 'T00:00:00');
    for (let i = 0; i < n; i++) {
      const s = map[formatDate(d)];
      if (s) sum += isDur ? toHours(s.doneMin) : s.done;
      d.setDate(d.getDate() - 1);
    }
    return sum;
  };
  const points = [];
  let prevClose = null;
  let hasAny = false;
  const endDay = new Date(end.getFullYear(), end.getMonth(), end.getDate());
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(endDay.getFullYear(), endDay.getMonth(), endDay.getDate() - i);
    const ds = formatDate(d);
    const s = map[ds] || { total: 0, done: 0, plannedMin: 0, doneMin: 0 };
    const doneH = toHours(s.doneMin);
    const plannedH = toHours(s.plannedMin);
    const close = isDur ? doneH : s.done;
    const open = prevClose === null ? close : prevClose;
    const plan = isDur ? plannedH : s.total;
    const high = Math.max(open, close, plan);
    const low = Math.min(open, close);
    const lineDay = close;
    const lineWeek = windowSum(ds, 7) / 7;
    const lineMonth = windowSum(ds, 30) / 30;
    prevClose = close;
    if (isDur ? s.plannedMin > 0 : s.total > 0) hasAny = true;
    points.push({
      date: ds,
      label: `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}`,
      total: s.total, done: s.done,
      plannedMin: s.plannedMin, doneMin: s.doneMin,
      plannedH, doneH,
      open, high, low, close, lineDay, lineWeek, lineMonth
    });
  }
  let yMax = 0;
  points.forEach(p => { yMax = Math.max(yMax, p.high, p.lineDay, p.lineWeek, p.lineMonth); });
  if (isDur) {
    // 工时口径 y 轴封顶 24h，按 4h 一档取整（4/8/12/16/20/24）
    yMax = [4, 8, 12, 16, 20, 24].find(v => v >= yMax - 1e-9) || 24;
  } else {
    yMax = Math.max(2, yMax);
    const step = yMax <= 4 ? 1 : yMax <= 10 ? 2 : Math.ceil(yMax / 5);
    yMax = Math.ceil(yMax / step) * step;
  }
  return { metric: isDur ? 'duration' : 'count', isDur, days, points, yMax, hasAny };
}

function formatKlineAxis(v, metric) {
  if (metric === 'duration') {
    const n = Math.round(v * 10) / 10;
    return (Number.isInteger(n) ? String(n) : n.toFixed(1)) + 'h';
  }
  return Number.isInteger(v) ? String(v) : (Math.round(v * 10) / 10).toString();
}

function formatKlineValue(v, metric) {
  if (metric === 'duration') return (Math.round(v * 10) / 10) + 'h';
  return (Math.round(v * 100) / 100).toString();
}

// 统一的绘图区几何（绘制与命中测试共用，避免两者 padding 不一致）
function klineLayout(cssW, cssH, n) {
  const compact = cssW < 520;
  const padL = compact ? 34 : 42;
  const padR = compact ? 10 : 16;
  const padT = compact ? 14 : 18;
  const padB = compact ? 24 : 26;
  const plotW = Math.max(10, cssW - padL - padR);
  const plotH = Math.max(10, cssH - padT - padB);
  const slot = plotW / Math.max(1, n);
  return {
    compact, padL, padR, padT, padB, plotW, plotH, slot,
    plotBottom: padT + plotH,
    cx: i => padL + slot * (i + 0.5)
  };
}

// 纵轴刻度：数量口径按整数等分（最多 5 档），工时口径固定 4 等分
function klineTicks(d) {
  let div = 4;
  if (d.metric !== 'duration') {
    div = [4, 5, 3, 2, 1].find(k => Math.round(d.yMax) % k === 0) || 4;
  }
  const out = [];
  for (let i = 0; i <= div; i++) out.push({ val: d.yMax * i / div, major: i === 0 || i === div });
  return out;
}

function roundRectPath(ctx, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  if (r < 0.35) { ctx.rect(x, y, w, h); return; }
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// 单调三次样条：曲线经过每个数据点，且不会在两点之间产生越界回勾
function monotoneLine(ctx, pts) {
  const n = pts.length;
  if (!n) return;
  if (n === 1) { ctx.moveTo(pts[0].x, pts[0].y); return; }
  if (n === 2) { ctx.moveTo(pts[0].x, pts[0].y); ctx.lineTo(pts[1].x, pts[1].y); return; }
  const dx = [], m = [], t = new Array(n);
  for (let i = 0; i < n - 1; i++) {
    dx[i] = (pts[i + 1].x - pts[i].x) || 1e-6;
    m[i] = (pts[i + 1].y - pts[i].y) / dx[i];
  }
  t[0] = m[0]; t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (m[i - 1] * m[i] <= 0) t[i] = 0;
    else {
      const w1 = 2 * dx[i] + dx[i - 1], w2 = dx[i] + 2 * dx[i - 1];
      t[i] = (w1 + w2) / (w1 / m[i - 1] + w2 / m[i]);
    }
  }
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 0; i < n - 1; i++) {
    const h = dx[i] / 3;
    ctx.bezierCurveTo(
      pts[i].x + h, pts[i].y + t[i] * h,
      pts[i + 1].x - h, pts[i + 1].y - t[i + 1] * h,
      pts[i + 1].x, pts[i + 1].y
    );
  }
}

function drawKlineCanvas() {
  const wrap = document.getElementById('kline-chart-wrap');
  const canvas = document.getElementById('kline-canvas');
  if (!wrap || !canvas) return;
  const cssW = wrap.clientWidth, cssH = wrap.clientHeight;
  if (cssW < 60 || cssH < 60) return;
  const ctx = canvas.getContext && canvas.getContext('2d');
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const bw = Math.round(cssW * dpr), bh = Math.round(cssH * dpr);
  if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssW, cssH);
  wrap.classList.toggle('is-empty', !klineData || !klineData.hasAny);
  const d = klineData;
  if (!d || !d.points.length || !d.hasAny) return;

  const n = d.points.length;
  const L = klineLayout(cssW, cssH, n);
  const { padL, padR, padT, plotW, plotH, slot, plotBottom } = L;
  const y = v => padT + plotH * (1 - v / d.yMax);
  const font = '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", "Helvetica Neue", sans-serif';
  const axisSize = L.compact ? 10 : 11;
  const axisFont = `${axisSize}px ${font}`;
  const axisFontStrong = `600 ${axisSize}px ${font}`;
  const hover = (klineHover >= 0 && klineHover < n) ? klineHover : -1;
  const hoverY = hover >= 0 ? y(d.points[hover].close) : null;

  // 悬浮高亮带（垫在网格与蜡烛下方）
  if (hover >= 0) {
    ctx.fillStyle = KLINE_COLORS.band;
    ctx.beginPath();
    roundRectPath(ctx, L.cx(hover) - slot / 2 + 1, padT - 2, Math.max(0, slot - 2), plotH + 4, Math.min(6, slot / 3));
    ctx.fill();
  }

  // 横向网格 + 纵轴刻度
  ctx.font = axisFont;
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 1;
  klineTicks(d).forEach(tk => {
    const yy = Math.round(y(tk.val)) + 0.5;
    ctx.strokeStyle = tk.major ? KLINE_COLORS.gridBase : KLINE_COLORS.grid;
    ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(cssW - padR, yy); ctx.stroke();
    // 悬浮数值胶囊贴近该刻度时，用胶囊替代原刻度文字，避免重叠
    if (hoverY !== null && Math.abs(y(tk.val) - hoverY) < 10) return;
    ctx.fillStyle = KLINE_COLORS.axis; ctx.textAlign = 'right';
    ctx.fillText(formatKlineAxis(tk.val, d.metric), padL - 8, yy + (tk.val === d.yMax ? 1 : 0));
  });

  // 横轴日期：从最新一天倒推等距抽稀，「今天」始终带标签并加粗
  ctx.textBaseline = 'top';
  const minGap = L.compact ? 56 : 68;
  const maxLabels = Math.max(2, Math.floor(plotW / minGap));
  const labelStep = Math.max(1, Math.ceil(n / maxLabels));
  for (let i = n - 1; i >= 0; i -= labelStep) {
    // 悬浮日期改由底部胶囊显示，胶囊附近（含相邻）的刻度文字一并让位
    if (hover >= 0 && Math.abs(L.cx(i) - L.cx(hover)) < 38) continue;
    const isLast = i === n - 1;
    const text = d.points[i].label;
    ctx.font = isLast ? axisFontStrong : axisFont;
    ctx.fillStyle = isLast ? KLINE_COLORS.axisStrong : KLINE_COLORS.axis;
    ctx.textAlign = 'center';
    const tw = ctx.measureText(text).width;
    let tx = L.cx(i);
    tx = Math.max(2 + tw / 2, Math.min(tx, cssW - 2 - tw / 2));
    ctx.fillText(text, tx, plotBottom + 7);
  }

  // 蜡烛：影线一根到底（圆头），实体圆角 + 纵向渐变；十字星画成细横线
  const bodyW = Math.max(2.6, Math.min(L.compact ? 10 : 14, slot * 0.62));
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const p = d.points[i];
    const hasRec = d.isDur ? p.plannedMin > 0 : p.total > 0;
    if (!hasRec) continue; // 当天没有任何记录（无任务 / 无工时）时留空，不画蜡烛
    const up = p.close > p.open, down = p.close < p.open;
    const base = up ? KLINE_COLORS.up : down ? KLINE_COLORS.down : KLINE_COLORS.flat;
    const deep = up ? KLINE_COLORS.upDeep : down ? KLINE_COLORS.downDeep : KLINE_COLORS.flat;
    const x = Math.round(L.cx(i)) + 0.5;
    const yTop = y(Math.max(p.open, p.close));
    const yBot = y(Math.min(p.open, p.close));

    ctx.strokeStyle = base;
    ctx.lineWidth = L.compact ? 1.2 : 1.4;
    ctx.beginPath(); ctx.moveTo(x, y(p.high)); ctx.lineTo(x, y(p.low)); ctx.stroke();

    const bx = Math.round((L.cx(i) - bodyW / 2) * 2) / 2;
    if (!up && !down) {
      ctx.fillStyle = base;
      ctx.beginPath(); roundRectPath(ctx, bx, (yTop + yBot) / 2 - 0.9, bodyW, 1.8, 0.9); ctx.fill();
    } else {
      const bh = Math.max(1.6, yBot - yTop);
      const grad = ctx.createLinearGradient(0, yTop, 0, yTop + bh);
      grad.addColorStop(0, base); grad.addColorStop(1, deep);
      ctx.fillStyle = grad;
      ctx.beginPath(); roundRectPath(ctx, bx, yTop, bodyW, bh, Math.min(1.6, bodyW / 3)); ctx.fill();
    }
  }

  // 日 / 周 / 月三条线（平滑样条，细线叠在蜡烛上方）
  const lineDefs = [
    { key: 'lineMonth', color: KLINE_COLORS.lineMonth, w: 1.4 },
    { key: 'lineWeek', color: KLINE_COLORS.lineWeek, w: 1.4 },
    { key: 'lineDay', color: KLINE_COLORS.lineDay, w: 1.7 }
  ];
  lineDefs.forEach(def => {
    const pts = d.points.map((p, i) => ({ x: L.cx(i), y: y(p[def.key]) }));
    ctx.beginPath(); monotoneLine(ctx, pts);
    ctx.strokeStyle = def.color; ctx.lineWidth = def.w;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.stroke();
  });

  // 悬浮十字线 + 数值/日期胶囊标签 + 三条线取值圆点
  if (hover >= 0) {
    const p = d.points[hover];
    const hx = Math.round(L.cx(hover)) + 0.5;
    const hy = Math.round(y(p.close)) + 0.5;

    ctx.save();
    ctx.strokeStyle = KLINE_COLORS.crosshair; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(hx, padT); ctx.lineTo(hx, plotBottom);
    ctx.moveTo(padL, hy); ctx.lineTo(cssW - padR, hy);
    ctx.stroke();
    ctx.restore();

    lineDefs.forEach(def => {
      const px = L.cx(hover), py = y(p[def.key]);
      ctx.beginPath(); ctx.arc(px, py, 4.2, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
      ctx.beginPath(); ctx.arc(px, py, 2.6, 0, Math.PI * 2); ctx.fillStyle = def.color; ctx.fill();
    });

    const pill = (text, centerX, topY, bg, color) => {
      ctx.font = `600 10px ${font}`;
      const w = Math.ceil(ctx.measureText(text).width) + 10, h = 17;
      const px = Math.max(2, Math.min(centerX - w / 2, cssW - w - 2));
      const py = Math.max(2, Math.min(topY, cssH - h - 2));
      ctx.beginPath(); roundRectPath(ctx, px, py, w, h, 5); ctx.fillStyle = bg; ctx.fill();
      ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(text, px + w / 2, py + h / 2 + 0.5);
      return w;
    };
    // 左侧纵轴数值标签（贴住绘图区左缘）
    ctx.font = `600 10px ${font}`;
    const valTxt = formatKlineValue(p.close, d.metric);
    const vw = Math.ceil(ctx.measureText(valTxt).width) + 10;
    const vColor = p.close > p.open ? KLINE_COLORS.up : p.close < p.open ? KLINE_COLORS.down : KLINE_COLORS.flat;
    pill(valTxt, Math.max(2 + vw / 2, padL - 6 - vw / 2), hy - 8.5, vColor, '#ffffff');
    // 底部日期标签
    pill(p.label, L.cx(hover), plotBottom + 5, KLINE_COLORS.pillBg, KLINE_COLORS.pillText);
  }
}

function hideKlineTooltip() {
  const tip = document.getElementById('kline-tooltip');
  if (tip) tip.classList.remove('show');
  if (klineHover === -1) return;
  klineHover = -1;
  drawKlineCanvas();
}

function handleKlineMove(e) {
  if (!klineData || !klineData.hasAny) return;
  const canvas = document.getElementById('kline-canvas');
  const tip = document.getElementById('kline-tooltip');
  if (!canvas || !tip) return;
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const d = klineData;
  const n = d.points.length;
  const L = klineLayout(rect.width, rect.height, n);
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  if (x < L.padL || x > rect.width - L.padR || y < 0 || y > rect.height) { hideKlineTooltip(); return; }
  const idx = Math.max(0, Math.min(n - 1, Math.floor((x - L.padL) / L.slot)));
  if (klineHover === idx && tip.classList.contains('show')) return;
  klineHover = idx;
  drawKlineCanvas();

  const p = d.points[idx];
  const metric = d.metric;
  const chg = p.close - p.open;
  const chgCls = chg > 0 ? 'kt-up' : chg < 0 ? 'kt-down' : '';
  const chgTxt = chg === 0 ? '持平' : (chg > 0 ? '+' : '') + formatKlineValue(chg, metric);
  const wd = ['日', '一', '二', '三', '四', '五', '六'][new Date(p.date + 'T00:00:00').getDay()];
  const lineRow = (color, name, v) =>
    `<div class="kt-row"><span><i style="display:inline-block;width:10px;height:3px;border-radius:2px;background:${color};vertical-align:middle;margin-right:6px"></i>${name}</span><b>${formatKlineValue(v, metric)}</b></div>`;
  const detailRows = d.isDur
    ? `<div class="kt-row"><span>计划工时</span><b>${p.plannedH.toFixed(2)}h</b></div>` +
      `<div class="kt-row"><span>已完成工时</span><b>${p.doneH.toFixed(2)}h</b></div>` +
      `<div class="kt-row"><span>任务进度</span><b>${p.done} / ${p.total} 项</b></div>`
    : `<div class="kt-row"><span>计划任务</span><b>${p.total} 项</b></div>` +
      `<div class="kt-row"><span>完成任务</span><b>${p.done} 项</b></div>` +
      `<div class="kt-row"><span>完成率</span><b>${p.total ? (p.done / p.total * 100).toFixed(1) : '0.0'}%</b></div>`;
  tip.innerHTML =
    `<div class="kt-title"><span>${p.date} 周${wd}</span><span class="${chgCls}">${chgTxt}</span></div>` +
    detailRows +
    `<div class="kt-row"><span>开盘 / 收盘</span><b>${formatKlineValue(p.open, metric)} / ${formatKlineValue(p.close, metric)}</b></div>` +
    `<div class="kt-row"><span>最高 / 最低</span><b>${formatKlineValue(p.high, metric)} / ${formatKlineValue(p.low, metric)}</b></div>` +
    `<div class="kt-lines">` +
      lineRow(KLINE_COLORS.lineDay, '日线', p.lineDay) +
      lineRow(KLINE_COLORS.lineWeek, '周线', p.lineWeek) +
      lineRow(KLINE_COLORS.lineMonth, '月线', p.lineMonth) +
    `</div>`;
  tip.classList.add('show');
  const tw = tip.offsetWidth, th = tip.offsetHeight;
  let left = x + 18;
  if (left + tw > rect.width - 4) left = x - tw - 18;
  left = Math.max(4, Math.min(left, rect.width - tw - 4));
  let top = (y) - th / 2;
  top = Math.max(4, Math.min(top, rect.height - th - 4));
  tip.style.left = Math.round(left) + 'px';
  tip.style.top = Math.round(top) + 'px';
}

function setKlineEmptyContent(metric) {
  const emptyEl = document.getElementById('kline-empty');
  if (!emptyEl) return;
  const strong = emptyEl.querySelector('strong');
  const span = emptyEl.querySelector('span');
  if (metric === 'duration') {
    if (strong) strong.textContent = '最近 30 天还没有工时记录';
    if (span) span.textContent = '在添加或编辑待办时填写「用时（小时）」并标记完成，这里就会生成你的工时 K 线';
  } else {
    if (strong) strong.textContent = '最近 30 天还没有待办记录';
    if (span) span.textContent = '去待办页添加任务并标记完成，这里就会生成你的日程 K 线';
  }
}

function renderKline() {
  const canvas = document.getElementById('kline-canvas');
  const emptyEl = document.getElementById('kline-empty');
  if (!canvas) return;
  document.querySelectorAll('.kline-seg-btn').forEach(btn => {
    const active = btn.dataset.metric === klineMetric;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });
  klineData = buildKlineData(klineMetric, KLINE_DAYS);
  klineHover = -1;
  if (klineTouchTimer) { clearTimeout(klineTouchTimer); klineTouchTimer = null; }
  const tip = document.getElementById('kline-tooltip');
  if (tip) tip.classList.remove('show');
  setKlineEmptyContent(klineData.metric);
  if (emptyEl) emptyEl.hidden = klineData.hasAny;

  const metric = klineData.metric;
  const last = klineData.points[klineData.points.length - 1];
  const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
  if (last) {
    setText('kline-l-day', formatKlineValue(last.lineDay, metric));
    setText('kline-l-week', formatKlineValue(last.lineWeek, metric));
    setText('kline-l-month', formatKlineValue(last.lineMonth, metric));
  }
  const note = document.getElementById('kline-note');
  if (note) {
    note.textContent = metric === 'duration'
      ? '按待办所属日期与用时归档 · 单日封顶 24h · 日线=当日完成工时 · 周线=近7日日均工时 · 月线=近30日日均工时 · 上影线顶端=当日计划工时'
      : '按待办所属日期归档 · 日线=当日完成数 · 周线=近7日日均完成数 · 月线=近30日日均完成数 · 上影线顶端=当日计划任务数';
  }
  drawKlineCanvas();
}

function setKlineMetric(metric) {
  klineMetric = metric === 'duration' ? 'duration' : 'count';
  renderKline();
}

function initKline() {
  const wrap = document.getElementById('kline-chart-wrap');
  const canvas = document.getElementById('kline-canvas');
  if (!wrap || !canvas) return;
  const cancelTouchTimer = () => { if (klineTouchTimer) { clearTimeout(klineTouchTimer); klineTouchTimer = null; } };
  canvas.addEventListener('mousemove', handleKlineMove);
  canvas.addEventListener('mouseleave', hideKlineTooltip);
  canvas.addEventListener('touchstart', e => {
    cancelTouchTimer();
    if (e.touches[0]) handleKlineMove({ clientX: e.touches[0].clientX, clientY: e.touches[0].clientY });
  }, { passive: true });
  canvas.addEventListener('touchmove', e => {
    cancelTouchTimer();
    if (e.touches[0]) handleKlineMove({ clientX: e.touches[0].clientX, clientY: e.touches[0].clientY });
  }, { passive: true });
  const scheduleTouchHide = () => {
    // 手机上松手后保留提示 3 秒，方便读数
    cancelTouchTimer();
    klineTouchTimer = setTimeout(() => { klineTouchTimer = null; hideKlineTooltip(); }, 3200);
  };
  canvas.addEventListener('touchend', scheduleTouchHide);
  canvas.addEventListener('touchcancel', scheduleTouchHide);
  if (typeof ResizeObserver === 'function') {
    const ro = new ResizeObserver(() => { if (klineData) drawKlineCanvas(); });
    ro.observe(wrap);
  }
}

// ================================================================
//  TODO — TickTick Style
// ================================================================
let currentTodoFilter = 'all';
let currentFlag = 4; // 1=high(red), 2=mid(orange), 3=low(blue), 4=none

const FLAG_COLORS = { 1: '#dc2626', 2: '#f59e0b', 3: '#3b82f6', 4: '#94a3b8' };
const FLAG_LABELS = { 1: '高', 2: '中', 3: '低', 4: '无' };
const FILTER_TITLES = { all: '所有', today: '今天', week: '未来 7 天', inbox: '无优先级', done: '已完成' };

// 今天起未来 7 天（含今天），用于“未来 7 天”筛选
function getUpcomingWeekRange() {
  const end = new Date();
  end.setDate(end.getDate() + 6);
  return { start: today(), end: formatDate(end) };
}

function switchTodoFilter(filter) {
  currentTodoFilter = filter;
  document.querySelectorAll('.todo-sidebar-item').forEach(el => el.classList.toggle('active', el.dataset.filter === filter));
  document.getElementById('todo-filter-title').textContent = FILTER_TITLES[filter] || '所有';
  renderTodos();
}

function toggleFlagPopover(e) {
  e && e.stopPropagation();
  document.getElementById('flag-popover').classList.toggle('open');
}

function selectFlag(f) {
  currentFlag = f;
  document.querySelectorAll('.todo-flag-opt').forEach(el => el.classList.toggle('active', +el.dataset.priority === f));
  // Update the button icon color
  const btnIcon = document.getElementById('flag-btn-icon');
  if (f < 4) { btnIcon.setAttribute('fill', FLAG_COLORS[f]); btnIcon.setAttribute('stroke', FLAG_COLORS[f]); }
  else { btnIcon.setAttribute('fill', 'none'); btnIcon.setAttribute('stroke', 'currentColor'); }
  document.getElementById('flag-popover').classList.remove('open');
}

// ================================================================
//  DATE PICKER
// ================================================================
let dpYear, dpMonth; // datepicker calendar state
let dpSelectedDate = null; // selected date string 'YYYY-MM-DD'
let dpSelectedTime = null; // selected time string 'HH:MM:SS' or null
let dpPeriodStart = null;
let dpPeriodEnd = null;
let dpCurrentTab = 'date';

function initDatePicker() {
  const n = new Date();
  dpYear = n.getFullYear();
  dpMonth = n.getMonth();
  updateDateBtnDay();
  initDpTimeSelects();
  // 日期弹层挂到 body 下并以 fixed 定位，避免被父容器 overflow 裁剪
  const dp = document.getElementById('todo-datepicker');
  if (dp && dp.parentElement !== document.body) document.body.appendChild(dp);
}

function pad2(n) { return String(n).padStart(2, '0'); }

function formatTimeSec(d) {
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

// 时间下拉项初始化（时 00-23 / 分 00-59 / 秒 00-59）
function initDpTimeSelects() {
  const fill = (id, max) => {
    const el = document.getElementById(id);
    if (!el || el.options.length) return;
    let html = '';
    for (let i = 0; i <= max; i++) html += `<option value="${pad2(i)}">${pad2(i)}</option>`;
    el.innerHTML = html;
  };
  fill('dp-time-h', 23); fill('dp-time-m', 59); fill('dp-time-s', 59);
  syncDpTimeUI();
}

// 把 dpSelectedTime 同步到下拉框与行内文案
function syncDpTimeUI() {
  const h = document.getElementById('dp-time-h');
  const m = document.getElementById('dp-time-m');
  const s = document.getElementById('dp-time-s');
  const val = document.getElementById('dp-time-value');
  const row = document.getElementById('dp-time-row');
  const parts = dpSelectedTime ? dpSelectedTime.split(':') : null;
  if (h && parts) { h.value = parts[0]; m.value = parts[1]; s.value = parts[2]; }
  if (val) val.textContent = dpSelectedTime || '未设置';
  if (row) row.classList.toggle('has-time', !!dpSelectedTime);
}

// 用户改任一（时/分/秒）下拉后即时更新已选时间
function onDpTimeChange() {
  const h = document.getElementById('dp-time-h').value;
  const m = document.getElementById('dp-time-m').value;
  const s = document.getElementById('dp-time-s').value;
  dpSelectedTime = `${h}:${m}:${s}`;
  syncDpTimeUI();
}

function toggleDpTimeInput(e) {
  e && e.stopPropagation();
  const panel = document.getElementById('dp-time-panel');
  const row = document.getElementById('dp-time-row');
  const willOpen = panel.style.display === 'none' || !panel.style.display;
  if (willOpen) {
    // 未设置时间时，点击即用当前时刻（到秒）作为默认值
    if (!dpSelectedTime) dpSelectedTime = formatTimeSec(new Date());
    initDpTimeSelects();
    syncDpTimeUI();
  }
  panel.style.display = willOpen ? '' : 'none';
  if (row) row.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  positionDatePicker();
}

function dpClearTime() {
  dpSelectedTime = null;
  syncDpTimeUI();
  const panel = document.getElementById('dp-time-panel');
  if (panel) panel.style.display = 'none';
  const row = document.getElementById('dp-time-row');
  if (row) row.setAttribute('aria-expanded', 'false');
  positionDatePicker();
}

// 按视口可用空间给日期弹层定位：优先向下展开，下方不够且上方更宽裕时上翻；
// 始终把弹层限制在视口内（超出时内部滚动），避免被父容器裁剪而看不到时间/确定按钮。
function positionDatePicker() {
  const dp = document.getElementById('todo-datepicker');
  if (!dp || !dp.classList.contains('open')) return;
  const anchor = document.getElementById('todo-date-btn');
  if (!anchor) return;
  const r = anchor.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const gap = 6, margin = 8;
  const width = Math.max(240, Math.min(320, vw - margin * 2));
  dp.style.width = width + 'px';
  dp.style.maxHeight = 'none';
  const natural = dp.scrollHeight;
  let left = r.right - width;
  left = Math.max(margin, Math.min(left, vw - width - margin));
  const below = vh - r.bottom - gap - margin;
  const above = r.top - gap - margin;
  let top, maxH;
  if (natural <= below || below >= above) {
    top = r.bottom + gap;
    maxH = Math.max(below, 120);
  } else {
    maxH = Math.max(above, 120);
    top = Math.max(margin, r.top - gap - Math.min(natural, maxH));
  }
  dp.style.left = Math.round(left) + 'px';
  dp.style.top = Math.round(top) + 'px';
  dp.style.maxHeight = Math.round(Math.min(maxH, vh - margin * 2)) + 'px';
}

// 视口尺寸/页面滚动变化时保持弹层贴住输入框
window.addEventListener('resize', positionDatePicker);
document.addEventListener('scroll', (e) => {
  if (e.target && e.target.closest && e.target.closest('#todo-datepicker')) return;
  positionDatePicker();
}, true);

function updateDateBtnDay() {
  const el = document.getElementById('date-btn-day');
  if (el) el.textContent = new Date().getDate();
}

function toggleDatePicker(e) {
  e && e.stopPropagation();
  const dp = document.getElementById('todo-datepicker');
  const isOpen = dp.classList.toggle('open');
  if (isOpen) {
    // Close flag popover if open
    document.getElementById('flag-popover').classList.remove('open');
    initDatePicker();
    renderDpCalendar();
    // 每次打开默认收起时间编辑面板，保持弹层整洁
    const tp = document.getElementById('dp-time-panel');
    if (tp) tp.style.display = 'none';
    const tr = document.getElementById('dp-time-row');
    if (tr) tr.setAttribute('aria-expanded', 'false');
    positionDatePicker();
  }
}

function switchDpTab(tab) {
  dpCurrentTab = tab;
  document.querySelectorAll('.dp-tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.getElementById('dp-tab-date').style.display = tab === 'date' ? '' : 'none';
  document.getElementById('dp-tab-period').style.display = tab === 'period' ? '' : 'none';
  if (tab === 'period') {
    // Pre-fill period inputs
    const todayStr = today();
    if (!dpPeriodStart) document.getElementById('dp-period-start').value = todayStr;
    else document.getElementById('dp-period-start').value = dpPeriodStart;
    if (!dpPeriodEnd) document.getElementById('dp-period-end').value = todayStr;
    else document.getElementById('dp-period-end').value = dpPeriodEnd;
  }
  positionDatePicker();
}

function dpChangeMonth(delta) {
  dpMonth += delta;
  if (dpMonth < 0) { dpMonth = 11; dpYear--; }
  if (dpMonth > 11) { dpMonth = 0; dpYear++; }
  renderDpCalendar();
}

function dpGoToday() {
  const n = new Date();
  dpYear = n.getFullYear();
  dpMonth = n.getMonth();
  renderDpCalendar();
}

function dpShortcut(type) {
  const n = new Date();
  switch (type) {
    case 'today':
      dpSelectedDate = formatDate(n);
      break;
    case 'tomorrow': {
      const t = new Date(n); t.setDate(t.getDate() + 1);
      dpSelectedDate = formatDate(t);
      break;
    }
    case 'nextweek': {
      const t = new Date(n); t.setDate(t.getDate() + (8 - t.getDay()) % 7 || 7);
      dpSelectedDate = formatDate(t);
      break;
    }
    case 'evening':
      dpSelectedDate = formatDate(n);
      dpSelectedTime = '20:00:00';
      syncDpTimeUI();
      break;
  }
  // Navigate calendar to selected month
  if (dpSelectedDate) {
    const parts = dpSelectedDate.split('-');
    dpYear = +parts[0];
    dpMonth = +parts[1] - 1;
  }
  renderDpCalendar();
  // Update shortcut highlight
  document.querySelectorAll('.dp-shortcut').forEach(el => el.classList.remove('active'));
}

function renderDpCalendar() {
  const months = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
  document.getElementById('dp-month-label').textContent = `${dpYear}年${months[dpMonth]}`;
  const container = document.getElementById('dp-days');
  const first = new Date(dpYear, dpMonth, 1);
  const last = new Date(dpYear, dpMonth + 1, 0);
  const startWd = first.getDay(); // Sunday = 0
  const todayStr = today();
  let html = '';

  // Previous month days
  const prevLast = new Date(dpYear, dpMonth, 0);
  for (let i = startWd - 1; i >= 0; i--) {
    const d = prevLast.getDate() - i;
    const ds = formatDate(new Date(dpYear, dpMonth - 1, d));
    const sel = ds === dpSelectedDate ? ' selected' : '';
    html += `<button class="dp-day other-month${sel}" onclick="dpSelectDay('${ds}')">${d}</button>`;
  }
  // Current month days
  for (let d = 1; d <= last.getDate(); d++) {
    const ds = formatDate(new Date(dpYear, dpMonth, d));
    let cls = 'dp-day';
    if (ds === todayStr) cls += ' today';
    if (ds === dpSelectedDate) cls += ' selected';
    html += `<button class="${cls}" onclick="dpSelectDay('${ds}')">${d}</button>`;
  }
  // Next month padding
  const total = startWd + last.getDate();
  const rem = total % 7 === 0 ? 0 : 7 - (total % 7);
  for (let d = 1; d <= rem; d++) {
    const ds = formatDate(new Date(dpYear, dpMonth + 1, d));
    const sel = ds === dpSelectedDate ? ' selected' : '';
    html += `<button class="dp-day other-month${sel}" onclick="dpSelectDay('${ds}')">${d}</button>`;
  }
  container.innerHTML = html;
  positionDatePicker();
}

function dpSelectDay(dateStr) {
  dpSelectedDate = dateStr;
  renderDpCalendar();
}

function dpClear() {
  dpSelectedDate = null;
  dpSelectedTime = null;
  dpPeriodStart = null;
  dpPeriodEnd = null;
  dpClearTime();
  document.getElementById('todo-date-btn').classList.remove('has-date');
  document.getElementById('todo-datepicker').classList.remove('open');
  renderDpCalendar();
}

function dpConfirm() {
  if (dpCurrentTab === 'period') {
    dpPeriodStart = document.getElementById('dp-period-start').value;
    dpPeriodEnd = document.getElementById('dp-period-end').value;
    if (dpPeriodStart) dpSelectedDate = dpPeriodStart;
  }
  // Update button appearance
  const btn = document.getElementById('todo-date-btn');
  if (dpSelectedDate) {
    btn.classList.add('has-date');
  } else {
    btn.classList.remove('has-date');
  }
  document.getElementById('todo-datepicker').classList.remove('open');
}

// Close popovers on outside click
document.addEventListener('click', e => {
const pop = document.getElementById('flag-popover');
const dp = document.getElementById('todo-datepicker');
if (pop && !e.target.closest('.todo-input-wrap')) pop.classList.remove('open');
if (dp && !e.target.closest('.todo-input-wrap') && !e.target.closest('#todo-datepicker')) dp.classList.remove('open');
});

// ================================================================
//  编辑待办
// ================================================================
let editingTodoId = null;
let editFlag = 4;

function initEditTimeSelects() {
  const fill = (id, max) => {
    const el = document.getElementById(id);
    if (!el || el.options.length) return;
    let html = '<option value="">--</option>';
    for (let i = 0; i <= max; i++) { const v = pad2(i); html += `<option value="${v}">${v}</option>`; }
    el.innerHTML = html;
  };
  fill('edit-time-h', 23); fill('edit-time-m', 59); fill('edit-time-s', 59);
}

function editSetTime(time) {
  initEditTimeSelects();
  const ok = typeof time === 'string' && /^\d{2}:\d{2}:\d{2}$/.test(time);
  const parts = ok ? time.split(':') : ['', '', ''];
  document.getElementById('edit-time-h').value = parts[0];
  document.getElementById('edit-time-m').value = parts[1];
  document.getElementById('edit-time-s').value = parts[2];
}

function editOnTimeChange() {
  const hEl = document.getElementById('edit-time-h');
  const mEl = document.getElementById('edit-time-m');
  const sEl = document.getElementById('edit-time-s');
  const h = hEl.value, m = mEl.value, s = sEl.value;
  if (h || m || s) {
    if (!h) hEl.value = '00';
    if (!m) mEl.value = '00';
    if (!s) sEl.value = '00';
  }
}

function editClearTime() {
  document.getElementById('edit-time-h').value = '';
  document.getElementById('edit-time-m').value = '';
  document.getElementById('edit-time-s').value = '';
}

function editSelectFlag(f) {
  editFlag = f || 4;
  document.querySelectorAll('#edit-flag-row .edit-flag-opt').forEach(btn => {
    btn.classList.toggle('active', Number(btn.dataset.priority) === editFlag);
    btn.setAttribute('aria-pressed', Number(btn.dataset.priority) === editFlag ? 'true' : 'false');
  });
}

function openEditTodo(id, e) {
  if (e) e.stopPropagation();
  const t = data.todos.find(x => x.id === id);
  if (!t) return;
  editingTodoId = id;
  document.getElementById('edit-text').value = t.text || '';
  document.getElementById('edit-date').value = /^\d{4}-\d{2}-\d{2}$/.test(t.date || '') ? t.date : today();
  editSetTime(t.time || null);
  const editDur = document.getElementById('edit-duration');
  if (editDur) editDur.value = t.duration ? String(Math.round(t.duration / 60 * 100) / 100) : '';
  editSelectFlag(t.flag || 4);
  const errEl = document.getElementById('edit-error');
  errEl.textContent = ''; errEl.classList.remove('show', 'success');
  document.getElementById('edit-overlay').classList.add('show');
  setTimeout(() => {
    const inp = document.getElementById('edit-text');
    if (editingTodoId === id) { inp.focus(); inp.select(); }
  }, 30);
}

function closeEditTodo() {
  const overlay = document.getElementById('edit-overlay');
  if (overlay) overlay.classList.remove('show');
  editingTodoId = null;
}

function saveEditedTodo() {
  const t = data.todos.find(x => x.id === editingTodoId);
  if (!t) { closeEditTodo(); return; }
  const errEl = document.getElementById('edit-error');
  const showErr = msg => { errEl.textContent = msg; errEl.classList.add('show'); errEl.classList.remove('success'); };

  const text = document.getElementById('edit-text').value.trim();
  const date = document.getElementById('edit-date').value;
  if (!text) { showErr('请填写待办内容'); document.getElementById('edit-text').focus(); return; }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(date + 'T00:00:00').getTime())) { showErr('请选择有效日期'); document.getElementById('edit-date').focus(); return; }

  const h = document.getElementById('edit-time-h').value;
  const m = document.getElementById('edit-time-m').value;
  const s = document.getElementById('edit-time-s').value;
  let time = null;
  if (h || m || s) {
    const vals = [h || '00', m || '00', s || '00'];
    if (+vals[0] > 23 || +vals[1] > 59 || +vals[2] > 59) { showErr('时间格式不正确'); return; }
    time = vals.join(':');
  }

  const durEl = document.getElementById('edit-duration');
  let durParsed = null;
  if (durEl && durEl.value.trim() !== '') {
    const durNum = Number(durEl.value);
    if (!Number.isFinite(durNum) || durNum < 0 || durNum > 24) {
      showErr('用时请填 0–24 之间的数字（单日上限 24 小时）');
      durEl.focus();
      return;
    }
    durParsed = parseDurationHours(durEl.value);
  }

  t.text = text;
  t.date = date;
  t.time = time;
  t.duration = durParsed;
  t.flag = editFlag || 4;
  saveData();
  closeEditTodo();
  refreshCurrentPage();
  showToast('待办已更新', 'success');
}

function parseDurationHours(raw) {
  // 输入单位为小时（可带小数），存储为分钟；空 → null，非法 → NaN
  if (raw == null) return null;
  const str = String(raw).trim();
  if (str === '') return null;
  const h = Number(str);
  if (!Number.isFinite(h) || h < 0) return NaN;
  const mins = Math.round(Math.min(h, 24) * 60);
  return mins > 0 ? mins : null;
}

function formatDurationText(mins) {
  if (!mins) return '';
  const h = Math.floor(mins / 60), m = mins % 60;
  if (!h) return m + 'm';
  return m ? h + 'h' + m + 'm' : h + 'h';
}

function addTodo() {
  const input = document.getElementById('todo-input');
  const text = input.value.trim();
  if (!text) return;
  const durInput = document.getElementById('todo-duration');
  let duration = null;
  if (durInput) {
    const parsed = parseDurationHours(durInput.value);
    if (Number.isNaN(parsed)) {
      showToast('用时请填 0–24 之间的数字（小时）', 'error');
      durInput.focus();
      return;
    }
    duration = parsed;
  }
  const todayStr = today();
  const todoDate = dpSelectedDate || todayStr;
  data.todos.push({
    id: genId(), text, flag: currentFlag,
    date: todoDate, time: dpSelectedTime || null,
    duration,
    done: false, createdAt: new Date().toISOString()
  });
  saveData(); input.value = ''; if (durInput) durInput.value = '';
  selectFlag(4); dpClear(); renderTodos(); updateBadge();
}

function toggleTodo(id) {
const t = data.todos.find(t => t.id === id);
if (t) {
  t.done = !t.done;
  // 热力图由 todos 派生，无需单独维护计数
  saveData(); renderTodos(); updateBadge();
}
}

function deleteTodo(id) {
  data.todos = data.todos.filter(t => t.id !== id);
  saveData(); renderTodos(); updateBadge();
}

function getFilteredTodos() {
  const todayStr = today();
  switch (currentTodoFilter) {
    case 'today': return data.todos.filter(t => t.date === todayStr && !t.done);
    case 'week': {
      const { start, end } = getUpcomingWeekRange();
      return data.todos.filter(t => !t.done && t.date >= start && t.date <= end);
    }
    case 'inbox': return data.todos.filter(t => !t.done && (!t.flag || t.flag === 4));
    case 'done': return data.todos.filter(t => t.done);
    default: return data.todos;
  }
}

function renderFlagIcon(flag, size) {
  size = size || 14;
  if (!flag || flag >= 4) return '';
  const c = FLAG_COLORS[flag];
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${c}" stroke="${c}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`;
}

function renderTodoItem(t) {
  const todayStr = today();
  const isOverdue = !t.done && t.date < todayStr;
  return `<div class="todo-item ${t.done?'done':''}">
    <button type="button" class="todo-checkbox ${t.done?'checked':''}" onclick="toggleTodo(${t.id})" aria-pressed="${t.done ? 'true' : 'false'}" aria-label="${t.done ? '标记为未完成' : '标记为已完成'}">${t.done?ICONS.check:''}</button>
    <span class="todo-text">${escHtml(t.text)}</span>
    <span class="todo-flag-icon">${renderFlagIcon(t.flag)}</span>
    <span class="todo-meta">
      <span class="todo-date${isOverdue?' overdue':''}">${escHtml(t.date)}</span>
      ${t.time ? `<span class="todo-time">${escHtml(t.time)}</span>` : ''}
      ${t.duration ? `<span class="todo-duration">${escHtml(formatDurationText(t.duration))}</span>` : ''}
    </span>
    <button type="button" class="todo-edit" onclick="openEditTodo(${t.id}, event)" aria-label="编辑待办" title="编辑">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
    </button>
    <button class="todo-delete" onclick="deleteTodo(${t.id})" aria-label="删除待办" title="删除">×</button>
  </div>`;
}

function renderTodos() {
  const list = document.getElementById('todo-list');
  const todos = getFilteredTodos();
  const sorted = [...todos].sort((a,b) => {
    if (a.done !== b.done) return a.done ? 1 : -1;
    // Sort by flag priority: 1 > 2 > 3 > 4
    const fa = a.flag || 4, fb = b.flag || 4;
    if (fa !== fb) return fa - fb;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  if (sorted.length === 0) {
    list.innerHTML = `<div class="empty-state"><div class="empty-icon">${ICONS.edit}</div><p>暂无待办事项</p><p class="empty-sub">在上方输入框添加新任务</p></div>`;
  } else {
    // Group: overdue first, then active, then done
    const todayStr = today();
    const overdue = sorted.filter(t => !t.done && t.date < todayStr);
    const active = sorted.filter(t => !t.done && t.date >= todayStr);
    const done = sorted.filter(t => t.done);
    let html = '';
    if (overdue.length > 0) {
      html += `<div class="todo-section-label"><span style="color:var(--error)">已过期</span><span class="section-count">${overdue.length}</span></div>`;
      html += overdue.map(t => renderTodoItem(t)).join('');
    }
    if (active.length > 0) {
      if (overdue.length > 0) html += `<div class="todo-section-label">待完成<span class="section-count">${active.length}</span></div>`;
      html += active.map(t => renderTodoItem(t)).join('');
    }
    if (done.length > 0 && currentTodoFilter !== 'done') {
      html += `<div class="todo-section-label" style="color:var(--text-tertiary)">已完成<span class="section-count">${done.length}</span></div>`;
      html += done.map(t => renderTodoItem(t)).join('');
    } else if (currentTodoFilter === 'done') {
      html += done.map(t => renderTodoItem(t)).join('');
    }
    list.innerHTML = html;
  }
  updateSidebarCounts();
}

function updateSidebarCounts() {
  const todayStr = today();
  const week = getUpcomingWeekRange();
  const allUndone = data.todos.filter(t => !t.done);
  document.getElementById('filter-count-all').textContent = data.todos.length;
  document.getElementById('filter-count-today').textContent = allUndone.filter(t => t.date === todayStr).length;
  document.getElementById('filter-count-week').textContent = allUndone.filter(t => t.date >= week.start && t.date <= week.end).length;
  document.getElementById('filter-count-inbox').textContent = allUndone.filter(t => !t.flag || t.flag === 4).length;
  document.getElementById('filter-count-done').textContent = data.todos.filter(t => t.done).length;
}

function updateBadge() {
  document.getElementById('todo-badge').textContent = data.todos.filter(t => !t.done && t.date===today()).length;
}

// ================================================================
//  CALENDAR（月视图 / 周视图：时间在上 / 时间在左，列宽可调并记住）
// ================================================================
const CAL_SETTINGS_KEY = 'tasknote_calendar_settings_v1';
const CAL_DEFAULTS = { view: 'month', weekLayout: 'top', dayColW: 112, hourW: 52, minColW: 110 };
const CAL_RANGES = { dayColW: [80, 180], hourW: [40, 90], minColW: [96, 190] };
const CAL_HOUR_H = 48;
const CAL_WEEKDAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
const CAL_CHECK_SVG = '<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>';

const calPad = n => String(n).padStart(2, '0');
const calYmd = d => `${d.getFullYear()}-${calPad(d.getMonth() + 1)}-${calPad(d.getDate())}`;
const calParseYmd = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
const calAddDays = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; };
const calStartOfWeek = d => calAddDays(d, -((d.getDay() + 6) % 7));
const calFmtHM = min => `${calPad(Math.floor(min / 60))}:${calPad(min % 60)}`;
const calPri = t => t.flag === 1 ? ' p-high' : t.flag === 2 ? ' p-medium' : '';

function calTimeToMin(s) {
  if (!s) return null;
  const p = String(s).split(':').map(Number);
  if (!Number.isFinite(p[0]) || !Number.isFinite(p[1])) return null;
  return Math.max(0, Math.min(1440, p[0] * 60 + p[1]));
}

function calTasksOn(dateStr) {
  return data.todos.filter(t => t && t.date === dateStr).sort((a, b) => {
    if (!!a.done !== !!b.done) return a.done ? 1 : 0;
    const am = calTimeToMin(a.time), bm = calTimeToMin(b.time);
    if (am === null && bm === null) return String(a.createdAt || '').localeCompare(String(b.createdAt || ''));
    if (am === null) return 1;
    if (bm === null) return -1;
    return am - bm;
  });
}

const calState = {
  view: CAL_DEFAULTS.view, cursor: new Date(), selected: '', selectedTaskId: null,
  addTime: '', weekLayout: CAL_DEFAULTS.weekLayout,
  dayColW: CAL_DEFAULTS.dayColW, hourW: CAL_DEFAULTS.hourW, minColW: CAL_DEFAULTS.minColW,
  hScroll: null, weekScroll: null, bound: false
};

function calClamp(key, val) {
  const [lo, hi] = CAL_RANGES[key];
  const n = Math.round(Number(val));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : CAL_DEFAULTS[key];
}

function loadCalendarSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem(CAL_SETTINGS_KEY) || 'null');
    if (!raw || typeof raw !== 'object') return;
    if (raw.view === 'month' || raw.view === 'week') calState.view = raw.view;
    if (raw.weekLayout === 'top' || raw.weekLayout === 'left') calState.weekLayout = raw.weekLayout;
    calState.dayColW = calClamp('dayColW', raw.dayColW === undefined ? CAL_DEFAULTS.dayColW : raw.dayColW);
    calState.hourW = calClamp('hourW', raw.hourW === undefined ? CAL_DEFAULTS.hourW : raw.hourW);
    calState.minColW = calClamp('minColW', raw.minColW === undefined ? CAL_DEFAULTS.minColW : raw.minColW);
  } catch (e) { /* 本地存储不可用时使用默认值 */ }
}

function saveCalendarSettings() {
  try {
    localStorage.setItem(CAL_SETTINGS_KEY, JSON.stringify({
      view: calState.view, weekLayout: calState.weekLayout,
      dayColW: calState.dayColW, hourW: calState.hourW, minColW: calState.minColW
    }));
  } catch (e) { /* 忽略写入失败 */ }
}

function renderCalendarTitle() {
  const el = document.getElementById('cal-title');
  if (!el) return;
  const cur = calState.cursor;
  if (calState.view === 'month') {
    el.textContent = `${cur.getFullYear()}年${cur.getMonth() + 1}月`;
    return;
  }
  const mon = calStartOfWeek(cur), sun = calAddDays(mon, 6);
  const sameM = mon.getMonth() === sun.getMonth() && mon.getFullYear() === sun.getFullYear();
  if (sameM) el.textContent = `${mon.getFullYear()}年${mon.getMonth() + 1}月${mon.getDate()}日 – ${sun.getDate()}日`;
  else if (mon.getFullYear() === sun.getFullYear()) el.textContent = `${mon.getFullYear()}年${mon.getMonth() + 1}月${mon.getDate()}日 – ${sun.getMonth() + 1}月${sun.getDate()}日`;
  else el.textContent = `${mon.getFullYear()}年${mon.getMonth() + 1}月${mon.getDate()}日 – ${sun.getFullYear()}年${sun.getMonth() + 1}月${sun.getDate()}日`;
}

function renderCalendar() {
  const monthView = document.getElementById('month-view');
  const weekView = document.getElementById('week-view');
  if (!monthView || !weekView) return;
  if (!calState.selected) calState.selected = today();
  renderCalendarTitle();
  monthView.hidden = calState.view !== 'month';
  weekView.hidden = calState.view !== 'week';
  document.querySelectorAll('.seg-btn[data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === calState.view));
  if (calState.view === 'month') renderCalendarMonth(); else renderCalendarWeek();
  renderCalendarSidebar();
}

function shiftCalendar(dir) {
  if (calState.view === 'month') calState.cursor = new Date(calState.cursor.getFullYear(), calState.cursor.getMonth() + dir, 1);
  else calState.cursor = calAddDays(calState.cursor, 7 * dir);
  renderCalendar();
}

function calSelectDate(dateStr, taskId) {
  calState.selected = dateStr;
  calState.selectedTaskId = taskId || null;
  renderCalendar();
}

function calGoToday() {
  const n = new Date();
  calState.cursor = new Date(n.getFullYear(), n.getMonth(), n.getDate());
  calState.selected = today();
  calState.selectedTaskId = null;
  calState.addTime = '';
  renderCalendar();
}

/* ============ 月视图 ============ */
function renderCalendarMonth() {
  const grid = document.getElementById('m-grid');
  if (!grid) return;
  const y = calState.cursor.getFullYear(), m = calState.cursor.getMonth();
  const first = new Date(y, m, 1), last = new Date(y, m + 1, 0);
  const offset = (first.getDay() + 6) % 7;
  const total = Math.ceil((offset + last.getDate()) / 7) * 7;
  const todayStr = today();
  let html = '';
  for (let i = 0; i < total; i++) {
    const d = calAddDays(first, i - offset);
    const ds = calYmd(d);
    const other = d.getMonth() !== m;
    const tasks = calTasksOn(ds);
    let chips = '';
    tasks.slice(0, 3).forEach(t => {
      const hm = t.time ? t.time.slice(0, 5) : '';
      chips += '<div class="m-chip' + calPri(t) + (t.done ? ' done' : '') + '">' +
        (hm ? '<span class="ct">' + hm + '</span>' : '') +
        '<span class="cname">' + escHtml(t.text) + '</span></div>';
    });
    if (tasks.length > 3) chips += '<div class="m-more">+' + (tasks.length - 3) + ' 更多</div>';
    const cls = 'm-cell' + (other ? ' other' : '') + (ds === todayStr ? ' today' : '') + (ds === calState.selected ? ' selected' : '');
    html += '<div class="' + cls + '" data-date="' + ds + '" onclick="calSelectDate(\'' + ds + '\')">' +
      '<div class="m-head"><span class="m-num">' + d.getDate() + '</span>' +
      '<button class="m-add" title="添加到这一天" onclick="event.stopPropagation();calQuickAdd(\'' + ds + '\')"><svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button></div>' +
      '<div class="m-chips">' + chips + '</div></div>';
  }
  grid.innerHTML = html;
}

/* ============ 周视图：公共入口 + 列宽设置 ============ */
function renderCalendarWeek() {
  const isTop = calState.weekLayout === 'top';
  const topEl = document.getElementById('week-top');
  const leftEl = document.getElementById('week-left');
  if (topEl) topEl.hidden = !isTop;
  if (leftEl) leftEl.hidden = isTop;
  document.querySelectorAll('.wl-btn').forEach(b => b.classList.toggle('active', b.dataset.layout === calState.weekLayout));
  syncCalendarWeekSettings();
  if (isTop) renderCalendarWeekTop(); else renderCalendarWeekLeft();
}

function syncCalendarWeekSettings() {
  const isTop = calState.weekLayout === 'top';
  const setHidden = (id, hidden) => { const el = document.getElementById(id); if (el) el.hidden = hidden; };
  setHidden('wp-row-daycol', !isTop);
  setHidden('wp-row-hour', !isTop);
  setHidden('wp-row-mincol', isTop);
  const setVal = (id, value) => { const el = document.getElementById(id); if (el) el.value = value; };
  setVal('wp-daycol', calState.dayColW);
  setVal('wp-hour', calState.hourW);
  setVal('wp-mincol', calState.minColW);
  const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
  setText('wp-val-daycol', calState.dayColW + 'px');
  setText('wp-val-hour', calState.hourW + 'px');
  setText('wp-val-mincol', calState.minColW + 'px');
  setText('wp-note', isTop
    ? '左侧日期列可调宽；时间轴超出卡片宽度时横向滚动，默认定位在 07:00 附近。'
    : '每天列宽不小于该值；7 列放不下时出现横向滚动，不再挤压任务文字。');
}

/* ============ 周视图：时间在上（星期/日期在左列） ============ */
function renderCalendarWeekTop() {
  const mon = calStartOfWeek(calState.cursor);
  const days = Array.from({ length: 7 }, (_, i) => calAddDays(mon, i));
  const dayW = calState.dayColW, hw = calState.hourW;
  const todayStr = today();

  const headEl = document.getElementById('wh-head');
  const bodyEl = document.getElementById('wh-body');
  const innerEl = document.getElementById('wh-inner');
  const scroller = document.getElementById('wh-scroll');
  if (!headEl || !bodyEl || !innerEl || !scroller) return;

  let head = '<div class="wh-corner" style="width:' + dayW + 'px">时间</div>';
  for (let h = 0; h < 24; h++) {
    head += '<div class="wh-hcell" style="width:' + hw + 'px;flex-basis:' + hw + 'px">' + calPad(h) + ':00</div>';
  }
  headEl.innerHTML = head;
  innerEl.style.width = (dayW + 24 * hw) + 'px';

  const now = new Date();
  const nowMins = now.getHours() * 60 + now.getMinutes();
  const laneGap = 4, padY = 5, rowH = 68;
  let body = '';

  days.forEach(d => {
    const ds = calYmd(d);
    const isToday = ds === todayStr;
    const all = calTasksOn(ds);
    const untimed = all.filter(t => !t.time);
    const timed = all.filter(t => !!t.time);

    const dcls = 'wh-day' + (isToday ? ' today' : '') + (ds === calState.selected ? ' selected' : '');
    let dcell = '<div class="' + dcls + '" style="width:' + dayW + 'px" onclick="calSelectDate(\'' + ds + '\')">' +
      '<div class="hd-top"><span class="hd-name">' + CAL_WEEKDAYS[(d.getDay() + 6) % 7] + '</span><span class="hd-num">' + d.getDate() + '</span></div>';
    if (untimed.length) {
      const doneN = untimed.filter(t => t.done).length;
      dcell += '<div class="hd-allday" title="' + escHtml(untimed.map(t => t.text).join('、')) + '">全天 ' + untimed.length + ' 项' + (doneN ? ' · 完成 ' + doneN : '') + '</div>';
    }
    dcell += '</div>';

    const items = timed.map(t => {
      const start = calTimeToMin(t.time);
      const dur = t.duration || 45;
      return { t: t, start: start, dur: dur, end: Math.min(start + dur, 1440) };
    }).sort((a, b) => a.start - b.start || b.end - a.end);

    const lanes = [];
    items.forEach(it => {
      let li = -1;
      for (let i = 0; i < lanes.length; i++) { if (lanes[i] <= it.start) { li = i; break; } }
      if (li < 0) { li = lanes.length; lanes.push(it.end); } else { lanes[li] = it.end; }
      it.lane = li;
    });
    const laneCount = Math.max(1, lanes.length);
    const blockH = Math.max(20, (rowH - padY * 2 - (laneCount - 1) * laneGap) / laneCount);
    let blocks = '';
    items.forEach(it => {
      const t = it.t;
      const left = it.start / 60 * hw;
      const width = Math.max(20, it.dur / 60 * hw - 3);
      const compact = blockH < 34 || width < 64;
      const top = padY + it.lane * (blockH + laneGap);
      const endMin = Math.min(it.start + (t.duration || 45), 1440);
      const timeTxt = t.time.slice(0, 5) + '–' + calFmtHM(endMin);
      blocks += '<div class="w-task wh-task' + calPri(t) + (t.done ? ' done' : '') + (compact ? ' compact' : '') +
        '" style="top:' + top + 'px;height:' + blockH + 'px;left:' + left + 'px;width:' + width + 'px"' +
        ' onclick="event.stopPropagation();calSelectDate(\'' + ds + '\',' + t.id + ')" title="' + escHtml(t.text) + ' ' + timeTxt + '">' +
        '<div class="wt-title">' + escHtml(t.text) + '</div><div class="wt-time">' + timeTxt + '</div></div>';
    });

    const trackStyle = 'width:' + (24 * hw) + 'px;background-size:' + hw + 'px 100%,' + (hw / 2) + 'px 100%';
    let track = '<div class="wh-track' + (isToday ? ' today' : '') + '" style="' + trackStyle + '" onclick="calSlotAddTop(event,this,\'' + ds + '\')">' + blocks;
    if (isToday) track += '<div class="wh-now" style="left:' + (nowMins / 60 * hw) + 'px"></div>';
    track += '</div>';

    body += '<div class="wh-row">' + dcell + track + '</div>';
  });

  bodyEl.innerHTML = body;
  scroller.scrollLeft = calState.hScroll == null ? 7 * hw : calState.hScroll;
}

function calSlotAddTop(e, el, ds) {
  const rect = el.getBoundingClientRect();
  const x = e.clientX - rect.left;
  let mins = Math.floor((x / calState.hourW) * 60 / 30) * 30;
  mins = Math.max(0, Math.min(23 * 60 + 30, mins));
  calState.selected = ds;
  calState.selectedTaskId = null;
  calState.addTime = calFmtHM(mins);
  renderCalendar();
  setTimeout(() => { const inp = document.getElementById('dp-add-text'); if (inp) inp.focus(); }, 0);
}

/* ============ 周视图：时间在左（星期/日期在上，可横向滚动） ============ */
function renderCalendarWeekLeft() {
  const mon = calStartOfWeek(calState.cursor);
  const days = Array.from({ length: 7 }, (_, i) => calAddDays(mon, i));
  const todayStr = today();

  const headEl = document.getElementById('w-head');
  const adEl = document.getElementById('w-allday');
  const gridEl = document.getElementById('w-grid');
  const scrollEl = document.getElementById('w-scroll');
  const vinnerEl = document.getElementById('w-vinner');
  if (!headEl || !adEl || !gridEl || !scrollEl || !vinnerEl) return;

  // 星期表头
  let head = '<div class="w-corner"></div>';
  days.forEach(d => {
    const ds = calYmd(d);
    const cls = 'w-dayhead' + (ds === todayStr ? ' today' : '') + (ds === calState.selected ? ' selected' : '');
    head += '<button class="' + cls + '" onclick="calSelectDate(\'' + ds + '\')"><span class="wd-name">' + CAL_WEEKDAYS[(d.getDay() + 6) % 7] + '</span><span class="wd-num">' + d.getDate() + '</span></button>';
  });
  headEl.innerHTML = head;

  // 全天事项行
  let hasAllDay = false, adHtml = '<div class="wa-label">全天</div>';
  days.forEach(d => {
    const ds = calYmd(d);
    const arr = calTasksOn(ds).filter(t => !t.time);
    if (arr.length) hasAllDay = true;
    let chips = arr.slice(0, 2).map(t => '<div class="wa-chip' + calPri(t) + (t.done ? ' done' : '') + '" onclick="event.stopPropagation();calSelectDate(\'' + ds + '\',' + t.id + ')">' + escHtml(t.text) + '</div>').join('');
    if (arr.length > 2) chips += '<div class="wa-more">+' + (arr.length - 2) + '</div>';
    adHtml += '<div class="wa-cell" onclick="calQuickAdd(\'' + ds + '\')">' + chips + '</div>';
  });
  adEl.hidden = !hasAllDay;
  adEl.innerHTML = hasAllDay ? adHtml : '';

  // 时间网格
  const H = CAL_HOUR_H * 24;
  let grid = '<div class="w-gutter" style="height:' + H + 'px">';
  for (let h = 1; h < 24; h++) grid += '<div class="w-hour-label" style="top:' + (h * CAL_HOUR_H) + 'px">' + calPad(h) + ':00</div>';
  grid += '</div>';

  days.forEach(d => {
    const ds = calYmd(d);
    const timed = calTasksOn(ds).filter(t => !!t.time);
    const items = timed.map(t => {
      const start = calTimeToMin(t.time);
      const dur = t.duration || 45;
      return { t: t, start: start, dur: dur, end: Math.min(start + dur, 1440) };
    }).sort((a, b) => a.start - b.start || b.end - a.end);
    const lanes = [];
    items.forEach(it => {
      let li = lanes.findIndex(end => end <= it.start);
      if (li < 0) { li = lanes.length; lanes.push(it.end); } else { lanes[li] = it.end; }
      it.lane = li;
    });
    const laneCount = Math.max(1, lanes.length);
    let blocks = '';
    items.forEach(it => {
      const top = it.start / 60 * CAL_HOUR_H;
      const height = Math.max(28, Math.min(it.dur / 60 * CAL_HOUR_H, H - top));
      const compact = height < 40;
      const lw = 100 / laneCount;
      const t = it.t;
      const endMin = Math.min(it.start + (t.duration || 45), 1440);
      const timeTxt = t.time.slice(0, 5) + '–' + calFmtHM(endMin);
      blocks += '<div class="w-task' + calPri(t) + (t.done ? ' done' : '') + (compact ? ' compact' : '') +
        '" style="top:' + top + 'px;height:' + height + 'px;left:calc(' + (it.lane * lw) + '% + 2px);width:calc(' + lw + '% - 4px)"' +
        ' onclick="event.stopPropagation();calSelectDate(\'' + ds + '\',' + t.id + ')" title="' + escHtml(t.text) + '">' +
        '<div class="wt-title">' + escHtml(t.text) + '</div><div class="wt-time">' + timeTxt + '</div></div>';
    });
    grid += '<div class="w-col' + (ds === todayStr ? ' today' : '') + '" style="height:' + H + 'px" onclick="calSlotAddLeft(event,this,\'' + ds + '\')">' + blocks + '</div>';
  });

  // 当前时间线
  const now = new Date();
  if (days.some(d => calYmd(d) === calYmd(now))) {
    const mins = now.getHours() * 60 + now.getMinutes();
    grid += '<div class="w-now" style="top:' + (mins / 60 * CAL_HOUR_H) + 'px"></div>';
  }

  gridEl.innerHTML = grid;
  vinnerEl.style.minWidth = (56 + 7 * calState.minColW) + 'px';
  scrollEl.scrollTop = calState.weekScroll == null ? 7.5 * CAL_HOUR_H : calState.weekScroll;
}

function calSlotAddLeft(e, el, ds) {
  const rect = el.getBoundingClientRect();
  const y = e.clientY - rect.top;
  let mins = Math.floor((y / CAL_HOUR_H) * 60 / 30) * 30;
  mins = Math.max(0, Math.min(23 * 60 + 30, mins));
  calState.selected = ds;
  calState.selectedTaskId = null;
  calState.addTime = calFmtHM(mins);
  renderCalendar();
  setTimeout(() => { const inp = document.getElementById('dp-add-text'); if (inp) inp.focus(); }, 0);
}

function calQuickAdd(ds) {
  calState.selected = ds;
  calState.selectedTaskId = null;
  calState.addTime = '';
  renderCalendar();
  const inp = document.getElementById('dp-add-text');
  if (inp) inp.focus();
}

/* ============ 右侧当日详情 ============ */
function renderCalendarSidebar() {
  const panel = document.getElementById('day-panel');
  if (!panel) return;
  const ds = calState.selected || today();
  const d = calParseYmd(ds);
  const list = calTasksOn(ds);
  const doneCount = list.filter(t => t.done).length;
  const wd = CAL_WEEKDAYS[(d.getDay() + 6) % 7];
  const isToday = ds === today();

  let html = '<div class="dp-date">' + (d.getMonth() + 1) + '月' + d.getDate() + '日' +
    '<span style="font-size:13px;font-weight:600;color:var(--text-tertiary)">' + wd + '</span>' +
    (isToday ? '<span class="dp-badge">今天</span>' : '') + '</div>';
  html += '<div class="dp-sub">' + (list.length ? ('共 ' + list.length + ' 项 · 已完成 ' + doneCount + ' 项') : '这一天还没有安排') + '</div>';
  html += '<div class="dp-add">' +
    '<input type="text" id="dp-add-text" placeholder="添加任务到这一天…" onkeydown="if(isSubmitEnter(event))calAddTask()">' +
    '<input type="time" id="dp-add-time" step="1" value="' + (calState.addTime || '') + '" onchange="calSetAddTime(this.value)">' +
    '<button class="dp-add-btn" onclick="calAddTask()" title="添加" aria-label="添加任务"><svg viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button></div>';

  if (!list.length) {
    html += '<div class="dp-empty"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="3"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>这一天是空的<br>在上方输入框添加一项，或切换到周视图点空白时段</div>';
  } else {
    html += '<div class="dp-list">';
    list.forEach(t => {
      let tags = '';
      if (t.time) tags += '<span class="dp-tag time">' + t.time.slice(0, 5) + '</span>';
      if (t.duration) tags += '<span class="dp-tag dur">' + escHtml(formatDurationText(t.duration)) + '</span>';
      if (t.flag === 1) tags += '<span class="dp-tag p-high">高优先级</span>';
      if (t.flag === 2) tags += '<span class="dp-tag p-medium">中优先级</span>';
      if (!t.time) tags += '<span class="dp-tag">全天</span>';
      const cls = 'dp-item' + (t.done ? ' done' : '') + (t.id === calState.selectedTaskId ? ' selected' : '');
      html += '<div class="' + cls + '" onclick="calSelectDate(\'' + ds + '\',' + t.id + ')">' +
        '<button class="dp-check" onclick="event.stopPropagation();calToggleTodo(' + t.id + ')" title="切换完成" aria-label="切换完成">' + CAL_CHECK_SVG + '</button>' +
        '<div class="dp-body"><div class="dp-text">' + escHtml(t.text) + '</div><div class="dp-meta">' + tags + '</div></div>' +
        '<button class="dp-edit" onclick="event.stopPropagation();openEditTodo(' + t.id + ')" title="编辑任务" aria-label="编辑任务">' +
        '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></button></div>';
    });
    html += '</div>';
  }
  html += '<div class="dp-hint"><b>交互说明</b>：点圆圈勾选完成，点铅笔可编辑；月视图日期格悬停右上角出现 + 可快速添加；周视图点击空白时段会按 30 分钟取整自动填入时间。</div>';
  panel.innerHTML = html;
}

function calSetAddTime(v) { calState.addTime = v || ''; }

function calToggleTodo(id) {
  const t = data.todos.find(x => x.id === id);
  if (!t) return;
  t.done = !t.done;
  saveData();
  updateBadge();
  renderCalendar();
}

function calAddTask() {
  const inp = document.getElementById('dp-add-text');
  if (!inp) return;
  const text = (inp.value || '').trim();
  if (!text) { inp.focus(); return; }
  const timeInp = document.getElementById('dp-add-time');
  let time = (timeInp && timeInp.value) || calState.addTime || '';
  if (/^\d{2}:\d{2}$/.test(time)) time += ':00';
  if (!/^\d{2}:\d{2}:\d{2}$/.test(time)) time = null;
  data.todos.push({
    id: genId(), text, flag: 4,
    date: calState.selected || today(), time,
    duration: null, done: false, createdAt: new Date().toISOString()
  });
  saveData();
  calState.addTime = '';
  updateBadge();
  renderCalendar();
  const again = document.getElementById('dp-add-text');
  if (again) again.focus();
}

/* ============ 周视图控件与事件绑定 ============ */
function bindCalendarEvents() {
  if (calState.bound) return;
  calState.bound = true;

  const on = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };
  on('btn-prev', 'click', () => shiftCalendar(-1));
  on('btn-next', 'click', () => shiftCalendar(1));
  on('btn-today', 'click', calGoToday);

  document.querySelectorAll('.seg-btn[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (calState.view === btn.dataset.view) return;
      calState.view = btn.dataset.view;
      calState.cursor = calParseYmd(calState.selected || today());
      calState.hScroll = null;
      saveCalendarSettings();
      renderCalendar();
    });
  });

  document.querySelectorAll('.wl-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (calState.weekLayout === btn.dataset.layout) return;
      calState.weekLayout = btn.dataset.layout;
      calState.hScroll = null;
      calState.weekScroll = null;
      saveCalendarSettings();
      renderCalendar();
    });
  });

  const wPop = document.getElementById('w-pop');
  const wSetBtn = document.getElementById('w-set-btn');
  if (wPop && wSetBtn) {
    wSetBtn.addEventListener('click', e => {
      e.stopPropagation();
      wPop.hidden = !wPop.hidden;
      wSetBtn.setAttribute('aria-expanded', String(!wPop.hidden));
    });
    wPop.addEventListener('click', e => e.stopPropagation());
    document.addEventListener('click', () => {
      if (!wPop.hidden) { wPop.hidden = true; wSetBtn.setAttribute('aria-expanded', 'false'); }
    });
  }

  const bindRange = (id, key) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', function () {
      calState[key] = calClamp(key, this.value);
      calState.hScroll = null;
      saveCalendarSettings();
      renderCalendar();
    });
  };
  bindRange('wp-daycol', 'dayColW');
  bindRange('wp-hour', 'hourW');
  bindRange('wp-mincol', 'minColW');

  on('wp-reset', 'click', () => {
    calState.dayColW = CAL_DEFAULTS.dayColW;
    calState.hourW = CAL_DEFAULTS.hourW;
    calState.minColW = CAL_DEFAULTS.minColW;
    calState.hScroll = null;
    saveCalendarSettings();
    renderCalendar();
  });

  on('wh-scroll', 'scroll', function () {
    if (calState.weekLayout === 'top') calState.hScroll = this.scrollLeft;
  });
  on('w-scroll', 'scroll', function () { calState.weekScroll = this.scrollTop; });
}

function initCalendar() {
  loadCalendarSettings();
  calState.cursor = new Date();
  calState.selected = today();
  calState.selectedTaskId = null;
  calState.addTime = '';
  calState.hScroll = null;
  calState.weekScroll = null;
  bindCalendarEvents();
}

window.calState = calState;

// ================================================================
//  HEATMAP
// ================================================================
let heatmapYear;
function initHeatmap() { heatmapYear = new Date().getFullYear(); }
function changeHeatmapYear(delta) { heatmapYear += delta; renderHeatmap(); }

function renderHeatmap() {
  document.getElementById('heatmap-year-label').textContent = heatmapYear;
  const mns = ['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月'];
  document.getElementById('heatmap-months').innerHTML = mns.map(m=>`<span>${m}</span>`).join('');

  const counts = getHeatmapCounts();
  const yearPrefix = String(heatmapYear) + '-';
  let total = 0, activeDays = 0, maxDay = 0;
  Object.keys(counts).forEach(k => {
    if (!k.startsWith(yearPrefix)) return;
    const v = counts[k];
    if (v > 0) { total += v; activeDays++; maxDay = Math.max(maxDay, v); }
  });
  const hasData = total > 0;

  const grid = document.getElementById('heatmap-grid');
  const jan1 = new Date(heatmapYear,0,1);
  const dec31 = new Date(heatmapYear,11,31);
  const startDay = (jan1.getDay()+6)%7;
  let html = '';
  let d = new Date(jan1); d.setDate(d.getDate()-startDay);
  const now = new Date();

  while (d <= dec31 || d.getDay() !== 1) {
    if ((d.getDay()+6)%7 === 0) html += '<div class="heatmap-week">';
    const ds = formatDate(d);
    const count = counts[ds] || 0;
    const lv = count===0?0:count<=2?1:count<=4?2:count<=6?3:4;
    if (d.getFullYear()!==heatmapYear || d > now) {
      html += '<div class="heatmap-cell" style="background:transparent;cursor:default"></div>';
    } else {
      html += `<div class="heatmap-cell level-${lv}" onmouseenter="showTooltip(event,'${ds}: 完成 ${count} 项')" onmouseleave="hideTooltip()"></div>`;
    }
    if ((d.getDay()+6)%7 === 6) html += '</div>';
    d.setDate(d.getDate()+1);
    if (d > dec31 && (d.getDay()+6)%7 === 0) break;
  }
  grid.innerHTML = html;

  // 当前年份显示“当前连续”；查看其他年份时改为“该年最长连续”，避免口径错位
  const isCurrentYear = heatmapYear === now.getFullYear();
  let currentStreak = 0;
  let yearBest = 0;
  if (isCurrentYear) {
    const sd = new Date();
    while(true) { const sds=formatDate(sd); if ((counts[sds]||0)>0){currentStreak++;sd.setDate(sd.getDate()-1);}else break; }
  } else if (heatmapYear < now.getFullYear()) {
    let run = 0;
    const cur = new Date(jan1);
    while (cur <= dec31) {
      if ((counts[formatDate(cur)]||0) > 0) { run++; if (run > yearBest) yearBest = run; }
      else run = 0;
      cur.setDate(cur.getDate()+1);
    }
  }

  const streakHtml = isCurrentYear
    ? `<div class="heatmap-stat"><div class="hstat-value">${currentStreak}</div><div class="hstat-label">当前连续</div></div>`
    : `<div class="heatmap-stat"><div class="hstat-value">${yearBest}</div><div class="hstat-label">该年最长连续</div></div>`;

  let statsHtml = `
    <div class="heatmap-stat"><div class="hstat-value">${total}</div><div class="hstat-label">全年完成</div></div>
    <div class="heatmap-stat"><div class="hstat-value">${activeDays}</div><div class="hstat-label">活跃天数</div></div>
    <div class="heatmap-stat"><div class="hstat-value">${maxDay}</div><div class="hstat-label">单日最高</div></div>
    ${streakHtml}`;
  if (!hasData) {
    statsHtml += `<div style="grid-column:1/-1;text-align:center;padding:16px 0 0">
      <p style="font-size:13px;color:var(--text-tertiary);font-weight:500">这一年还没有记录，从完成第一个待办开始点亮你的热力图吧</p>
      <span class="empty-action" onclick="switchPage('todo')">去添加任务</span>
    </div>`;
  }
  document.getElementById('heatmap-stats').innerHTML = statsHtml;
}

// ================================================================
//  OKR
// ================================================================
let currentOkrLevel = 'year';

function switchOkrLevel(level) {
currentOkrLevel = level;
document.querySelectorAll('.okr-level-tab').forEach(t => {
  const isActive = t.dataset.level === level;
  t.classList.toggle('active', isActive);
  t.setAttribute('aria-selected', isActive ? 'true' : 'false');
});
renderOkrs();
}

function showAddOkr() { document.getElementById('okr-add-area').style.display = 'block'; }
function hideAddOkr() {
  document.getElementById('okr-add-area').style.display = 'none';
  document.getElementById('okr-obj-input').value = '';
  document.getElementById('okr-desc-input').value = '';
}

function addOkr() {
  const obj = document.getElementById('okr-obj-input').value.trim();
  if (!obj) return;
  const desc = document.getElementById('okr-desc-input').value.trim();
  data.okrs.push({ id: genId(), objective: obj, description: desc, level: currentOkrLevel, krs: [], createdAt: new Date().toISOString() });
  saveData(); hideAddOkr(); renderOkrs();
}

function addKr(okrId) {
  const input = document.getElementById('kr-input-' + okrId);
  const text = input.value.trim(); if (!text) return;
  const okr = data.okrs.find(o => o.id === okrId);
  if (okr) { okr.krs.push({ id: genId(), text, progress: 0 }); saveData(); renderOkrs(); }
}

function updateKrProgress(okrId, krId, value) {
  const okr = data.okrs.find(o => o.id === okrId);
  if (okr) { const kr = okr.krs.find(k => k.id === krId); if (kr) { kr.progress = Math.min(100, Math.max(0, parseInt(value)||0)); saveData(); renderOkrs(); } }
}

function deleteOkr(okrId) {
  if (!confirm('确认删除这个目标吗？')) return;
  data.okrs = data.okrs.filter(o => o.id !== okrId); saveData(); renderOkrs();
}

function deleteKr(okrId, krId) {
  const okr = data.okrs.find(o => o.id === okrId);
  if (okr) { okr.krs = okr.krs.filter(k => k.id !== krId); saveData(); renderOkrs(); }
}

function renderOkrs() {
  const container = document.getElementById('okr-list');
  const okrs = data.okrs.filter(o => o.level === currentOkrLevel);
  if (okrs.length === 0) {
    const labels = {year:'年度',quarter:'季度',month:'月度',week:'周'};
    container.innerHTML = `<div class="empty-state"><div class="empty-icon">${ICONS.target}</div><p>暂无${labels[currentOkrLevel]}目标</p><p class="empty-sub">点击"新建目标"开始规划</p></div>`;
    return;
  }
  container.innerHTML = okrs.map(o => {
    const pct = o.krs.length ? Math.round(o.krs.reduce((s,k)=>s+k.progress,0)/o.krs.length) : 0;
    const iconKey = OKR_ICONS_KEYS[o.id % OKR_ICONS_KEYS.length];
    const icon = ICONS[iconKey];
    return `<div class="okr-card">
      <div class="okr-objective">
        <div class="okr-obj-icon">${icon}</div>
        <div class="okr-obj-text"><h4>${escHtml(o.objective)}</h4>${o.description?`<p>${escHtml(o.description)}</p>`:''}</div>
        <span style="font-size:22px;font-weight:800;color:var(--primary);margin-left:auto;letter-spacing:-0.02em">${pct}%</span>
        <button class="btn btn-sm btn-ghost" onclick="deleteOkr(${o.id})" style="color:var(--text-tertiary)">×</button>
      </div>
      <div class="okr-progress-bar"><div class="okr-progress-fill" style="width:${pct}%"></div></div>
      <div class="okr-krs">${o.krs.map(kr => {
        const st = kr.progress>=100?'done':kr.progress>0?'progress':'todo';
        return `<div class="okr-kr">
          <div class="okr-kr-status ${st}"></div>
          <span class="okr-kr-text">${escHtml(kr.text)}</span>
          <input class="okr-kr-range" type="range" min="0" max="100" value="${kr.progress}" oninput="updateKrProgress(${o.id},${kr.id},this.value)">
          <span class="okr-kr-percent">${kr.progress}%</span>
          <button class="btn btn-sm btn-ghost okr-kr-del" onclick="deleteKr(${o.id},${kr.id})" style="color:var(--text-tertiary);padding:2px 6px">×</button>
        </div>`;
      }).join('')}</div>
      <div class="okr-add-kr">
        <input type="text" id="kr-input-${o.id}" placeholder="添加关键结果 (KR)..." onkeydown="if(isSubmitEnter(event))addKr(${o.id})">
        <button class="btn btn-sm btn-secondary" onclick="addKr(${o.id})">+ KR</button>
      </div>
    </div>`;
  }).join('');
}

// ================================================================
//  KNOWLEDGE BASE — Feishu-style Enhanced
// ================================================================
let currentNoteId = null;
let currentCategoryId = null; // null = all notes
let kbSortMode = 'updated'; // 'updated' | 'created' | 'title'
let kbPreviewVisible = false;
let kbSearchQuery = ''; // 搜索关键字：状态化，重绘列表后仍生效
let noteUiTimer = null;      // 笔记列表/预览重绘防抖
let notePendingTs = false;   // 是否有待提交的 updatedAt 变更

// --- Category Management ---
function showAddCategory() {
  const body = document.getElementById('kb-tree-body');
  if (body.querySelector('.kb-cat-input')) return;
  const inp = document.createElement('input');
  inp.className = 'kb-cat-input'; inp.placeholder = '输入分类名称，回车确认';
  inp.onkeydown = function(e) {
    if (isSubmitEnter(e)) {
      const name = this.value.trim();
      if (name) {
        // 虚拟分类（收藏/未分类/搜索）下新建时作为顶级分类
        const parentId = typeof currentCategoryId === 'number' ? currentCategoryId : null;
        data.categories.push({ id: genId(), name, parentId, expanded: true });
        saveData();
      }
      this.remove(); renderCategoryTree();
    }
    if (e.key === 'Escape') this.remove();
  };
  body.appendChild(inp); inp.focus();
}

function updateKbListTitle() {
  const el = document.getElementById('kb-list-title');
  if (!el) return;
  if (currentCategoryId === '__starred__') el.textContent = '收藏笔记';
  else if (currentCategoryId === '__uncat__') el.textContent = '未分类';
  else if (typeof currentCategoryId === 'number') el.textContent = data.categories.find(c => c.id === currentCategoryId)?.name || '全部笔记';
  else el.textContent = '全部笔记';
}

function deleteCategory(catId, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  if (!confirm('删除此分类？分类下的笔记将移至"全部笔记"')) return;
  data.notes.forEach(n => { if (n.categoryId === catId) n.categoryId = null; });
  // Also handle child categories
  const removeChildren = (pid) => {
    const children = data.categories.filter(c => c.parentId === pid);
    children.forEach(ch => { data.notes.forEach(n => { if (n.categoryId === ch.id) n.categoryId = null; }); removeChildren(ch.id); });
    data.categories = data.categories.filter(c => c.parentId !== pid);
  };
  removeChildren(catId);
  data.categories = data.categories.filter(c => c.id !== catId);
  // 当前选中的分类（含被连带删除的子分类）已不存在时回到“全部笔记”
  if (typeof currentCategoryId === 'number' && !data.categories.some(c => c.id === currentCategoryId)) currentCategoryId = null;
  updateKbListTitle();
  saveData(); renderCategoryTree(); renderNoteList();
}

function toggleCategoryExpand(catId, e) {
  e.stopPropagation();
  const cat = data.categories.find(c => c.id === catId);
  if (cat) { cat.expanded = !cat.expanded; saveData(); renderCategoryTree(); }
}

function selectCategory(catId) {
  currentCategoryId = catId;
  updateKbListTitle();
  renderCategoryTree(); renderNoteList();
}

function renderCategoryTree() {
  const body = document.getElementById('kb-tree-body');
  const noteCountMap = {};
  data.notes.forEach(n => { const cid = n.categoryId || '__all__'; noteCountMap[cid] = (noteCountMap[cid] || 0) + 1; });

  let html = `<div class="kb-tree-item ${currentCategoryId===null?'active':''} all-notes" onclick="selectCategory(null)">
    <span class="tree-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></span>
    <span>全部笔记</span>
    <span class="tree-count">${data.notes.length}</span>
  </div>`;

  // Starred virtual category
  const starredCount = data.notes.filter(n => n.starred).length;
  if (starredCount > 0) {
    html += `<div class="kb-tree-item ${currentCategoryId==='__starred__'?'active':''}" onclick="selectCategory('__starred__')">
      <span class="tree-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>
      <span>收藏笔记</span>
      <span class="tree-count">${starredCount}</span>
    </div>`;
  }

  function renderLevel(parentId) {
    const cats = data.categories.filter(c => c.parentId === parentId);
    if (cats.length === 0) return '';
    let s = '';
    cats.forEach(cat => {
      const children = data.categories.filter(c => c.parentId === cat.id);
      const hasChildren = children.length > 0;
      const count = noteCountMap[cat.id] || 0;
      const expanded = cat.expanded !== false;
      s += `<div class="kb-tree-item ${currentCategoryId===cat.id?'active':''}" onclick="selectCategory(${cat.id})">
        ${hasChildren ? `<span class="tree-chevron ${expanded?'expanded':''}" onclick="toggleCategoryExpand(${cat.id},event)"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg></span>` : '<span style="width:14px"></span>'}
        <span class="tree-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/></svg></span>
        <span>${escHtml(cat.name)}</span>
        <span class="tree-count">${count}</span>
        <button type="button" class="tree-del" onclick="deleteCategory(${cat.id},event)" title="删除分类" aria-label="删除分类 ${escHtml(cat.name)}">×</button>
      </div>`;
      if (hasChildren) {
        s += `<div class="kb-tree-children ${expanded?'':'collapsed'}">${renderLevel(cat.id)}</div>`;
      }
    });
    return s;
  }
  html += renderLevel(null);

  // Uncategorized
  const uncatCount = data.notes.filter(n => !n.categoryId).length;
  if (uncatCount > 0 && data.categories.length > 0) {
    html += `<div class="kb-tree-item ${currentCategoryId==='__uncat__'?'active':''}" onclick="selectCategory('__uncat__')" style="margin-top:8px;opacity:0.7">
      <span class="tree-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg></span>
      <span>未分类</span>
      <span class="tree-count">${uncatCount}</span>
    </div>`;
  }

  body.innerHTML = html;
}

// --- Note CRUD ---
// 输入防抖：立即更新内存模型并落盘，列表/预览重绘与编辑时间延后合并执行
function onNoteInput(immediate) {
  if (!currentNoteId) return;
  const note = data.notes.find(n => n.id === currentNoteId);
  if (!note) return;
  note.title = document.getElementById('kb-title').value;
  note.content = document.getElementById('kb-content').value;
  saveData();
  notePendingTs = true;
  renderWordCountText((note.content || '').replace(/\s/g, '').length);
  if (immediate) {
    updateWordCount(note);
    updateEditTime(note);
    updatePreview();
  }
  if (noteUiTimer) clearTimeout(noteUiTimer);
  noteUiTimer = setTimeout(() => {
    noteUiTimer = null;
    commitNoteUi();
  }, 250);
}

function commitNoteUi() {
  if (!currentNoteId) { notePendingTs = false; return; }
  const note = data.notes.find(n => n.id === currentNoteId);
  if (!note) { notePendingTs = false; return; }
  if (notePendingTs) {
    note.updatedAt = new Date().toISOString();
    notePendingTs = false;
    saveData();
  }
  renderNoteList();
  updateWordCount(note);
  updateEditTime(note);
  updatePreview();
}

// 切换/新增/删除笔记前，把尚未提交的 updatedAt 应用到旧笔记并取消待执行重绘
function flushNoteEdit() {
  if (noteUiTimer) { clearTimeout(noteUiTimer); noteUiTimer = null; }
  if (notePendingTs && currentNoteId) {
    const note = data.notes.find(n => n.id === currentNoteId);
    if (note) { note.updatedAt = new Date().toISOString(); saveData(); }
  }
  notePendingTs = false;
}

function addNote() {
  flushNoteEdit();
  const note = {
    id: genId(), title: '无标题笔记', content: '', tags: [],
    categoryId: (typeof currentCategoryId === 'number') ? currentCategoryId : null,
    pinned: false, starred: false,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()
  };
  data.notes.unshift(note); currentNoteId = note.id;
  saveData(); renderNoteList(); renderCategoryTree(); loadNoteEditor(note);
}

function selectNote(id) {
  if (id === currentNoteId) return;
  flushNoteEdit();
  currentNoteId = id;
  const note = data.notes.find(n => n.id === id);
  if (note) loadNoteEditor(note);
  renderNoteList();
}

function loadNoteEditor(note) {
  document.getElementById('kb-title').value = note.title;
  document.getElementById('kb-content').value = note.content;
  renderNoteTags(note);
  updateWordCount(note);
  updateEditTime(note);
  updatePreview();
  // Update pin/star button states
  const pinBtn = document.getElementById('kb-pin-btn');
  const starBtn = document.getElementById('kb-star-btn');
  if (pinBtn) pinBtn.classList.toggle('active', !!note.pinned);
  if (starBtn) starBtn.classList.toggle('active', !!note.starred);
}

function deleteCurrentNote() {
  if (!currentNoteId) return;
  if (!confirm('确认删除这篇笔记吗？')) return;
  if (noteUiTimer) { clearTimeout(noteUiTimer); noteUiTimer = null; }
  notePendingTs = false;
  data.notes = data.notes.filter(n => n.id !== currentNoteId);
  currentNoteId = data.notes.length > 0 ? data.notes[0].id : null;
  saveData(); renderNoteList(); renderCategoryTree();
  if (currentNoteId) loadNoteEditor(data.notes.find(n => n.id === currentNoteId));
  else {
    document.getElementById('kb-title').value = '';
    document.getElementById('kb-content').value = '';
    document.getElementById('kb-tags').innerHTML = '';
    clearEditorFooter();
    updatePreview();
  }
}

function clearEditorFooter() {
  renderWordCountText(0);
  document.getElementById('kb-edit-time').innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> --';
}

// --- Pin / Star ---
function togglePin() {
  if (!currentNoteId) return;
  const note = data.notes.find(n => n.id === currentNoteId);
  if (note) { note.pinned = !note.pinned; saveData(); renderNoteList(); document.getElementById('kb-pin-btn').classList.toggle('active', note.pinned); }
}

function toggleStar() {
  if (!currentNoteId) return;
  const note = data.notes.find(n => n.id === currentNoteId);
  if (note) { note.starred = !note.starred; saveData(); renderNoteList(); renderCategoryTree(); document.getElementById('kb-star-btn').classList.toggle('active', note.starred); }
}

function toggleNotePin(id, e) { e.stopPropagation(); const n = data.notes.find(n => n.id === id); if (n) { n.pinned = !n.pinned; saveData(); renderNoteList(); if (id === currentNoteId) document.getElementById('kb-pin-btn').classList.toggle('active', n.pinned); } }
function toggleNoteStar(id, e) { e.stopPropagation(); const n = data.notes.find(n => n.id === id); if (n) { n.starred = !n.starred; saveData(); renderNoteList(); renderCategoryTree(); if (id === currentNoteId) document.getElementById('kb-star-btn').classList.toggle('active', n.starred); } }

// --- Sort ---
function toggleSortMode() {
  const modes = ['updated', 'created', 'title'];
  const labels = { updated: '最近编辑', created: '创建时间', title: '按标题' };
  const idx = modes.indexOf(kbSortMode);
  kbSortMode = modes[(idx + 1) % modes.length];
  document.getElementById('kb-sort-label').textContent = labels[kbSortMode];
  renderNoteList();
}

function getSortedNotes(notes) {
  const sorted = [...notes];
  // Pinned notes always on top
  sorted.sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    if (kbSortMode === 'updated') return new Date(b.updatedAt) - new Date(a.updatedAt);
    if (kbSortMode === 'created') return new Date(b.createdAt) - new Date(a.createdAt);
    if (kbSortMode === 'title') return a.title.localeCompare(b.title, 'zh');
    return 0;
  });
  return sorted;
}

// --- Tags ---
function addTagToNote(tag) {
  tag = tag.trim(); if (!tag || !currentNoteId) return;
  const note = data.notes.find(n => n.id === currentNoteId);
  if (!note) return;
  if (!Array.isArray(note.tags)) note.tags = [];
  if (!note.tags.includes(tag)) { note.tags.push(tag); saveData(); renderNoteTags(note); }
}

function removeTag(tag) {
  if (!currentNoteId) return;
  const note = data.notes.find(n => n.id === currentNoteId);
  if (note && Array.isArray(note.tags)) { note.tags = note.tags.filter(t => t !== tag); saveData(); renderNoteTags(note); }
}

function renderNoteTags(note) {
  const c = document.getElementById('kb-tags');
  const tags = Array.isArray(note.tags) ? note.tags : [];
  // 标签名只放进 data-tag 属性（已转义），不再拼进内联 onclick
  c.innerHTML = tags.map(t => `<span class="kb-tag" role="button" tabindex="0" data-tag="${escHtml(t)}" title="点击移除">${escHtml(t)} ×</span>`).join('');
}

// --- Word Count & Edit Time ---
function renderWordCountText(chars) {
  // 输入时只改数字节点，避免每次按键重建整段 SVG HTML
  let num = document.getElementById('kb-word-count-num');
  if (!num) {
    const wrap = document.getElementById('kb-word-count');
    if (!wrap) return;
    wrap.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg> <span id="kb-word-count-num"></span> 字';
    num = document.getElementById('kb-word-count-num');
  }
  num.textContent = chars;
}

function updateWordCount(note) {
  const content = note.content || '';
  renderWordCountText(content.replace(/\s/g, '').length);
}

function updateEditTime(note) {
  const d = new Date(note.updatedAt);
  const now = new Date();
  const diff = Math.floor((now - d) / 1000);
  let timeStr;
  if (diff < 60) timeStr = '刚刚';
  else if (diff < 3600) timeStr = Math.floor(diff / 60) + ' 分钟前';
  else if (diff < 86400) timeStr = Math.floor(diff / 3600) + ' 小时前';
  else timeStr = d.toLocaleDateString('zh-CN');
  document.getElementById('kb-edit-time').innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> ${timeStr}`;
}

// --- Markdown Preview ---
function togglePreview() {
  kbPreviewVisible = !kbPreviewVisible;
  const panel = document.getElementById('kb-preview');
  const btn = document.getElementById('kb-preview-btn');
  panel.classList.toggle('visible', kbPreviewVisible);
  btn.classList.toggle('active', kbPreviewVisible);
  if (kbPreviewVisible) updatePreview();
}

function updatePreview() {
  if (!kbPreviewVisible) return;
  const content = document.getElementById('kb-content').value;
  document.getElementById('kb-preview').innerHTML = renderMarkdown(content);
}

// Allowed URL protocols for markdown links/images (XSS prevention)
const SAFE_URL_PROTOCOLS = ['http:', 'https:', 'mailto:', 'tel:'];

function sanitizeUrl(url) {
  try {
    const u = new URL(url, window.location.origin);
    if (!SAFE_URL_PROTOCOLS.includes(u.protocol)) return '#';
    return u.href;
  } catch {
    return '#';
  }
}

function escapeHtml(text) {
  return escHtml(text);
}

function renderMarkdown(md) {
  if (!md) return '<p style="color:var(--text-tertiary)">预览区域</p>';

  // 1) 先抽出围栏代码块（原文），换成占位符，后续规则不会作用到代码块内部
  const codeBlocks = [];
  let text = String(md).replace(/\u0000/g, '').replace(/\r\n?/g, '\n').replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
    codeBlocks.push('<pre><code>' + escapeHtml(code) + '</code></pre>');
    return '\n\u0000B' + (codeBlocks.length - 1) + '\u0000\n';
  });

  // 2) 先对整段原文做 HTML 转义，之后的替换只会产出受控标签
  text = escapeHtml(text);

  // 3) 行内代码同样用占位符保护，避免其中的 * ~ 被当成格式
  const inlineCodes = [];
  text = text.replace(/`([^`\n]+)`/g, (_, code) => {
    inlineCodes.push('<code>' + code + '</code>');
    return '\u0000C' + (inlineCodes.length - 1) + '\u0000';
  });

  const decodeAmp = s => s.replace(/&amp;/g, '&');
  text = text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/~~(.+?)~~/g, '<del>$1</del>')
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, url) =>
      '<img src="' + escHtml(sanitizeUrl(decodeAmp(url))) + '" alt="' + alt + '" loading="lazy">')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, url) =>
      '<a href="' + escHtml(sanitizeUrl(decodeAmp(url))) + '" target="_blank" rel="noopener noreferrer">' + label + '</a>');

  // 4) 按行处理块级结构：标题、分割线、引用、无序/有序列表、段落
  const out = [];
  let listType = null;
  const closeList = () => { if (listType) { out.push('</' + listType + '>'); listType = null; } };
  const openList = (type) => { if (listType !== type) { closeList(); out.push('<' + type + '>'); listType = type; } };

  text.split('\n').forEach(rawLine => {
    const line = rawLine.trim();
    if (!line) { closeList(); return; }
    let m;
    if ((m = line.match(/^\u0000B(\d+)\u0000$/))) { closeList(); out.push(codeBlocks[+m[1]]); return; }
    if ((m = line.match(/^(#{1,3}) (.+)$/))) { closeList(); const lvl = m[1].length; out.push(`<h${lvl}>${m[2]}</h${lvl}>`); return; }
    if (/^-{3,}$/.test(line)) { closeList(); out.push('<hr>'); return; }
    if ((m = line.match(/^&gt; (.+)$/))) { closeList(); out.push(`<blockquote>${m[1]}</blockquote>`); return; }
    if ((m = line.match(/^- (.+)$/))) { openList('ul'); out.push(`<li>${m[1]}</li>`); return; }
    if ((m = line.match(/^\d+\. (.+)$/))) { openList('ol'); out.push(`<li>${m[1]}</li>`); return; }
    closeList();
    out.push(`<p>${line}</p>`);
  });
  closeList();

  // 5) 还原行内代码与代码块占位符
  return out.join('\n')
    .replace(/\u0000C(\d+)\u0000/g, (_, i) => inlineCodes[+i])
    .replace(/\u0000B(\d+)\u0000/g, (_, i) => codeBlocks[+i]);
}

// --- Rich Text Toolbar Helpers ---
function insertMd(before, after) {
  const ta = document.getElementById('kb-content');
  const start = ta.selectionStart, end = ta.selectionEnd;
  const selected = ta.value.substring(start, end);
  const text = before + (selected || '文本') + after;
  ta.setRangeText(text, start, end, 'select');
  ta.focus(); onNoteInput(true);
}

function insertLinePrefix(prefix) {
  const ta = document.getElementById('kb-content');
  const start = ta.selectionStart;
  const lineStart = ta.value.lastIndexOf('\n', start - 1) + 1;
  ta.setRangeText(prefix, lineStart, lineStart, 'end');
  ta.focus(); onNoteInput(true);
}

function insertCodeBlock() {
  const ta = document.getElementById('kb-content');
  const start = ta.selectionStart, end = ta.selectionEnd;
  const selected = ta.value.substring(start, end);
  ta.setRangeText('\n```\n' + (selected || '代码') + '\n```\n', start, end, 'end');
  ta.focus(); onNoteInput(true);
}

function insertHr() {
  const ta = document.getElementById('kb-content');
  const pos = ta.selectionStart;
  ta.setRangeText('\n---\n', pos, pos, 'end');
  ta.focus(); onNoteInput(true);
}

// --- Filter ---
function filterNotes(query) {
  kbSearchQuery = String(query || '').trim().toLowerCase();
  renderNoteList();
}

function onNoteItemKeydown(e, id) {
  if (e.target !== e.currentTarget) return;
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectNote(id); }
}

// --- Render ---
function renderNotes() {
  renderCategoryTree();
  if (!data.notes.some(n => n.id === currentNoteId)) {
    currentNoteId = data.notes.length > 0 ? data.notes[0].id : null;
  }
  renderNoteList();
  if (currentNoteId) {
    const n = data.notes.find(n => n.id === currentNoteId);
    if (n) loadNoteEditor(n);
  } else {
    document.getElementById('kb-title').value = '';
    document.getElementById('kb-content').value = '';
    document.getElementById('kb-tags').innerHTML = '';
    clearEditorFooter();
  }
}

function renderNoteList() {
  const c = document.getElementById('kb-notes-list');
  let notes = data.notes;

  // Filter by category
  if (currentCategoryId === '__starred__') {
    notes = notes.filter(n => n.starred);
  } else if (currentCategoryId === '__uncat__') {
    notes = notes.filter(n => !n.categoryId);
  } else if (currentCategoryId !== null && typeof currentCategoryId === 'number') {
    notes = notes.filter(n => n.categoryId === currentCategoryId);
  }

  // 搜索作为状态参与过滤：匹配标题、全文正文与标签，重绘后依然生效
  if (kbSearchQuery) {
    notes = notes.filter(n => {
      const haystack = ((n.title || '') + '\n' + (n.content || '') + '\n' +
        (Array.isArray(n.tags) ? n.tags.join(' ') : '')).toLowerCase();
      return haystack.includes(kbSearchQuery);
    });
  }

  const sorted = getSortedNotes(notes);

  if (sorted.length === 0) {
    const searching = !!kbSearchQuery;
    c.innerHTML = `<div class="empty-state" style="padding:24px"><div class="empty-icon">${ICONS.edit}</div><p>${searching ? '没有匹配的笔记' : '暂无笔记'}</p><p class="empty-sub">${searching ? '换个关键词试试，支持搜索标题、正文与标签' : '点击"新建"创建笔记'}</p></div>`;
    return;
  }
  c.innerHTML = sorted.map(n => {
    const content = n.content || '';
    const preview = content.substring(0, 60) || '暂无内容';
    const dateStr = new Date(n.updatedAt).toLocaleDateString('zh-CN');
    const chars = content.replace(/\s/g, '').length;
    return `<div class="kb-note-item ${n.id===currentNoteId?'active':''}" role="button" tabindex="0" onclick="selectNote(${n.id})" onkeydown="onNoteItemKeydown(event,${n.id})">
      <h4>${n.pinned?'<span class="pin-icon"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 01-1.11 1.79l-1.78.9A2 2 0 005 15.24V16a1 1 0 001 1h12a1 1 0 001-1v-.76a2 2 0 00-1.11-1.79l-1.78-.9A2 2 0 0115 10.76V7a1 1 0 011-1 1 1 0 001-1V4a1 1 0 00-1-1H8a1 1 0 00-1 1v1a1 1 0 001 1 1 1 0 011 1z"/></svg></span>':''}${n.starred?'<span class="star-icon"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></span>':''}${escHtml(n.title || '无标题笔记')}</h4>
      <div class="note-preview">${escHtml(preview)}</div>
      <div class="note-meta"><span>${dateStr}</span><span>${chars} 字</span></div>
      <div class="kb-note-actions">
        <button onclick="toggleNotePin(${n.id},event)" title="${n.pinned?'取消置顶':'置顶'}" aria-label="${n.pinned?'取消置顶':'置顶'}"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 17v5"/><path d="M9 10.76a2 2 0 01-1.11 1.79l-1.78.9A2 2 0 005 15.24V16a1 1 0 001 1h12a1 1 0 001-1v-.76a2 2 0 00-1.11-1.79l-1.78-.9A2 2 0 0115 10.76V7a1 1 0 011-1 1 1 0 001-1V4a1 1 0 00-1-1H8a1 1 0 00-1 1v1a1 1 0 001 1 1 1 0 011 1z"/></svg></button>
        <button onclick="toggleNoteStar(${n.id},event)" title="${n.starred?'取消收藏':'收藏'}" aria-label="${n.starred?'取消收藏':'收藏'}"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></button>
      </div>
    </div>`;
  }).join('');
}

// ================================================================
//  DATA MANAGEMENT
// ================================================================
function exportData() {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `tasknote_backup_${today()}.json`; a.click(); URL.revokeObjectURL(a.href);
}

function cancelPendingWrites() {
  clearTimeout(localSaveTimer); localSaveTimer = null;
  clearTimeout(saveTimer); saveTimer = null;
  if (noteUiTimer) { clearTimeout(noteUiTimer); noteUiTimer = null; }
  notePendingTs = false;
}

function importData(event) {
  const file = event.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const imported = JSON.parse(e.target.result);
      if (imported && typeof imported === 'object' &&
          Array.isArray(imported.todos) && Array.isArray(imported.okrs) && Array.isArray(imported.notes)) {
        if (confirm('导入将覆盖所有当前数据，确认继续？')) {
          cancelPendingWrites();
          data = migrateData(imported);
          writeLocalNow(); // 同步落盘，避免 reload 取消 300ms 防抖导致导入结果丢失
          location.reload();
        }
      } else alert('文件格式不正确');
    } catch(err) { alert('文件解析失败：' + err.message); }
  };
  reader.readAsText(file); event.target.value = '';
}

function clearAllData() {
  if (confirm('确认清除所有数据吗？此操作不可恢复！')) {
    if (confirm('再次确认：清除后数据无法恢复，建议先导出备份。继续清除？')) {
      cancelPendingWrites();
      data = getDefaultData();
      writeLocalNow(); // 同步落盘后再刷新
      location.reload();
    }
  }
}

// ================================================================
//  TOOLTIP
// ================================================================
function showTooltip(event, text) {
  const tip = document.getElementById('tooltip');
  tip.textContent = text; tip.style.display = 'block';
  tip.style.left = event.clientX + 12 + 'px'; tip.style.top = event.clientY - 8 + 'px';
}
function hideTooltip() { document.getElementById('tooltip').style.display = 'none'; }

// ================================================================
//  3D PARTICLE CARD SYSTEM
// ================================================================
const PARTICLE_COLORS = {
  indigo: ['rgba(255,255,255,0.6)', 'rgba(199,210,254,0.5)', 'rgba(165,180,252,0.4)'],
  amber:  ['rgba(255,255,255,0.6)', 'rgba(253,230,138,0.5)', 'rgba(252,211,77,0.4)'],
  emerald:['rgba(255,255,255,0.6)', 'rgba(167,243,208,0.5)', 'rgba(110,231,183,0.4)'],
  violet: ['rgba(255,255,255,0.6)', 'rgba(221,214,254,0.5)', 'rgba(196,181,253,0.4)'],
  success:['rgba(255,255,255,0.6)', 'rgba(167,243,208,0.5)', 'rgba(52,211,153,0.4)']
};

const motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
function prefersReducedMotion() { return !!(motionQuery && motionQuery.matches); }

function initParticleCards() {
  const cards = document.querySelectorAll('.stat-card[data-theme]');
  const reduceMotion = prefersReducedMotion();
  const dpr = Math.min(window.devicePixelRatio || 1, 2); // 高分屏上限 2x，避免 3x/4x 设备绘制过大画布

  cards.forEach(card => {
    if (typeof card._particleCleanup === 'function') card._particleCleanup();
    const canvas = card.querySelector('canvas.particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const colors = PARTICLE_COLORS[card.dataset.theme] || PARTICLE_COLORS.indigo;
    const glare = card.querySelector('.card-glare');

    let width = 0, height = 0;
    let particles = [];
    let rafId = null;
    let time = 0;
    let mouseX = 0.5, mouseY = 0.5, isHovering = false;
    let disposed = false;
    const linkDist = 60;
    const linkDistSq = linkDist * linkDist;
    const count = window.innerWidth < 640 ? 14 : 24;

    const createParticles = () => {
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 3 + 1,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          phase: Math.random() * Math.PI * 2
        });
      }
    };

    // 只在尺寸变化时读取布局；动画帧内使用缓存的 width/height
    const resize = () => {
      const rect = card.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return false;
      width = rect.width; height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // 覆盖变换，避免重复 scale 累积
      if (particles.length === 0) createParticles();
      return true;
    };

    const draw = () => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);
      const n = particles.length;
      for (let i = 0; i < n; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(time + p.phase) * 0.3;
        p.y += p.vy + Math.cos(time * 0.7 + p.phase) * 0.2;
        if (isHovering) {
          const dx = mouseX * width - p.x;
          const dy = mouseY * height - p.y;
          if (dx * dx + dy * dy < 10000) { // 距离平方 < 100^2
            p.x += dx * 0.015;
            p.y += dy * 0.015;
          }
        }
        if (p.x < -5) p.x = width + 5;
        if (p.x > width + 5) p.x = -5;
        if (p.y < -5) p.y = height + 5;
        if (p.y > height + 5) p.y = -5;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      // 连线只遍历 i < j 的组合，计算量减半
      for (let i = 0; i < n; i++) {
        const p = particles[i];
        for (let j = i + 1; j < n; j++) {
          const q = particles[j];
          const dx = p.x - q.x, dy = p.y - q.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkDistSq) {
            const alpha = 0.15 * (1 - Math.sqrt(d2) / linkDist);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = 'rgba(255,255,255,' + alpha.toFixed(3) + ')';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const frame = () => {
      if (disposed) { rafId = null; return; }
      time += 0.016;
      draw();
      rafId = requestAnimationFrame(frame);
    };
    const start = () => {
      if (disposed || reduceMotion || rafId !== null) return;
      if (width <= 0 && !resize()) return;
      rafId = requestAnimationFrame(frame);
    };
    const stop = () => {
      if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    };

    // 鼠标倾斜 / 高光 / 粒子吸附（减少动态效果时全部跳过）
    const onMouseMove = e => {
      const r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      mouseX = (e.clientX - r.left) / r.width;
      mouseY = (e.clientY - r.top) / r.height;
      isHovering = true;
      const rotateY = (mouseX - 0.5) * 20;
      const rotateX = -(mouseY - 0.5) * 20;
      card.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.04)`;
      if (glare) {
        glare.style.setProperty('--glare-x', (mouseX * 100) + '%');
        glare.style.setProperty('--glare-y', (mouseY * 100) + '%');
      }
    };
    const onMouseLeave = () => {
      isHovering = false;
      card.style.transform = '';
    };

    const onResize = () => {
      if (resize() && (reduceMotion || rafId === null)) draw();
    };
    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(onResize);
      ro.observe(card);
    } else {
      window.addEventListener('resize', onResize);
    }

    let io = null;
    resize();
    if (reduceMotion) {
      draw(); // 只绘制一帧静态粒子，不创建动画循环
    } else {
      card.addEventListener('mousemove', onMouseMove);
      card.addEventListener('mouseleave', onMouseLeave);
      if (typeof IntersectionObserver !== 'undefined') {
        // 仅在卡片可见时运行动画
        io = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) start(); else stop();
          });
        }, { threshold: 0.1 });
        io.observe(card);
      } else {
        start();
      }
    }

    // 供 renderDashboard() 重写卡片前调用，清理动画循环与观察器
    card._particleCleanup = () => {
      if (disposed) return;
      disposed = true;
      stop();
      if (io) io.disconnect();
      if (ro) ro.disconnect(); else window.removeEventListener('resize', onResize);
      card.removeEventListener('mousemove', onMouseMove);
      card.removeEventListener('mouseleave', onMouseLeave);
      card.style.transform = '';
      card._particleCleanup = null;
    };
  });
}

// 标签删除：容器级事件委托，读取 data-tag，避免把标签名拼进内联 JS
function bindKbTagEvents() {
  const tags = document.getElementById('kb-tags');
  if (!tags) return;
  const removeFromEvent = e => {
    const el = e.target.closest ? e.target.closest('[data-tag]') : null;
    if (el && tags.contains(el)) removeTag(el.dataset.tag);
  };
  tags.addEventListener('click', removeFromEvent);
  tags.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = e.target.closest ? e.target.closest('[data-tag]') : null;
    if (el && tags.contains(el)) { e.preventDefault(); removeTag(el.dataset.tag); }
  });
}

// ================================================================
//  INIT
// ================================================================
// 顶栏日期：窄屏用紧凑写法「12月24日 周四」，桌面保留完整写法
function renderTopbarDate() {
  const el = document.getElementById('topbar-date');
  if (!el) return;
  const now = new Date();
  const wd = ['日','一','二','三','四','五','六'];
  const compact = window.innerWidth <= 480;
  el.textContent = compact
    ? `${now.getMonth()+1}月${now.getDate()}日 周${wd[now.getDay()]}`
    : `${now.getFullYear()}年${now.getMonth()+1}月${now.getDate()}日 星期${wd[now.getDay()]}`;
}

async function init() {
  renderTopbarDate();
  window.addEventListener('resize', renderTopbarDate);
  initCalendar(); initHeatmap(); initDatePicker(); initKline(); updateBadge(); renderDashboard();
  bindKbTagEvents();

  // 页面隐藏/离开时把尚未触发的本地防抖写入立即落盘
  window.addEventListener('pagehide', flushLocal);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      flushLocal();
      if (notePendingTs) {
        if (noteUiTimer) { clearTimeout(noteUiTimer); noteUiTimer = null; }
        const note = data.notes.find(n => n.id === currentNoteId);
        if (note) note.updatedAt = new Date().toISOString();
        notePendingTs = false;
        clearTimeout(localSaveTimer); localSaveTimer = null;
        writeLocalNow();
      }
    } else if (currentUser && cloudDirty && !saveTimer && !authSyncing) {
      // 切回前台时重试之前失败的云端同步
      pushCloudNow();
    }
  });
  window.addEventListener('online', () => {
    if (!currentUser || authSyncing) return;
    if (cloudDirty) runAuthSync({ announce: false });
  });

  // Setup Supabase auth —— 单一入口：onAuthStateChange 会派发 INITIAL_SESSION
  if (supa) {
    supa.auth.onAuthStateChange((event, session) => {
      // 回调保持同步且快速；网络同步延后执行，避免阻塞后续 auth 事件
      setTimeout(() => { onAuthChange(event, session); }, 0);
    });
  }
}

init();
