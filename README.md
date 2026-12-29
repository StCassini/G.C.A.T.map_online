# G.C.A.T. MAP — 通用航道标注地形图「第一版」介绍网站

基于 **RHINE LAB ANALYSIS OS** 风格打造的纯静态产品展示网站，内置 **G.C.A.T.map_test01** 3D 沙盘在线体验版（位于 `demo/`）。  
仓库已按 **GitHub → Cloudflare** 零构建直连规范配置完成，无需 Node 构建步骤，推送即可上线。

## 目录结构

```text
.
├── index.html          # 主站入口
├── css/style.css       # 主站样式
├── js/
│   ├── hexfield.js     # 首屏 2.5D 瓷白六棱柱波浪背景
│   ├── hazard-sim.js   # 暗色灾难天气与 A* 绕行推演模拟器
│   └── main.js         # 交互与动画控制
├── assets/img/         # 软件实机截图与图标
├── demo/               # 内置 G.C.A.T.map_test01 3D 网页版
├── wrangler.jsonc      # Cloudflare Workers 静态资源配置
├── _headers            # Cloudflare 缓存与安全响应头
├── .assetsignore       # 排除非站点文件上传
└── .gitignore
```

## 一、上传到 GitHub

1. 在 GitHub 新建一个空仓库（例如 `gcat-map-site`，不要勾选自动生成 README）。
2. 在本目录打开终端，执行：

```bash
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git branch -M main
git push -u origin main
```

## 二、在 Cloudflare 拉取并自动部署

### 方式 A：Cloudflare Workers（推荐，已配好 `wrangler.jsonc`）
1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Import a repository**（连接 GitHub）。
2. 选择刚刚上传的仓库。
3. **Build command（构建命令）**：留空。
4. **Deploy command（部署命令）**：保持默认 `npx wrangler deploy`。
5. 点击 **Save and Deploy**，等待约 20 秒即可访问分配的 `*.workers.dev` 域名。

### 方式 B：Cloudflare Pages
1. 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
2. 选择仓库后：
   - **Framework preset**：`None`
   - **Build command**：留空
   - **Build output directory**：`/`（或留空）
3. 点击 **Save and Deploy** 即可生成 `*.pages.dev` 站点；之后每次向 `main` 分支 `git push` 都会自动重新部署。
