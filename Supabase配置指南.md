# Supabase 云同步配置指南

## 为什么选择 Supabase？

- **完全免费**：免费版额度足够个人使用
- **配置简单**：无需自己搭建服务器
- **稳定可靠**：企业级基础设施

---

## 步骤 1：注册 Supabase 账号

1. 访问 [https://supabase.com](https://supabase.com)
2. 点击 "Start your project"
3. 使用 GitHub 账号或邮箱注册

---

## 步骤 2：创建新项目

1. 登录后点击 "New Project"
2. 填写项目信息：
   - **Name**: `drunker-sync`（或你喜欢的名字）
   - **Database Password**: 设置一个强密码（记住它！）
   - **Region**: 选择离你最近的区域（新加坡或东京都可以）
3. 点击 "Create new project"
4. 等待约 2 分钟，项目创建完成

---

## 步骤 3：创建数据表

1. 项目创建好后，点击左侧菜单的 "SQL Editor"
2. 点击 "New query"
3. 复制以下 SQL 语句并粘贴：

```sql
create table drunker_data (
  id text primary key default 'single',
  materials jsonb default '[]'::jsonb,
  recipes jsonb default '[]'::jsonb,
  cabinet jsonb default '[]'::jsonb,
  updated_at timestamptz default now()
);

-- 启用 RLS（行级安全）
alter table drunker_data enable row level security;

-- 创建安全策略（允许所有人读写，仅限个人使用）
create policy "Allow all access"
  on drunker_data
  for all
  using (true)
  with check (true);
```

4. 点击 "Run" 执行 SQL
5. 看到 "Success. No rows returned" 表示成功

---

## 步骤 4：获取 API 凭证

1. 点击左侧菜单的 "Project Settings" → "API"
2. 找到以下信息：
   - **Project URL**: 类似 `https://xxxxx.supabase.co`
   - **anon public**: 一串很长的字符串（以 `ey` 开头）

---

## 步骤 5：在 App 中配置

1. 打开 Drunker App
2. 进入 "设置" 页面
3. 在 "云同步" 区域：
   - 填入刚才复制的 Project URL
   - 填入刚才复制的 anon public key
4. 点击 "保存配置"

---

## 步骤 6：开始使用！

配置完成后：
- ✅ 手机和电脑会自动同步数据
- ✅ 修改数据后 1 秒内自动上传
- ✅ 打开 App 时自动下载最新数据
- ✅ 每 30 秒自动检查更新

---

## 在多设备上使用

在第二台设备上：
1. 打开 App，进入 "设置"
2. 填入相同的 Supabase URL 和 Key
3. 点击 "立即同步"
4. 数据会自动从云端下载到这台设备

---

## 常见问题

### Q: 免费版够用吗？
A: 完全够用！免费版提供：
- 500MB 数据库存储（你的数据可能只有几 KB）
- 每月 2GB 带宽
- 足够你用一辈子

### Q: 数据安全吗？
A: 数据存储在云端，非常安全。但是由于这是个人使用的简单方案，不要把敏感信息（比如密码）存进去。

### Q: 我可以换个更安全的方案吗？
A: 当然可以！目前这个是最简单的方案。如果需要更好的安全性，可以考虑添加用户登录功能。

---

## 重置数据

如果想完全重置云端数据：
1. 在 Supabase 后台点击 "Table Editor"
2. 找到 `drunker_data` 表
3. 点击删除按钮清空数据
4. 在 App 中点击 "立即同步" 重新上传
