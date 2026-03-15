# 个人主页

简约的个人作品集网站，易于配置和部署。

## 配置

编辑 `config.json` 文件，填入你的个人信息：
- 基本信息（姓名、职位）
- 联系方式
- 技能列表
- 工作经历
- 教育背景
- 项目经验

## 本地预览

```bash
# 使用 Python
python -m http.server 8000

# 或使用 Node.js
npx serve
```

访问 http://localhost:8000

## 部署到公网

### 方式1: Vercel (推荐)
1. 安装 Vercel CLI: `npm i -g vercel`
2. 运行: `vercel`
3. 按提示完成部署

### 方式2: Netlify
1. 安装 Netlify CLI: `npm i -g netlify-cli`
2. 运行: `netlify deploy --prod`

### 方式3: GitHub Pages
1. 推送代码到 GitHub
2. 在仓库设置中启用 GitHub Pages
3. 选择主分支作为源

## 自定义域名

在部署平台的设置中添加你的域名，并在域名提供商处配置 DNS 记录。
