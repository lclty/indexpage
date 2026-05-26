# indexpage

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)

[简体中文](README.md) | English

A clean, modern personal homepage / link aggregator with bilingual support (Chinese/English) and light/dark theme.  
Suitable for developers, VOCALOID fans, cosplayers, or anyone who wants a "tech + anime" style self-intro page.

> Live preview: [https://lclty.cn](https://lclty.cn) (deploy your own)

## ✨ Features

- 🌗 **Three theme modes**: Light / Dark / Auto (follows system), one‑click switch, preference saved
- 🌐 **Bilingual support**: Chinese / English real‑time switching, all text managed via `international.json`
- 📱 **Fully responsive**: Works on desktop, tablet, and mobile; sidebar collapses automatically on small screens
- ⏰ **Real‑time clock**: Displays current time + local UTC offset
- 🛠️ **Dynamic project list**: Add any buttons (blog, status page, open source projects, etc.) via `projects.txt`
- 💻 **Device specs showcase**: Three‑column hardware tables (Desktop / Portable / NAS) clean and clear
- 🔗 **Social links integrated**: Bilibili / GitHub / Zhihu / Steam / Telegram / X / YouTube / Wikipedia and more
- 🎨 **Pure static, zero dependencies**: HTML + CSS + vanilla JavaScript, no build step, ready to use

## 📁 File Structure

```
indexpage/
├── index.html              # Main page structure
├── styles.css              # Styles (theme variables, responsive layout)
├── script.js               # Theme switching, i18n, project loading, clock, etc.
├── fontsawesome.css        # Font Awesome local styles
├── international.json      # Chinese/English text database
├── projects.txt            # Project buttons (icon + URL + bilingual description)
├── myself.png              # Avatar image (replace with yours)
├── icon.ico                # Website favicon
├── LICENSE                 # Open source license
├── README.md               # This file's Chinese version
├── README-en.md            # This file
└── webfonts/               # Font Awesome font files
    ├── fa-brands-400.woff2
    ├── fa-regular-400.woff2
    ├── fa-solid-900.woff2
    └── fa-v4compatibility.woff2
```

## 🚀 Deployment Guide

This is a purely static site – you can deploy it on any web server or hosting platform.

### Option 1: GitHub Pages (recommended)
1. Fork this repository or create a new one, push the code to the `main` branch.
2. Go to repository **Settings → Pages**, set branch to `main` and folder to `/ (root)`.
3. After a few minutes, it will be available at `https://<your-username>.github.io/indexpage/`.

### Option 2: Local preview
```bash
# Use Python to start a simple server
python -m http.server 8080
# Or use VS Code Live Server extension
```
> Double‑clicking `index.html` may cause `fetch` cross‑origin errors that prevent the project list from loading. Use a local server instead.

### Option 3: Other hosting platforms
- Netlify / Vercel / cloud server / object storage, etc. – upload the whole directory.

## 🛠️ Customization Guide

### 1. Modify personal info and social links

**Avatar**: Replace `myself.png` (square recommended, 200×200+ pixels).  
**Name, bio, location**: Edit the following fields under `zh` / `en` in `international.json`:
```json
"profile-name": "Your Name",
"profile-bio": "Your short bio...",
"location-text": "City, Country"
```
**Social link URLs**: Directly edit the `href` attribute of the corresponding `<a>` tag in `index.html`, keep the icon and `data-i18n`.  
**Add/remove platforms**: Add or remove `<a>` tags inside `<div class="social-links">`, and make sure there are corresponding translation keys in `international.json` (if needed).

### 2. Modify device specs

Edit the three `spec-table-wrapper` sections in `index.html` – change CPU, GPU, memory, etc. as needed.  
Table titles are translated via `data-i18n`; corresponding keys in `international.json` are `desktop-device`, `portable-device`, `nas-device`.

### 3. Manage project buttons (projects.txt)

Each line format (separator `$cut$`):
```
icon-class$cut$url$cut$Chinese description$cut$English description
```
Example:
```
fa-solid fa-blog$cut$https://blog.example.com$cut$个人博客$cut$Blog
```
- Icon class: any Font Awesome icon (`fa-solid` / `fa-regular` / `fa-brands`).
- The button description will automatically switch based on the current language.

### 4. Modify theme colors, border radius, spacing

All design tokens (colors, shadows, border radius) are defined in `styles.css` inside `:root`, `[data-theme="dark"]`, and `[data-theme="light"]`. Change CSS variables to globally restyle the page.

### 5. Copyright year

The script automatically updates the footer with the current year – no manual maintenance needed.

## 🌟 Tech Stack

- Native HTML5 / CSS3 / JavaScript (ES6+)
- Flexbox layout, CSS Grid (auxiliary)
- CSS Custom Properties (theming)
- LocalStorage for user preference persistence
- Fetch API for dynamic data loading
- Font Awesome 7 icon library

## 🤝 Contributing

Issues and Pull Requests are welcome – for example:
- Fix mobile layout details
- Add more international languages
- Improve accessibility

## 📄 License

This project is open‑sourced under the [MIT License](LICENSE).

## 💬 Acknowledgements

- Icons by [Font Awesome](https://fontawesome.com/)
- Inspiration from many clean and elegant personal card designs on GitHub
- Luo Tianyi and the VOCALOID community for endless creativity
- DeepSeek, ChatGPT, Gemini

---

**Enjoy building your own homepage!** 🌸  
If this project helps you, feel free to leave a ⭐ Star.