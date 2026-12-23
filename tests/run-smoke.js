#!/usr/bin/env node
/**
 * 零依赖冒烟测试：把 index.html + app.js + 测试脚本合成一个临时 HTML，
 * 注入 Supabase 的离线 mock，再用本机 Chrome 无头运行并收集断言结果。
 *
 * 用法：node tests/run-smoke.js
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.resolve(__dirname, '..');
const indexHtml = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const appSrc = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const testSrc = fs.readFileSync(path.join(__dirname, 'smoke-browser.js'), 'utf8');

for (const [name, src] of [['app.js', appSrc], ['smoke-browser.js', testSrc]]) {
  if (src.includes('</script>')) throw new Error(name + ' must not contain a literal </script> tag');
}

const mockScript = `
window.__mock = {
  rows: {}, pushes: [], selects: 0, failNextUpsert: false, authCb: null,
  reset() { this.rows = {}; this.pushes = []; this.selects = 0; this.failNextUpsert = false; },
  emitAuth(event, session) { if (this.authCb) this.authCb(event, session); }
};
window.supabase = {
  createClient() {
    const m = window.__mock;
    const auth = {
      onAuthStateChange(cb) { m.authCb = cb; return { data: { subscription: { unsubscribe() {} } } }; },
      async getSession() { return { data: { session: null } }; },
      async signInWithPassword() { return { data: {}, error: null }; },
      async signUp() { return { data: { user: {}, session: null }, error: null }; },
      async signOut() { return { error: null }; }
    };
    const from = () => {
      const q = {
        _uid: null,
        select() { return q; },
        eq(col, val) { if (col === 'user_id') q._uid = val; return q; },
        async single() {
          m.selects++;
          const row = m.rows[q._uid];
          if (!row) return { data: null, error: { code: 'PGRST116', message: 'no rows' } };
          return { data: JSON.parse(JSON.stringify(row)), error: null };
        },
        async upsert(row) {
          if (m.failNextUpsert) return { error: { message: 'simulated failure' } };
          m.pushes.push(JSON.parse(JSON.stringify(row)));
          m.rows[row.user_id] = { data: JSON.parse(JSON.stringify(row.data)), updated_at: row.updated_at };
          return { error: null };
        }
      };
      return q;
    };
    return { auth, from };
  }
};
`;

const cdnTag = '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>';
const appTag = '<script src="app.js"></script>';
if (!indexHtml.includes(cdnTag) || !indexHtml.includes(appTag)) {
  throw new Error('index.html script tags changed; update tests/run-smoke.js');
}

const appSourceScript = '<script>window.__appSource = ' +
  JSON.stringify(appSrc).replace(/</g, '\\u003c') + ';</script>';

const harness = indexHtml
  .replace(cdnTag, '<script>' + mockScript + '</script>\n' + appSourceScript)
  .replace(appTag, '<script>' + appSrc + '\n' + testSrc + '</script>');

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tasknote-smoke-'));
const harnessPath = path.join(tmpDir, 'harness.html');
fs.writeFileSync(harnessPath, harness, 'utf8');
fs.copyFileSync(path.join(root, 'style.css'), path.join(tmpDir, 'style.css'));

const candidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser'
].filter(Boolean);
const chrome = candidates.find(p => fs.existsSync(p));
if (!chrome) {
  console.error('未找到 Chrome / Edge，可通过 CHROME_PATH 指定浏览器路径');
  process.exit(2);
}

const run = spawnSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--no-sandbox',
  '--disable-dev-shm-usage',
  '--user-data-dir=' + path.join(tmpDir, 'profile'),
  '--virtual-time-budget=20000',
  '--dump-dom',
  'file://' + harnessPath
], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, timeout: 120000 });

if (run.error) {
  console.error('启动浏览器失败：', run.error.message);
  process.exit(2);
}
const dom = run.stdout || '';
const match = dom.match(/<pre id="test-output">([\s\S]*?)<\/pre>/);
if (!match) {
  console.error('未拿到测试输出。Chrome stderr:\n' + (run.stderr || '').slice(0, 2000));
  process.exit(2);
}
const decode = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const output = decode(match[1]);
console.log(output);
fs.rmSync(tmpDir, { recursive: true, force: true });
process.exit(/fail=0\b/.test(output) ? 0 : 1);
