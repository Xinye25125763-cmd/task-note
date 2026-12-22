# TaskNote 时序

个人自我管理系统：待办事项、日历视图、人生热力图、OKR 目标管理与知识库（Markdown 笔记），支持本地离线使用与 Supabase 账号云同步。

纯前端项目，无需构建：直接用浏览器打开 `index.html` 即可使用。

**在线地址**：<https://tasknote.online/>（自定义域名，GitHub Pages `master` 分支根目录自动部署；原 <https://xinye25125763-cmd.github.io/task-note/> 会自动跳转）

## 功能

- **待办**：优先级旗标、日期选择、未来 7 天 / 无优先级 / 已完成筛选、逾期分组
- **日历**：按天查看任务分布
- **人生热力图**：按年展示每日完成任务数、活跃天数、单日最高与连续天数
- **OKR**：年 / 季 / 月 / 周目标与关键结果进度
- **知识库**：分类树、标签、收藏、置顶、搜索、Markdown 编辑与预览（标题、加粗/斜体/删除线、行内代码与代码块、有序/无序列表、引用、分割线、链接与图片）
- **同步**：登录后本地与云端按保存时间自动合并，冲突时较新的一方胜出并回写本地

## 本地运行

```bash
# 直接打开即可
open index.html

# 或起一个静态服务器
python3 -m http.server 8080
# 访问 http://127.0.0.1:8080
```

## 开启云同步（Supabase）

`app.js` 顶部配置了 `SUPABASE_URL` 与 `SUPABASE_ANON_KEY`（anon key 可公开，安全依赖 RLS）。
在自己的 Supabase 项目执行：

```sql
create table if not exists public.user_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_data enable row level security;

create policy "user_data_select_own" on public.user_data
  for select using (auth.uid() = user_id);

create policy "user_data_insert_own" on public.user_data
  for insert with check (auth.uid() = user_id);

create policy "user_data_update_own" on public.user_data
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
```

不配置 Supabase 也能完整使用，数据仅保存在浏览器 `localStorage`（键：`tasknote_data`）。

### 上线后需要同步修改的 Supabase Auth 配置

线上部署后，到 Supabase Dashboard → **Authentication → URL Configuration**：

- **Site URL** 改为 `https://tasknote.online/`
- **Redirect URLs** 加入 `https://tasknote.online/`（如仍使用 Pages 默认域名，可同时保留 `https://xinye25125763-cmd.github.io/task-note/`；本地调试保留 `http://localhost:8080`）

注册确认邮件里的回跳链接会使用 Site URL；不改的话，线上注册邮件会跳回旧地址（如 localhost）导致无法完成验证。另外请确认 `user_data` 表和上面的 RLS 策略已执行，否则登录后同步会提示失败。

## 数据与迁移

- `data.version` 当前为 **3**：热力图不再存独立计数器，而是由 `todos` 中 `done + date` 实时派生。
- 打开旧数据 / 导入旧备份时会自动执行 `migrateData()`：补齐缺失字段、修正重复或越界的 `id`、丢弃旧版 `heatmap` 字段。
- 导入、清除数据会在刷新前同步落盘，不再因 300ms 防抖被页面卸载取消。

## 测试

零依赖冒烟测试，用本机 Chrome / Edge 无头运行（26 条断言，覆盖 Markdown XSS、标签注入、同步合并、失败提示、初始化去重、热力图派生、筛选语义等）：

```bash
node tests/run-smoke.js
# 浏览器不在默认路径时：
CHROME_PATH=/path/to/chrome node tests/run-smoke.js
```

## 本次优化摘要

- **P0 安全与数据**
  - `renderMarkdown()` 改为先整体转义再用占位符还原代码块，阻止存储型 XSS；链接 URL 继续只允许 `http/https/mailto/tel`
  - 标签渲染改为 `data-tag` + 容器事件委托；`escHtml` 补全单双引号转义；侧栏用户信息、Toast 不再把用户输入拼进 `innerHTML`
  - 云端写入统一走 `pushToCloud()` 并检查 `upsert` 返回的 `error`，失败显示“同步失败，点击重试”
  - 导入 / 清除数据前同步写入 `localStorage` 再刷新
- **P1 同步与性能**
  - 登录合并改为时间戳比较 + 较新者胜出，云端胜出时写回本地；移除初始化时 `getSession()` 的重复加载
  - `onAuthStateChange` 回调只做同步状态更新，网络同步延后执行并防重入；对同一用户重复事件去重
  - `pagehide` / `visibilitychange(hidden)` 落盘；断网恢复（`online`）或切回前台时重试云端同步
  - 热力图改为从 todos 派生
  - 笔记输入：模型立即更新、列表/预览 250ms 防抖重绘、字数只改数字节点
  - 粒子卡片：重绘前清理旧 rAF / IntersectionObserver / ResizeObserver；缓存尺寸避免逐帧回流；`prefers-reduced-motion` 下只画静态一帧
- **P2 体验**
  - 分类树增加删除入口（含子分类清理与选中态重置）
  - Markdown 支持有序列表
  - 搜索改为状态化：重绘后仍生效，覆盖标题、全文正文与标签，并显示无结果空态
  - 待办、KR、标签、分类输入框排除中文输入法合成中的回车
  - “最近 7 天 / 收集箱”改为“未来 7 天（今天起 7 天）/ 无优先级”，与实际筛选一致
  - 登录弹窗支持 Esc、关闭按钮、Tab 焦点循环，注册成功提示使用独立成功样式
  - 待办勾选框与笔记条目可键盘聚焦和操作；历史年份的连续天数改为“该年最长连续”
  - 删除无引用的日期区间工具函数

## 目录

```
index.html            页面结构
style.css             样式
app.js                数据层、同步、各页面渲染
tests/run-smoke.js    无头浏览器测试入口
tests/smoke-browser.js 测试断言（注入离线 Supabase mock）
```
