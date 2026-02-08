# 个人主页 + AI 工具导航 — 最小可部署模板

此仓库为可直接部署到 Vercel 的最小模板，功能包括：

- 静态前端（Next.js + Tailwind CSS）展示工具导航（移动优先响应式）。
- 在线编辑页 `/edit`，通过 serverless API 使用 GitHub API 将 `data/tools.json` 写回仓库（需要授权）。

主要文件

- `pages/index.js`：主页，展示工具卡片。
- `pages/edit.js`：编辑界面，加载并提交 JSON。
- `pages/api/tools.js`：从 GitHub 读取 `data/tools.json`（失败时回退到内置数据）。
- `pages/api/update.js`：受保护的写回接口，使用 `EDITOR_SECRET` 验证并通过 `GITHUB_TOKEN` 提交文件。
- `data/tools.json`：示例工具列表（可由编辑界面写回）。

快速开始（本地）

先决条件：Node.js 18+、npm

1. 安装依赖：

```bash
npm install
```

2. 在项目根目录创建 `.env.local`（仅本地使用）：

```
GITHUB_TOKEN=ghp_xxx             # 仅本地测试用，生产不要放客户端
REPO_OWNER=your-username         # 仓库拥有者
REPO_NAME=your-repo              # 仓库名
BRANCH=main                      # 可选
FILE_PATH=data/tools.json        # 可选
EDITOR_SECRET=some-secret        # 编辑器的共享密钥
```

3. 本地运行：

```bash
npm run dev
```

4. 在浏览器打开 `http://localhost:3000` 查看主页，访问 `http://localhost:3000/edit` 测试编辑功能（保存时会提示输入 `EDITOR_SECRET` 并调用 `/api/update`）。

注意（本地测试）

- 若不想在本地暴露真实 `GITHUB_TOKEN`，可以在 `.env.local` 中省略 `GITHUB_TOKEN`，此时 `/api/tools` 会回退到仓库内的 `data/tools.json`，但 `/api/update` 无法写回。
- 为避免在客户端泄露 token，编辑保存时由 serverless（或本地开发服务器）使用环境变量中的 `GITHUB_TOKEN` 发起请求，前端仅持有 `EDITOR_SECRET` 临时输入。

部署到 Vercel（步骤）

1. 创建或推送项目到 GitHub（将本模板文件放入仓库）。
2. 登录 Vercel，点击 "Import Project" 并选择你的 GitHub 仓库。
3. 在 Vercel 项目设置 -> Environment Variables 中添加以下变量（Production & Preview）：

```
GITHUB_TOKEN=ghp_xxx           # 必需，权限说明见下
REPO_OWNER=your-username
REPO_NAME=your-repo
BRANCH=main
FILE_PATH=data/tools.json
EDITOR_SECRET=some-secret
```

4. Vercel 会自动构建并部署项目。部署后访问你在 Vercel 分配的域名。

GitHub Token 权限建议

- 公共仓库：使用 `public_repo` 权限即可。
- 私有仓库或需要写入：需要 `repo` 权限（慎用，最小化权限并专门为本项目创建 token）。

编辑工作流说明

- 打开 `/edit`，点击“加载当前”会从 GitHub（或回退到内置）读取 `data/tools.json` 并填充编辑器。
- 编辑完成点击“保存并写回仓库”会弹出一个对话框要求输入 `EDITOR_SECRET`（避免把写权限暴露在页面上）。
- 服务端会使用 `GITHUB_TOKEN` 调用 GitHub API 更新 `data/tools.json`，提交信息为 `Update tools.json via web editor`。

安全与注意事项

- 切勿把 `GITHUB_TOKEN` 写入前端代码或公共仓库。务必通过 Vercel 的环境变量保存。
- `EDITOR_SECRET` 是保护写入接口的简单措施，但不是完全安全的认证；若需要更强认证，请接入 GitHub OAuth 或其他认证服务。
- 多人同时编辑可能导致冲突；考虑引入锁机制或用数据库（Supabase/Firebase/Airtable）替代写回仓库的方式以减少冲突。

常见问题与排查

- 500 错误（GITHUB_TOKEN 未配置）：检查 Vercel 环境变量是否正确并已重新部署。
- 401 未授权（编辑时）：确认输入的 `EDITOR_SECRET` 与环境变量一致。
- 写回失败（sha mismatch）：可能是远端文件在并发中被更新，重试或拉取最新内容再提交。

下一步建议

- 若希望更流畅多人编辑体验，建议替换为 Supabase 或 Firebase 存储并用客户端 SDK 管理数据。
- 若希望在仓库中保存历史与 PR 流程，可把写入改为创建分支并打开 Pull Request（可用 GitHub API 实现）。

---

README 已更新到本项目，请参考本文件以继续本地测试或部署到 Vercel。

