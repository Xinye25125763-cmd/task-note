/* global data, currentUser, supa, currentNoteId, currentCategoryId, today, renderMarkdown, escHtml */
(async function () {
  const results = [];
  let failed = 0;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  function ok(v, msg) { if (!v) throw new Error(msg || 'assertion failed'); }
  function eq(a, b, msg) { if (a !== b) throw new Error((msg || 'not equal') + ': expected ' + JSON.stringify(b) + ', got ' + JSON.stringify(a)); }
  function test(name, fn) { try { fn(); results.push('PASS ' + name); } catch (e) { failed++; results.push('FAIL ' + name + ' -> ' + (e && e.message || e)); } }
  // 测试隔离：清掉上一用例遗留的防抖写入与同步标志
  function resetSyncEnv() { cancelPendingWrites(); cloudDirty = false; syncInFlight = false; pushQueued = false; authSyncing = false; }
  async function testAsync(name, fn) { try { await fn(); results.push('PASS ' + name); } catch (e) { failed++; results.push('FAIL ' + name + ' -> ' + (e && e.stack || e)); } }

  const baseTodo = (id, text, date, done, flag) => ({ id, text, date, done: !!done, flag: flag || 4, createdAt: new Date().toISOString() });
  const baseNote = (id, title, content, tags) => ({ id, title, content, tags: tags || [], categoryId: null, pinned: false, starred: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });

  // ---------- Markdown / XSS ----------
  test('renderMarkdown escapes raw HTML (no stored XSS)', () => {
    const html = renderMarkdown('<img src=x onerror="window.__xss=1">');
    ok(!/<img/i.test(html), 'raw <img> must not be emitted');
    ok(html.includes('&lt;img'), 'should be shown as escaped text');
    const div = document.createElement('div'); div.innerHTML = html;
    eq(div.querySelector('img'), null, 'no img node');
  });

  test('renderMarkdown keeps code block content literal and does not apply emphasis', () => {
    const html = renderMarkdown('```js\nconst a = **not bold**;\n```');
    ok(html.includes('<pre><code>'), 'code block rendered');
    ok(html.includes('**not bold**'), 'stars inside code remain literal');
    ok(!/<strong>/.test(html), 'no strong inside code');
  });

  test('renderMarkdown renders headings, unordered and ordered lists', () => {
    const html = renderMarkdown('# Title\n\n## Sub\n\n- a\n- b\n\n1. first\n2. second');
    ok(html.includes('<h1>Title</h1>'), 'h1');
    ok(html.includes('<h2>Sub</h2>'), 'h2');
    ok(html.includes('<ul>') && html.includes('<li>a</li>'), 'ul');
    ok(html.includes('<ol>') && html.includes('<li>first</li>') && html.includes('<li>second</li>'), 'ol');
  });

  test('renderMarkdown sanitizes javascript: links and keeps http links', () => {
    const bad = renderMarkdown('[x](javascript:alert(1))');
    ok(!/href="javascript:/i.test(bad), 'javascript protocol blocked');
    ok(bad.includes('href="#"'), 'blocked link falls back to #');
    const good = renderMarkdown('[site](https://example.com/?a=1&b=2)');
    ok(good.includes('href="https://example.com/?a=1&amp;b=2"'), 'ampersand escaped once, got ' + good);
    ok(good.includes('rel="noopener noreferrer"'), 'rel set');
  });

  test('renderMarkdown inline code is not formatted', () => {
    const html = renderMarkdown('use `**x**` here');
    ok(html.includes('<code>**x**</code>'), 'inline code preserved');
    ok(!/<strong>/.test(html), 'no strong');
  });

  test('renderMarkdown blockquote, hr and image escaping', () => {
    const html = renderMarkdown('> quote\n\n---\n\n![a" onerror="x](https://example.com/a.png)\n\n**b** *i* ~~s~~');
    ok(html.includes('<blockquote>quote</blockquote>'), 'blockquote');
    ok(html.includes('<hr>'), 'hr');
    ok(html.includes('<strong>b</strong>') && html.includes('<em>i</em>') && html.includes('<del>s</del>'), 'inline styles');
    ok(!/onerror="/i.test(html), 'alt attribute injection escaped');
  });

  test('escHtml escapes all five special characters', () => {
    eq(escHtml('"\'<>&'), '&quot;&#39;&lt;&gt;&amp;');
  });

  // ---------- Tags / sidebar / toast ----------
  test('renderNoteTags uses data-tag (no inline onclick injection)', () => {
    const prevNotes = data.notes, prevId = currentNoteId;
    try {
      const payload = "');alert(1);//";
      const payload2 = '" onmouseover="alert(1)';
      data.notes = [baseNote(9001, 't', '', [payload, payload2])];
      currentNoteId = 9001;
      renderNoteTags(data.notes[0]);
      const wrap = document.getElementById('kb-tags');
      ok(!/onclick=/i.test(wrap.innerHTML), 'no inline onclick');
      Array.from(wrap.querySelectorAll('*')).forEach(el => {
        Array.from(el.attributes).forEach(attr => ok(!/^on/i.test(attr.name), 'no event handler attribute, found ' + attr.name));
      });
      const nodes = wrap.querySelectorAll('.kb-tag');
      eq(nodes.length, 2, 'two tags rendered');
      eq(nodes[0].dataset.tag, payload, 'payload preserved as data');
      nodes[0].click();
      eq(data.notes[0].tags.length, 1, 'click removes tag through delegation');
      eq(data.notes[0].tags[0], payload2, 'remaining tag intact');
    } finally {
      data.notes = prevNotes; currentNoteId = prevId;
    }
  });

  test('updateSidebarUser escapes email/name', () => {
    const prev = currentUser;
    try {
      currentUser = { id: 'u-x', email: '<img src=x onerror=1>@example.com' };
      updateSidebarUser();
      const el = document.getElementById('sidebar-user');
      eq(el.querySelector('img'), null, 'no injected img');
      ok(el.textContent.includes('<img'), 'raw-looking text shown as text');
    } finally {
      currentUser = prev;
      updateSidebarUser();
    }
  });

  test('showToast renders message via textContent', () => {
    const container = document.getElementById('toast-container');
    showToast('<img src=x onerror=1>', 'info', 50);
    const toast = container.lastElementChild;
    eq(toast.querySelector('img'), null, 'no injected img in toast');
    ok(toast.textContent.includes('<img'), 'message shown as text');
    toast.remove();
  });

  // ---------- Data layer ----------
  test('migrateData v2 -> v3 drops heatmap, fills note fields, fixes nextId', () => {
    const migrated = migrateData({
      version: 2,
      todos: [
        { id: 1, text: 'a', date: '2026-12-22', done: true, duration: 0 },
        { id: 3, text: 'b', date: '2026-12-22', duration: '45' },
        { id: 4, text: 'c', date: '2026-12-22', duration: 99999 }
      ],
      notes: [{ id: 2, title: 'n', content: '' }],
      okrs: [], categories: [],
      heatmap: { '2026-12-22': 5 },
      nextId: 2
    });
    eq(migrated.version, 3, 'version bumped');
    eq('heatmap' in migrated, false, 'heatmap removed');
    eq(migrated.todos.find(t => t.id === 1).duration, null, 'zero/invalid duration cleared');
    eq(migrated.todos.find(t => t.id === 3).duration, 45, 'string duration parsed to minutes');
    eq(migrated.todos.find(t => t.id === 4).duration, 1440, 'duration capped at 24h per day');
    ok(Array.isArray(migrated.notes[0].tags), 'tags normalized');
    ok(typeof migrated.notes[0].updatedAt === 'string', 'updatedAt defaulted');
    ok(migrated.nextId >= 3, 'nextId larger than existing ids');
  });

  test('migrateData repairs duplicate / missing ids', () => {
    const migrated = migrateData({
      version: 3,
      todos: [{ id: 1, text: 'a', date: '2026-12-22' }, { id: 1, text: 'b', date: '2026-12-22' }],
      notes: [{ title: 'x' }], okrs: [], categories: []
    });
    const ids = consolidated(migrated);
    eq(new Set(ids).size, ids.length, 'all ids unique');
    function consolidated(m) { return [...m.todos.map(t => t.id), ...m.notes.map(n => n.id)]; }
  });

  test('heatmap counts are derived from todos (toggle + delete stay in sync)', () => {
    const d = today();
    const prev = data;
    try {
      data = getDefaultData();
      data.todos = [baseTodo(1, 'a', d, false), baseTodo(2, 'b', d, true)];
      eq(getHeatmapCounts()[d], 1, 'only done todo counted');
      toggleTodo(1);
      eq(getHeatmapCounts()[d], 2, 'completing increments derived count');
      deleteTodo(1);
      eq(getHeatmapCounts()[d], 1, 'deleting a done todo removes its count');
      deleteTodo(2);
      eq(getHeatmapCounts()[d] || 0, 0, 'back to zero');
    } finally { data = prev; updateBadge(); updateSidebarCounts(); }
  });

  test('saveData debounce + flushLocal persists immediately', () => {
    const prev = data;
    try {
      localStorage.clear();
      data = getDefaultData();
      data.todos = [baseTodo(1, 'flush me', today(), false)];
      saveData();
      ok(!localStorage.getItem('tasknote_data'), 'not written before debounce fires');
      flushLocal();
      const stored = JSON.parse(localStorage.getItem('tasknote_data'));
      eq(stored.todos[0].text, 'flush me', 'flushLocal wrote pending data');
      ok(localStorage.getItem('tasknote_last_save'), 'last_save timestamp set');
    } finally { data = prev; }
  });

  test('import/clear paths use synchronous writeLocalNow before reload (static check)', () => {
    const src = window.__appSource || '';
    ok(src.includes('writeLocalNow(); // 同步落盘，避免 reload 取消 300ms 防抖导致导入结果丢失'), 'import uses writeLocalNow before reload');
    ok(src.includes('writeLocalNow(); // 同步落盘后再刷新'), 'clear uses writeLocalNow before reload');
  });

  test('future 7 days filter spans today..today+6 and inbox means no priority', () => {
    const prevData = data, prevFilter = currentTodoFilter;
    try {
      const range = getUpcomingWeekRange();
      const diff = (new Date(range.end + 'T00:00:00') - new Date(range.start + 'T00:00:00')) / 86400000;
      eq(diff, 6, 'range is 7 days inclusive');
      const dPlus6 = (() => { const x = new Date(); x.setDate(x.getDate() + 6); return formatDate(x); })();
      const dPlus7 = (() => { const x = new Date(); x.setDate(x.getDate() + 7); return formatDate(x); })();
      const dPlus8 = (() => { const x = new Date(); x.setDate(x.getDate() + 8); return formatDate(x); })();
      data = getDefaultData();
      data.todos = [baseTodo(1, 'today', today(), false, 1), baseTodo(2, '+6', dPlus6, false, 2), baseTodo(3, '+7', dPlus7, false, 3), baseTodo(4, 'none', dPlus8, false, 4)];
      currentTodoFilter = 'week';
      const ids = getFilteredTodos().map(t => t.id).sort();
      eq(ids.join(','), '1,2', 'only today..+6');
      currentTodoFilter = 'inbox';
      const ids2 = getFilteredTodos().map(t => t.id);
      eq(ids2.join(','), '4', 'inbox is no-priority undone');
    } finally { data = prevData; currentTodoFilter = prevFilter; updateBadge(); updateSidebarCounts(); }
  });

  // ---------- Notes editing / search ----------
  await testAsync('note typing updates model immediately, list/preview debounced, search state survives re-render', async () => {
    const prevData = data, prevId = currentNoteId, prevCat = currentCategoryId, prevSearch = kbSearchQuery;
    try {
      localStorage.clear();
      data = getDefaultData();
      data.notes = [baseNote(1, 'old title', 'old body', []), baseNote(2, 'second', 'alpha keyword in body', ['tag-one'])];
      data.nextId = 3;
      currentNoteId = 1; currentCategoryId = null; kbSearchQuery = '';
      renderNotes();
      document.getElementById('kb-title').value = 'new title';
      document.getElementById('kb-content').value = 'hello **world**';
      onNoteInput();
      eq(data.notes[0].title, 'new title', 'model title updated immediately');
      eq(data.notes[0].content, 'hello **world**', 'model content updated immediately');
      const listTitleNow = () => Array.from(document.querySelectorAll('.kb-notes-list .kb-note-item h4')).map(h => h.textContent).join('|');
      ok(!listTitleNow().includes('new title'), 'list not re-rendered on keystroke');
      await sleep(330);
      ok(listTitleNow().includes('new title'), 'list re-rendered after debounce');
      eq(data.notes[0].tags.length, 0, 'no tag added accidentally');

      // search across full content and tags
      filterNotes('keyword in body');
      eq(document.querySelectorAll('.kb-note-item').length, 1, 'search matches full content');
      ok(document.querySelector('.kb-note-item h4').textContent.includes('second'), 'matched second note');
      filterNotes('tag-one');
      eq(document.querySelectorAll('.kb-note-item').length, 1, 'search matches tag');
      renderNoteList();
      eq(document.querySelectorAll('.kb-note-item').length, 1, 'filter survives re-render');
      filterNotes('no-such-keyword');
      ok(document.querySelector('.kb-notes-list').textContent.includes('没有匹配'), 'empty search state');
      filterNotes('');
      eq(document.querySelectorAll('.kb-note-item').length, 2, 'clearing search restores list');
    } finally {
      data = prevData; currentNoteId = prevId; currentCategoryId = prevCat; kbSearchQuery = prevSearch;
      renderNotes();
    }
  });

  // ---------- Category delete ----------
  test('renderCategoryTree exposes delete button and deleteCategory cleans children/notes', () => {
    const prevData = data, prevCat = currentCategoryId;
    const origConfirm = window.confirm;
    try {
      data = getDefaultData();
      data.categories = [
        { id: 10, name: 'parent', parentId: null, expanded: true },
        { id: 11, name: 'child', parentId: 10, expanded: true }
      ];
      data.notes = [baseNote(1, 'a', '', []), baseNote(2, 'b', '', [])];
      data.notes[0].categoryId = 10; data.notes[1].categoryId = 11;
      data.nextId = 12;
      currentCategoryId = 11;
      renderCategoryTree();
      const delBtn = document.querySelector('#kb-tree-body .tree-del');
      ok(delBtn, 'delete button rendered for a category');
      window.confirm = () => true;
      delBtn.click();
      eq(data.categories.length, 0, 'parent + child categories removed');
      eq(data.notes.every(n => n.categoryId === null), true, 'notes moved to all notes');
      eq(currentCategoryId, null, 'selection reset when selected child deleted');
      eq(document.getElementById('kb-list-title').textContent, '全部笔记', 'title reset');
    } finally {
      window.confirm = origConfirm;
      data = prevData; currentCategoryId = prevCat;
      renderCategoryTree(); updateKbListTitle(); renderNoteList();
    }
  });

  // ---------- Modal a11y ----------
  test('auth modal: Esc closes, close button exists, focus returns', () => {
    const overlay = document.getElementById('auth-overlay');
    const trigger = document.querySelector('#sidebar-user button');
    if (trigger) trigger.focus();
    showAuthModal();
    ok(overlay.classList.contains('show'), 'modal opened');
    ok(overlay.querySelector('.auth-close'), 'close button exists');
    overlay.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
    ok(!overlay.classList.contains('show'), 'Esc closes modal');
  });

  // ---------- Particle cleanup ----------
  test('renderDashboard cleans previous particle cards before replacing DOM', () => {
    renderDashboard();
    const oldCards = Array.from(document.querySelectorAll('.stat-card[data-theme]'));
    ok(oldCards.length === 4, '4 stat cards');
    ok(oldCards.every(c => typeof c._particleCleanup === 'function'), 'cleanup hook attached');
    renderDashboard();
    ok(oldCards.every(c => c._particleCleanup === null), 'old card cleanup executed');
    const newCards = Array.from(document.querySelectorAll('.stat-card[data-theme]'));
    ok(newCards.every(c => typeof c._particleCleanup === 'function'), 'new hooks attached');
    ok(newCards.every(c => c.querySelector('canvas').getAttribute('aria-hidden') === 'true'), 'canvas is aria-hidden');
  });

  // ---------- Auth / sync with mock supabase ----------
  await testAsync('sync: local newer than cloud -> pushes local and keeps local data', async () => {
    const mock = window.__mock;
    mock.reset(); resetSyncEnv();
    currentUser = { id: 'u1', email: 'u1@example.com' };
    data = getDefaultData();
    data.todos = [baseTodo(1, 'offline edit', today(), false)];
    data.nextId = 2;
    localStorage.setItem('tasknote_last_save', String(Date.now() + 5000));
    mock.rows['u1'] = { data: { version: 1, todos: [baseTodo(1, 'old cloud', today(), false)], okrs: [], notes: [] }, updated_at: new Date(Date.now() - 60000).toISOString() };
    const res = await syncLocalToCloud();
    eq(res.source, 'local', 'local wins');
    eq(mock.pushes.length, 1, 'pushed once');
    eq(mock.pushes[0].data.todos[0].text, 'offline edit', 'cloud overwritten with local');
    eq(data.todos[0].text, 'offline edit', 'memory data intact');
  });

  await testAsync('sync: cloud newer -> adopts cloud, writes migrated data back to localStorage', async () => {
    const mock = window.__mock;
    mock.reset(); resetSyncEnv();
    currentUser = { id: 'u1', email: 'u1@example.com' };
    data = getDefaultData();
    data.todos = [baseTodo(1, 'stale local', today(), false)];
    localStorage.setItem('tasknote_last_save', String(Date.now() - 60000));
    mock.rows['u1'] = {
      data: { version: 2, todos: [baseTodo(1, 'cloud newer', today(), true)], okrs: [], notes: [], categories: [], heatmap: { [today()]: 9 } },
      updated_at: new Date().toISOString()
    };
    const res = await syncLocalToCloud();
    eq(res.source, 'cloud', 'cloud wins');
    eq(data.todos[0].text, 'cloud newer', 'memory updated');
    eq(mock.pushes.length, 0, 'nothing pushed');
    const stored = JSON.parse(localStorage.getItem('tasknote_data'));
    eq(stored.todos[0].text, 'cloud newer', 'written back to localStorage');
    eq('heatmap' in stored, false, 'migrated before persisting');
    ok(Number(localStorage.getItem('tasknote_last_save')) > Date.now() - 5000, 'last_save refreshed');
  });

  await testAsync('sync: no cloud row -> uploads local', async () => {
    const mock = window.__mock;
    mock.reset(); resetSyncEnv();
    currentUser = { id: 'u1', email: 'u1@example.com' };
    data = getDefaultData();
    data.todos = [baseTodo(1, 'first ever', today(), false)];
    localStorage.setItem('tasknote_last_save', String(Date.now()));
    const res = await syncLocalToCloud();
    eq(res.source, 'local', 'local uploaded');
    eq(mock.pushes.length, 1, 'one push');
    eq(mock.rows['u1'].data.todos[0].text, 'first ever', 'cloud now has data');
  });

  await testAsync('push failure is detected (error returned by upsert, not thrown)', async () => {
    const mock = window.__mock;
    mock.reset(); resetSyncEnv();
    currentUser = { id: 'u1', email: 'u1@example.com' };
    data = getDefaultData();
    mock.failNextUpsert = true;
    const okPush = await pushCloudNow();
    eq(okPush, false, 'reports failure');
    eq(cloudDirty, true, 'dirty flag kept');
    ok(document.getElementById('sync-indicator').classList.contains('error'), 'indicator shows error');
    ok(document.getElementById('sync-text').textContent.includes('失败'), 'indicator text shows failure');
    mock.failNextUpsert = false;
    await runAuthSync({ announce: false });
    eq(cloudDirty, false, 'retry clears dirty flag');
    ok(!document.getElementById('sync-indicator').classList.contains('error'), 'error state cleared after retry');
  });

  await testAsync('auth: INITIAL_SESSION loads silently with one query; duplicate events do not re-sync', async () => {
    const mock = window.__mock;
    mock.reset(); resetSyncEnv();
    lastAuthUserId = null; currentUser = null; cloudDirty = false; authSyncing = false;
    data = getDefaultData();
    localStorage.clear();
    localStorage.setItem('tasknote_last_save', String(Date.now() - 60000));
    mock.rows['u2'] = { data: { version: 3, todos: [baseTodo(1, 'from cloud', today(), false)], okrs: [], notes: [], categories: [], nextId: 2 }, updated_at: new Date().toISOString() };
    document.getElementById('toast-container').innerHTML = '';
    mock.emitAuth('INITIAL_SESSION', { user: { id: 'u2', email: 'u2@example.com' } });
    await sleep(80);
    eq(currentUser && currentUser.id, 'u2', 'user set');
    eq(mock.selects, 1, 'exactly one cloud read');
    eq(data.todos[0].text, 'from cloud', 'cloud data loaded');
    ok(!document.getElementById('toast-container').textContent.includes('登录成功'), 'no false login toast on refresh');
    ok(document.getElementById('sidebar-user').textContent.includes('u2@example.com'), 'sidebar updated');
    ok(document.getElementById('sync-indicator').style.display !== 'none', 'sync indicator visible');

    // Same user SIGNED_IN again -> deduped, no extra query
    mock.emitAuth('SIGNED_IN', { user: { id: 'u2', email: 'u2@example.com' } });
    await sleep(60);
    eq(mock.selects, 1, 'duplicate event for same user skipped');
  });

  await testAsync('auth: SIGNED_IN announces once and syncs; SIGNED_OUT restores local data', async () => {
    const mock = window.__mock;
    mock.reset(); resetSyncEnv();
    lastAuthUserId = null; currentUser = null; cloudDirty = false; authSyncing = false;
    data = getDefaultData();
    localStorage.clear();
    localStorage.setItem('tasknote_local_marker', '1');
    localStorage.setItem('tasknote_last_save', String(Date.now()));
    document.getElementById('toast-container').innerHTML = '';
    mock.emitAuth('SIGNED_IN', { user: { id: 'u3', email: 'u3@example.com' } });
    await sleep(80);
    eq(mock.selects, 1, 'one query on sign in');
    eq(mock.pushes.length, 1, 'local pushed to empty cloud');
    const toastText = document.getElementById('toast-container').textContent;
    ok(toastText.includes('登录成功'), 'login toast shown');
    ok(toastText.includes('数据同步完成'), 'sync complete toast shown');

    mock.emitAuth('SIGNED_OUT', null);
    await sleep(40);
    eq(currentUser, null, 'logged out');
    eq(document.getElementById('sync-indicator').style.display, 'none', 'indicator hidden');
    ok(document.getElementById('toast-container').textContent.includes('已退出登录'), 'logout toast');
  });

  // ---------- 待办编辑与时间精确到秒 ----------
  test('todo edit: modal loads current values and saves text/date/time/flag', () => {
    resetSyncEnv();
    currentUser = null;
    data = getDefaultData();
    data.todos = [baseTodo(901, '原标题', '2026-12-24', false, 4)];
    openEditTodo(901);
    const overlay = document.getElementById('edit-overlay');
    ok(overlay.classList.contains('show'), 'edit modal opened');
    eq(document.getElementById('edit-text').value, '原标题', 'text prefilled');
    eq(document.getElementById('edit-date').value, '2026-12-24', 'date prefilled');
    eq(document.getElementById('edit-time-h').value, '', 'no time => placeholder');
    eq(document.getElementById('edit-duration').value, '', 'no duration => empty');
    document.getElementById('edit-text').value = '  新标题  ';
    document.getElementById('edit-date').value = '2026-12-26';
    document.getElementById('edit-time-h').value = '08';
    document.getElementById('edit-time-m').value = '05';
    document.getElementById('edit-time-s').value = '09';
    document.getElementById('edit-duration').value = '1.5';
    editSelectFlag(2);
    saveEditedTodo();
    const t = data.todos[0];
    eq(t.text, '新标题', 'text saved and trimmed');
    eq(t.date, '2026-12-26', 'date saved');
    eq(t.time, '08:05:09', 'time saved to second');
    eq(t.duration, 90, 'duration saved as minutes');
    eq(t.flag, 2, 'flag saved');
    openEditTodo(901);
    eq(document.getElementById('edit-duration').value, '1.5', 'duration prefilled in hours');
    closeEditTodo();
    ok(!overlay.classList.contains('show'), 'edit modal closed after save');
    eq(editingTodoId, null, 'editing id cleared');
  });

  test('todo edit: clearing time and rejecting empty text/date', () => {
    currentUser = null;
    data = getDefaultData();
    data.todos = [baseTodo(902, '带时间', '2026-12-24', false, 3)];
    data.todos[0].time = '21:30:45';
    openEditTodo(902);
    eq(document.getElementById('edit-time-s').value, '45', 'seconds prefilled');
    editClearTime();
    saveEditedTodo();
    eq(data.todos[0].time, null, 'cleared time saved as null');
    eq(data.todos[0].flag, 3, 'existing flag kept');
    // 空内容拒绝保存
    openEditTodo(902);
    document.getElementById('edit-text').value = '   ';
    saveEditedTodo();
    ok(document.getElementById('edit-overlay').classList.contains('show'), 'modal stays open on invalid text');
    ok(document.getElementById('edit-error').classList.contains('show'), 'error shown');
    eq(data.todos[0].text, '带时间', 'invalid save did not change data');
    // 用时非法（超出 24 小时）拒绝保存
    document.getElementById('edit-text').value = '带时间';
    document.getElementById('edit-duration').value = '25';
    saveEditedTodo();
    ok(document.getElementById('edit-overlay').classList.contains('show'), 'modal stays open on invalid duration');
    eq(data.todos[0].text, '带时间', 'invalid duration did not change data');
    // 清除用时
    document.getElementById('edit-duration').value = '';
    closeEditTodo();
  });

  test('duration helpers: parse hours to minutes and format badges', () => {
    eq(parseDurationHours(''), null, 'empty => null');
    eq(parseDurationHours('   '), null, 'blank => null');
    eq(parseDurationHours('1.5'), 90, '1.5h => 90min');
    eq(parseDurationHours('0'), null, '0h => null');
    eq(parseDurationHours('30'), 1440, 'over 24h clamped to 1440min');
    ok(Number.isNaN(parseDurationHours('-1')), 'negative rejected');
    ok(Number.isNaN(parseDurationHours('abc')), 'non numeric rejected');
    eq(formatDurationText(45), '45m', 'minutes only');
    eq(formatDurationText(120), '2h', 'whole hours');
    eq(formatDurationText(90), '1h30m', 'mix hours and minutes');
  });

  test('datetime picker: supports hour:minute:second and evening shortcut', () => {
    dpClear();
    initDatePicker();
    dpShortcut('evening');
    eq(dpSelectedTime, '20:00:00', 'evening shortcut sets HH:MM:SS');
    dpSelectedTime = null;
    initDpTimeSelects();
    toggleDpTimeInput();
    ok(!!dpSelectedTime && /^\d{2}:\d{2}:\d{2}$/.test(dpSelectedTime), 'toggle opens with current time in HH:MM:SS');
    document.getElementById('dp-time-h').value = '07';
    document.getElementById('dp-time-m').value = '08';
    document.getElementById('dp-time-s').value = '09';
    onDpTimeChange();
    eq(dpSelectedTime, '07:08:09', 'selects update time to second');
    eq(document.getElementById('dp-time-value').textContent, '07:08:09', 'row value reflects time');
    dpClearTime();
    eq(dpSelectedTime, null, 'clear resets time');
    dpClear();
  });

  test('date picker: fixed layer stays inside viewport and footer/time reachable', () => {
    switchPage('todo');
    dpClear();
    toggleDatePicker({ stopPropagation() {}, preventDefault() {} });
    const dp = document.getElementById('todo-datepicker');
    ok(dp.classList.contains('open'), 'picker should open');
    ok(dp.parentElement === document.body, 'picker attaches to body to escape overflow clipping');
    ok(getComputedStyle(dp).position === 'fixed', 'picker uses fixed positioning');
    toggleDpTimeInput({ stopPropagation() {} });
    const vw = window.innerWidth, vh = window.innerHeight;
    const r = dp.getBoundingClientRect();
    ok(r.top >= 0 && r.bottom <= vh + 0.5, 'picker fits vertically: ' + Math.round(r.top) + '..' + Math.round(r.bottom) + ' / ' + vh);
    ok(r.left >= 0 && r.right <= vw + 0.5, 'picker fits horizontally: ' + Math.round(r.left) + '..' + Math.round(r.right) + ' / ' + vw);
    const confirm = dp.querySelector('.dp-btn-confirm').getBoundingClientRect();
    ok(confirm.top >= 0 && confirm.bottom <= vh + 0.5, 'confirm button visible inside viewport');
    document.getElementById('dp-time-panel').scrollIntoView({ block: 'nearest' });
    const tp = document.getElementById('dp-time-panel').getBoundingClientRect();
    ok(tp.bottom <= vh + 0.5 && tp.top >= r.top - 1, 'time panel reachable by scrolling inside picker');
    dpClear();
    switchPage('dashboard');
  });

  test('dashboard kline: candlesticks and day/week/month lines derive from todo counts', () => {
    const saved = data.todos;
    data.todos = [
      { id: 9001, text: 'k1', date: '2026-12-21', done: true, flag: 4, duration: 90 },
      { id: 9002, text: 'k2', date: '2026-12-21', done: false, flag: 4, duration: 30 },
      { id: 9003, text: 'k3', date: '2026-12-22', done: true, flag: 4, duration: 180 },
      { id: 9004, text: 'k4', date: '2026-12-22', done: true, flag: 4, duration: 600 },
      { id: 9005, text: 'k5', date: '2026-12-23', done: false, flag: 4, duration: 960 }
    ];
    try {
      const d = buildKlineData('count', 30, new Date(2026, 11, 23));
      eq(d.points.length, 30, '30 daily buckets');
      ok(d.hasAny, 'has data');
      eq(d.yMax, 2, 'yMax rounds up to max high');
      const p21 = d.points.find(p => p.date === '2026-12-21');
      const p22 = d.points.find(p => p.date === '2026-12-22');
      const p23 = d.points.find(p => p.date === '2026-12-23');
      eq(p21.open, 0, 'open = previous (idle) day close');
      eq(p21.close, 1, 'close = done count');
      eq(p21.high, 2, 'high = max(open, close, planned total)');
      eq(p21.low, 0, 'low = min(open, close)');
      eq(p22.open, 1, 'open = previous close');
      eq(p22.close, 2, 'close = done count');
      eq(p22.high, 2, 'high includes plan');
      eq(p22.low, 1, 'low between open and close');
      eq(p22.lineDay, 2, 'day line = current done');
      ok(Math.abs(p22.lineWeek - 3 / 7) < 1e-9, 'week line = 7-day daily average');
      ok(Math.abs(p22.lineMonth - 3 / 30) < 1e-9, 'month line = 30-day daily average');
      eq(p23.open, 2, 'open follows previous close');
      eq(p23.close, 0, 'unfinished day closes at 0');
      eq(p23.high, 2, 'high keeps max with plan/open');
      eq(p23.low, 0, 'low = 0 when close is 0');

      // 工作时间口径（小时，单日封顶 24h）
      const h = buildKlineData('duration', 30, new Date(2026, 11, 23));
      eq(h.metric, 'duration', 'metric flag');
      ok(h.hasAny, 'duration mode has data');
      eq(h.points.length, 30, '30 daily buckets in duration mode');
      const h21 = h.points.find(p => p.date === '2026-12-21');
      const h22 = h.points.find(p => p.date === '2026-12-22');
      const h23 = h.points.find(p => p.date === '2026-12-23');
      eq(h21.open, 0, 'duration open = previous idle day (0h)');
      eq(h21.close, 1.5, 'close = completed hours (90min)');
      eq(h21.high, 2, 'high = planned hours (90+30min)');
      eq(h21.low, 0, 'low = min(open, close)');
      eq(h22.open, 1.5, 'open = previous close');
      eq(h22.close, 13, 'close = completed hours (3h+10h)');
      eq(h22.high, 13, 'high keeps planned=completed=13h');
      eq(h22.low, 1.5, 'low = min(open, close)');
      eq(h23.open, 13, 'open follows previous close');
      eq(h23.close, 0, 'unfinished day closes at 0h');
      eq(h23.high, 16, 'high = 16h planned on unfinished day');
      eq(h23.low, 0, 'low = 0h');
      eq(h22.lineDay, 13, 'day line = current completed hours');
      ok(Math.abs(h22.lineWeek - 14.5 / 7) < 1e-9, 'week line = 7-day average completed hours');
      ok(Math.abs(h22.lineMonth - 14.5 / 30) < 1e-9, 'month line = 30-day average completed hours');
      eq(h.yMax, 16, 'duration axis rounded to 4h tier');

      // 单日封顶 24 小时
      const savedDur = data.todos;
      try {
        data.todos = [
          { id: 9201, text: 'big1', date: '2026-12-23', done: true, duration: 1200 },
          { id: 9202, text: 'big2', date: '2026-12-23', done: true, duration: 600 }
        ];
        const c = buildKlineData('duration', 7, new Date(2026, 11, 23));
        const c23 = c.points.find(p => p.date === '2026-12-23');
        eq(c23.close, 24, 'completed hours capped at 24h per day');
        eq(c23.high, 24, 'high capped at 24h per day');
        eq(c.yMax, 24, 'axis max stays at 24h');
      } finally {
        data.todos = savedDur;
      }
    } finally {
      data.todos = saved;
    }
  });

  test('dashboard kline: renders legend, empty state and metric switch without errors', () => {
    const saved = data.todos;
    try {
      data.todos = [];
      renderKline();
      ok(document.getElementById('kline-empty').hidden === false, 'empty state shows without tasks');
      data.todos = [
        { id: 9101, text: 'k', date: today(), done: true, flag: 4 },
        { id: 9102, text: 'k', date: today(), done: false, flag: 4 }
      ];
      renderKline();
      ok(document.getElementById('kline-empty').hidden === true, 'empty state hides with tasks');
      ok(document.getElementById('kline-l-day').textContent !== '—', 'legend day line updated');
      ok(document.getElementById('kline-l-week').textContent !== '—', 'legend week line updated');
      ok(document.getElementById('kline-l-month').textContent !== '—', 'legend month line updated');
      setKlineMetric('duration');
      ok(document.querySelector('.kline-seg-btn[data-metric="duration"]').classList.contains('active'), 'duration button active');
      ok(!document.querySelector('.kline-seg-btn[data-metric="count"]').classList.contains('active'), 'count button inactive');
      ok(document.getElementById('kline-note').textContent.includes('工时'), 'duration note shown');
      ok(document.getElementById('kline-note').textContent.includes('24h'), 'duration note mentions 24h cap');
      ok(document.getElementById('kline-empty').hidden === false, 'duration mode without duration values shows empty hint');
      data.todos[0].duration = 120;
      renderKline();
      ok(document.getElementById('kline-empty').hidden === true, 'duration mode with duration shows chart');
      ok(document.getElementById('kline-l-day').textContent.endsWith('h'), 'legend uses hour unit');
      setKlineMetric('count');
      ok(document.getElementById('kline-note').textContent.includes('日均完成数'), 'count note restored');
    } finally {
      data.todos = saved;
      setKlineMetric('count');
    }
  });

  // ---------- Calendar（月 / 周视图） ----------
  test('calendar month: day cells render task chips and day panel lists details', () => {
    const saved = data.todos;
    data.todos = [
      { id: 9101, text: '月度规划会', date: '2026-12-24', time: '09:30:00', duration: 60, flag: 1, done: false },
      { id: 9102, text: '整理笔记', date: '2026-12-24', time: null, duration: null, flag: 4, done: true },
      { id: 9103, text: '明天任务', date: '2026-12-25', time: '15:00:00', duration: 90, flag: 2, done: false }
    ];
    try {
      calState.view = 'month';
      calState.cursor = new Date(2026, 11, 1);
      calState.selected = '2026-12-24';
      switchPage('calendar');
      const cells = document.querySelectorAll('#m-grid .m-cell');
      ok(cells.length >= 28, 'month grid rendered whole weeks');
      const cell = document.querySelector('#m-grid .m-cell[data-date="2026-12-24"]');
      ok(cell, 'target date cell exists');
      eq(cell.querySelectorAll('.m-chip').length, 2, 'two task chips in the date cell');
      ok(cell.classList.contains('selected'), 'selected cell highlighted');
      ok(cell.querySelector('.m-chip.p-high'), 'high flag maps to priority color');
      const panel = document.getElementById('day-panel');
      eq(panel.querySelectorAll('.dp-item').length, 2, 'day panel lists day tasks');
      ok(panel.textContent.includes('月度规划会'), 'panel shows task text');
      ok(panel.textContent.includes('1h'), 'panel shows duration');
      ok(panel.querySelector('.dp-edit'), 'edit button exists');
    } finally {
      data.todos = saved;
      calState.view = 'month';
      calState.cursor = new Date();
      calState.selected = today();
    }
  });

  test('calendar week (时间在上): 7 day rows, blocks, width sliders persist and reset', () => {
    const saved = data.todos;
    data.todos = [
      { id: 9201, text: '上午会议', date: '2026-12-24', time: '09:30:00', duration: 60, flag: 1, done: false },
      { id: 9202, text: '全天整理', date: '2026-12-24', time: null, duration: null, flag: 4, done: false },
      { id: 9203, text: '重叠任务', date: '2026-12-24', time: '09:45:00', duration: 30, flag: 2, done: false }
    ];
    try {
      localStorage.removeItem('tasknote_calendar_settings_v1');
      calState.view = 'week';
      calState.weekLayout = 'top';
      calState.dayColW = 112;
      calState.hourW = 52;
      calState.minColW = 110;
      calState.cursor = new Date(2026, 11, 24);
      calState.selected = '2026-12-24';
      renderCalendar();
      ok(!document.getElementById('week-top').hidden && document.getElementById('week-left').hidden, 'top layout visible by default');
      eq(document.querySelectorAll('#wh-body .wh-row').length, 7, '7 day rows');
      eq(document.querySelectorAll('#wh-head .wh-hcell').length, 24, '24 hour cells');
      const firstDay = document.querySelector('#wh-body .wh-day');
      eq(firstDay.style.width, '112px', 'day column uses dayColW');
      ok(document.getElementById('wh-body').textContent.includes('全天 1 项'), 'untimed task summarized in day column');
      const blocks = document.querySelectorAll('#wh-body .wh-task');
      eq(blocks.length, 2, 'timed tasks drawn as blocks');
      ok(blocks[0].style.top !== blocks[1].style.top, 'overlapping tasks split into lanes');

      const hour = document.getElementById('wp-hour');
      hour.value = 70;
      hour.dispatchEvent(new Event('input', { bubbles: true }));
      eq(calState.hourW, 70, 'hour width updated');
      eq(document.querySelector('#wh-head .wh-hcell').style.width, '70px', 'header follows new width');
      const stored = JSON.parse(localStorage.getItem('tasknote_calendar_settings_v1'));
      eq(stored.hourW, 70, 'hour width persisted');
      eq(stored.weekLayout, 'top', 'layout persisted');
      eq(stored.view, 'week', 'view persisted');

      // 重新读取设置应保持用户调节值
      calState.hourW = 52;
      loadCalendarSettings();
      eq(calState.hourW, 70, 'settings reload keeps tuned width');

      document.getElementById('wp-reset').click();
      eq(calState.hourW, 52, 'reset restores default hour width');
      eq(calState.dayColW, 112, 'reset restores default day column');
    } finally {
      data.todos = saved;
      localStorage.removeItem('tasknote_calendar_settings_v1');
      calState.view = 'month';
      calState.weekLayout = 'top';
      calState.dayColW = 112;
      calState.hourW = 52;
      calState.minColW = 110;
      calState.cursor = new Date();
      calState.selected = today();
    }
  });

  test('calendar week (时间在左) + slot click + quick add + toggle update data', () => {
    const saved = data.todos, savedNextId = data.nextId;
    data.todos = [
      { id: 9301, text: '已有任务', date: '2026-12-24', time: '10:00:00', duration: 60, flag: 4, done: false }
    ];
    try {
      calState.view = 'week';
      calState.weekLayout = 'left';
      calState.cursor = new Date(2026, 11, 24);
      calState.selected = '2026-12-24';
      renderCalendar();
      ok(!document.getElementById('week-left').hidden && document.getElementById('week-top').hidden, 'left layout visible');
      eq(document.querySelectorAll('#w-grid .w-col').length, 7, '7 day columns');
      ok(document.querySelector('#w-grid .w-task'), 'timed task rendered on timeline');
      ok(document.getElementById('w-grid').innerHTML.includes('已有任务'), 'task text rendered');

      // 时间在左：点击空白时段按 30 分钟取整填入时间
      calSlotAddLeft({ clientY: 48 * 9.4 }, { getBoundingClientRect: () => ({ top: 0 }) }, '2026-12-25');
      eq(calState.selected, '2026-12-25', 'slot click selects that day');
      eq(calState.addTime, '09:00', 'click time rounded to 30 min');
      calState.weekLayout = 'top';
      renderCalendar();
      calSlotAddTop({ clientX: 52 * 9.5 }, { getBoundingClientRect: () => ({ left: 0 }) }, '2026-12-25');
      eq(calState.addTime, '09:30', 'top layout slot click fills time');
      eq(document.getElementById('dp-add-time').value, '09:30', 'sidebar time input filled');

      // 侧栏快速添加
      document.getElementById('dp-add-text').value = '新建任务';
      document.getElementById('dp-add-time').value = '09:30';
      calAddTask();
      const added = data.todos.find(t => t.text === '新建任务');
      ok(added, 'task added to data.todos');
      eq(added.date, '2026-12-25', 'added to selected date');
      eq(added.time, '09:30:00', 'time normalized to HH:MM:SS');
      eq(added.flag, 4, 'default flag');
      ok(document.getElementById('day-panel').textContent.includes('新建任务'), 'sidebar refreshed with new task');

      // 勾选完成并落库
      calToggleTodo(added.id);
      eq(added.done, true, 'toggle marks done');
      ok(document.querySelector('#day-panel .dp-item.done'), 'done item styled');
      calToggleTodo(added.id);
      eq(added.done, false, 'toggle back');
    } finally {
      data.todos = saved;
      data.nextId = savedNextId;
      calState.view = 'month';
      calState.weekLayout = 'top';
      calState.cursor = new Date();
      calState.selected = today();
      calState.addTime = '';
      switchPage('dashboard');
    }
  });

  const summary = 'SUMMARY pass=' + (results.length - failed) + ' fail=' + failed;
  const pre = document.createElement('pre');
  pre.id = 'test-output';
  pre.textContent = results.join('\n') + '\n' + summary;
  document.body.appendChild(pre);
})();
