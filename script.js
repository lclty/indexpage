// ============================================================
// script.js — 个人主页脚本（修复版）
// 功能：主题切换、实时时钟、i18n、项目列表
// ============================================================

(function () {
    'use strict';

    const htmlElement = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeIconSun = document.getElementById('themeIconSun');
    const themeIconMoon = document.getElementById('themeIconMoon');
    const langToggle = document.getElementById('langToggle');
    const timezoneText = document.getElementById('timezoneText');
    const currentYearSpan = document.getElementById('currentYear');
    const projectContainer = document.getElementById('projectButtons');

    const THEME_STORAGE_KEY = 'personal-site-theme';
    const LANG_STORAGE_KEY = 'personal-site-lang';
    const THEME_DARK = 'dark';
    const THEME_LIGHT = 'light';
    const THEME_AUTO = 'auto';

    let translations = {};
    let currentLang = 'zh';

    // 不在脚本内加入常量回退：直接读取 international.json 和 projects.txt

    // ==================== 主题管理 ====================
    function getSystemColorScheme() {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? THEME_DARK : THEME_LIGHT;
    }

    function getStoredTheme() {
        try { return localStorage.getItem(THEME_STORAGE_KEY); } catch (e) { return null; }
    }

    function setStoredTheme(theme) {
        try {
            if (theme === THEME_AUTO) localStorage.removeItem(THEME_STORAGE_KEY);
            else localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (e) {}
    }

    function applyTheme(mode) {
        // 将实际应用到页面的主题设置为“有效主题”，确保在 auto 情况下 CSS 也能生效
        const effective = (mode === THEME_AUTO) ? getSystemColorScheme() : mode;
        htmlElement.setAttribute('data-theme', (effective === THEME_DARK) ? THEME_DARK : THEME_LIGHT);
        // 额外记录当前模式（用于调试或扩展）
        htmlElement.setAttribute('data-theme-mode', mode);
    }

    function getCurrentMode() {
        const stored = getStoredTheme();
        if (stored === THEME_DARK || stored === THEME_LIGHT) return stored;
        return THEME_AUTO;
    }

    function isActuallyDark() {
        const mode = getCurrentMode();
        if (mode === THEME_DARK) return true;
        if (mode === THEME_LIGHT) return false;
        return getSystemColorScheme() === THEME_DARK;
    }

    function updateToggleButtonAppearance() {
        if (!themeIconSun || !themeIconMoon) return;
        const dark = isActuallyDark();
        themeIconSun.style.display = dark ? 'none' : 'inline-block';
        themeIconMoon.style.display = dark ? 'inline-block' : 'none';
    }

    function cycleTheme() {
        const currentMode = getCurrentMode();
        let nextMode;
        switch (currentMode) {
            case THEME_AUTO: nextMode = THEME_DARK; break;
            case THEME_DARK: nextMode = THEME_LIGHT; break;
            case THEME_LIGHT: nextMode = THEME_AUTO; break;
            default: nextMode = THEME_AUTO;
        }
        setStoredTheme(nextMode);
        applyTheme(nextMode);
        updateToggleButtonAppearance();
        if (themeToggle) {
            themeToggle.style.transform = 'scale(0.9)';
            setTimeout(() => { themeToggle.style.transform = ''; }, 150);
        }
    }

    // 系统颜色发生变化时，若处于 auto 模式则同步更新实际主题并刷新按钮外观
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (getCurrentMode() === THEME_AUTO) {
            applyTheme(THEME_AUTO);
            updateToggleButtonAppearance();
        }
    });

    if (themeToggle) themeToggle.addEventListener('click', cycleTheme);

    // ==================== 实时时间 ====================
    function updateTimeDisplay() {
        if (!timezoneText) return;
        const now = new Date();
        const offsetMinutes = -now.getTimezoneOffset();
        const offsetSign = offsetMinutes >= 0 ? '+' : '-';
        const offsetHours = Math.floor(Math.abs(offsetMinutes) / 60);
        const offsetRemaining = Math.abs(offsetMinutes) % 60;
        const utcOffset = `UTC${offsetSign}${String(offsetHours).padStart(2, '0')}:${String(offsetRemaining).padStart(2, '0')}`;
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        timezoneText.textContent = `${hours}:${minutes} (${utcOffset})`;
    }

    function initTimezone() {
        if (!timezoneText) return;
        updateTimeDisplay();
        const delay = (60 - new Date().getSeconds()) * 1000;
        setTimeout(() => {
            updateTimeDisplay();
            setInterval(updateTimeDisplay, 60000);
        }, delay);
    }

    // ==================== 当前年份 ====================
    function initCurrentYear() {
        if (currentYearSpan) currentYearSpan.textContent = new Date().getFullYear();
    }

    // ==================== i18n ====================
    async function loadTranslations() {
        try {
            const response = await fetch('international.json');
            if (!response.ok) throw new Error('HTTP ' + response.status);
            translations = await response.json();
        } catch (e) {
            console.warn('无法加载 international.json，保留页面默认文本', e);
            translations = {};
        }
    }

    function getBrowserLang() {
        return (navigator.language || navigator.userLanguage || '').startsWith('zh') ? 'zh' : 'en';
    }

    function getStoredLang() {
        try { return localStorage.getItem(LANG_STORAGE_KEY); } catch (e) { return null; }
    }

    function setStoredLang(lang) {
        try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) {}
    }

    function applyTranslation(lang) {
        currentLang = lang;
        htmlElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
        const dict = translations[lang] || {};

        // 更新所有 data-i18n 元素（跳过语言按钮，后面单独处理）
        // 对于包含链接的元素，仅更新链接文本以保留锚点和 href
        document.querySelectorAll('[data-i18n]').forEach(el => {
            if (el === langToggle) return;
            const key = el.getAttribute('data-i18n');
            if (key && dict[key]) {
                const link = el.querySelector('a');
                if (link) {
                    link.textContent = dict[key];
                } else {
                    el.textContent = dict[key];
                }
            }
        });

        // 语言按钮文字：仅当翻译中提供时更新，未提供则保留 HTML 中原始文字
        if (langToggle && dict['lang-switch-text']) {
            langToggle.textContent = dict['lang-switch-text'];
        }

        // 重新加载项目列表（跟随语言）
        loadProjects();
    }

    function toggleLanguage() {
        const newLang = currentLang === 'zh' ? 'en' : 'zh';
        setStoredLang(newLang);
        applyTranslation(newLang);
    }

    if (langToggle) langToggle.addEventListener('click', toggleLanguage);

    // ==================== 项目列表 ====================
    async function loadProjects() {
        if (!projectContainer) return;
        let projects = [];

        try {
            const response = await fetch('projects.txt');
            if (!response.ok) throw new Error('HTTP ' + response.status);
            const text = await response.text();
            const lines = text.split(/\r?\n/).map(s => s.trim()).filter(line => line !== '');
            projects = lines.map(line => {
                const parts = line.split('$cut$');
                if (parts.length >= 4) {
                    return {
                        icon: parts[0].trim(),
                        url: parts[1].trim(),
                        zhDesc: parts[2].trim(),
                        enDesc: parts[3].trim()
                    };
                }
                return null;
            }).filter(Boolean);
        } catch (e) {
            console.warn('无法加载 projects.txt，保留页面原有项目节点（不覆盖）', e);
            return;
        }

        if (!projects || projects.length === 0) return;

        projectContainer.innerHTML = '';
        projects.forEach(project => {
            const desc = currentLang === 'zh' ? project.zhDesc : project.enDesc;
            const a = document.createElement('a');
            a.href = project.url || '#';
            a.className = 'project-button';
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            const iconElem = document.createElement('i');
            iconElem.className = project.icon || '';
            a.appendChild(iconElem);
            a.appendChild(document.createTextNode(' ' + (desc || project.url)));
            projectContainer.appendChild(a);
        });
    }

    // ==================== 初始化 ====================
    async function init() {
        // 主题
        const storedTheme = getStoredTheme();
        if (storedTheme === THEME_DARK || storedTheme === THEME_LIGHT) applyTheme(storedTheme);
        else applyTheme(THEME_AUTO);
        updateToggleButtonAppearance();

        // 时钟、年份
        initTimezone();
        initCurrentYear();

        // i18n + 项目
        await loadTranslations();
        const storedLang = getStoredLang();
        const lang = storedLang || getBrowserLang();
        applyTranslation(lang);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();