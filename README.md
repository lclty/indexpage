# indexpage

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)

简体中文 | [English](README-en.md)

简洁、现代、支持中英文双语和深浅主题的个人主页 / 链接聚合页。  
适用于开发者、VOCALOID 爱好者、Coser 或任何想拥有一个「技术感 + 二次元」风格自我介绍页面的用户。

> 在线预览：[https://lclty.cn](https://lclty.cn) （需自行部署）

## ✨ 主要特性

- 🌗 **三种主题模式**：日间 / 夜间 / 跟随系统，一键切换，偏好自动保存
- 🌐 **双语支持**：中文 / English 实时切换，所有文案通过 `international.json` 管理
- 📱 **完全响应式**：适配桌面、平板、手机，侧边栏在移动端自动折叠
- ⏰ **实时时钟**：显示当前时间 + 本地 UTC 偏移量
- 🛠️ **动态项目列表**：通过 `projects.txt` 添加任意按钮（博客、状态页、开源项目等）
- 💻 **设备配置展示**：三段式硬件表格（台式机 / 便携设备 / NAS），清晰美观
- 🔗 **社交链接集成**：Bilibili / GitHub / 知乎 / Steam / Telegram / X / YouTube / Wikipedia 等
- 🎨 **纯静态、零依赖**：HTML + CSS + 原生 JavaScript，无需构建，开箱即用

## 📁 文件结构

```
indexpage/
├── index.html              # 主页面结构
├── styles.css              # 样式表（主题变量、响应式布局）
├── script.js               # 主题切换、i18n、项目加载、时钟等逻辑
├── fontsawesome.css        # Font Awesome 本地样式
├── international.json      # 中英文双语文本库
├── projects.txt            # 项目按钮列表（图标 + 链接 + 双语描述）
├── myself.png              # 头像图片（替换成自己的）
├── icon.ico                # 网站 favicon
├── LICENSE                 # 开源协议
├── README.md               # 你现在正在阅读的文件
├── README-en.md            # 你现在正在阅读的文件的英语版本
└── webfonts/               # Font Awesome 字体文件
    ├── fa-brands-400.woff2
    ├── fa-regular-400.woff2
    ├── fa-solid-900.woff2
    └── fa-v4compatibility.woff2
```


## 🚀 部署指南

本项目为纯静态页面，可部署在任何 Web 服务器或托管平台。

### 方式一：GitHub Pages（推荐）
1. Fork 本仓库或新建仓库，将代码推送到 `main` 分支。
2. 进入仓库 **Settings → Pages**，将分支设置为 `main`，文件夹选 `/ (root)`。
3. 几分钟后即可通过 `https://<你的用户名>.github.io/indexpage/` 访问。

### 方式二：本地预览
```bash
# 使用 Python 启动简易服务器
python -m http.server 8080
# 或使用 VS Code Live Server 插件
```
> 直接双击 `index.html` 可能因 `fetch` 跨域限制导致项目列表无法加载，建议使用本地服务器。

### 方式三：其他托管平台
- Netlify / Vercel / 云服务器 / 对象存储等，上传整个目录即可。

## 🛠️ 自定义指南

### 1. 修改个人信息及社交链接

**头像**：替换 `myself.png`（建议正方形，尺寸 200×200 以上）。  
**姓名、简介、位置**：编辑 `international.json` 中 `zh` / `en` 下的以下字段：
```json
"profile-name": "洛辰",
"profile-bio": "在校大学生，锦依卫一枚……",
"location-text": "上海，中国"
```
**社交链接 URL**：直接修改 `index.html` 中对应 `<a>` 标签的 `href` 属性，保留图标和 `data-i18n` 即可。  
**新增/删除社交平台**：在 `<div class="social-links">` 内增加或删除对应的 `<a>` 标签，并确保 `international.json` 中有对应的翻译 key（如需）。

### 2. 修改设备配置

编辑 `index.html` 中三个 `spec-table-wrapper` 部分，按需修改表格内的 CPU、GPU、内存等值。  
表格标题通过 `data-i18n` 翻译，对应的文案在 `international.json` 中的 `desktop-device` / `portable-device` / `nas-device`。

### 3. 管理项目按钮（projects.txt）

每行格式（`$cut$` 为分隔符）：
```
图标类$cut$链接$cut$中文描述$cut$英文描述
```
示例：
```
fa-solid fa-blog$cut$https://blog.lclty.cn$cut$个人博客$cut$Blog
```
- 图标类：支持 Font Awesome 任意图标（`fa-solid` / `fa-regular` / `fa-brands`）。
- 按钮会根据当前语言自动显示对应的描述文字。

### 4. 修改主题色、圆角、间距

所有设计令牌（颜色、阴影、圆角）均定义在 `styles.css` 的 `:root` 及 `[data-theme="dark"]` / `[data-theme="light"]` 中。可直接修改 CSS 变量实现全局换肤。

### 5. 更新年份版权

脚本会自动在页脚显示当前年份，无需手动维护。

## 🌟 技术栈

- 原生 HTML5 / CSS3 / JavaScript (ES6+)
- Flexbox 布局、CSS Grid（辅助）
- CSS 自定义属性（主题切换）
- LocalStorage 存储用户偏好
- Fetch API 加载动态数据
- Font Awesome 7 图标库

## 🤝 贡献

欢迎提交 Issue 或 Pull Request 来改进项目，例如：
- 修复移动端布局细节
- 增加更多国际化语言
- 优化无障碍访问

## 📄 许可证

本项目基于 [MIT License](LICENSE) 开源。  


## 💬 致谢

- 图标库：[Font Awesome](https://fontawesome.com/)
- 灵感来源：GitHub 上众多简约优雅的个人卡片设计
- 洛天依及 VOCALOID 社区带来的无限创意
- DeepSeek、ChatGPT、Gemini

---

**Enjoy building your own homepage!** 🌸  
如果本项目对你有帮助，欢迎点亮 ⭐ Star。
