// Apply the saved preference before the page paints to avoid a theme flash.
(() => {
    const root = document.documentElement;
    let theme = 'light';
    try {
        if (localStorage.getItem('vazhi-theme') === 'dark') theme = 'dark';
    } catch {}

    function applyTheme(next) {
        theme = next;
        root.dataset.theme = theme;
        root.style.colorScheme = theme;
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#17241f' : '#126b58');
        const button = document.getElementById('theme-toggle');
        if (!button) return;
        const translate = key => window.VazhiI18n?.t(key) ?? key;
        const label = translate(theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
        button.setAttribute('aria-label', label);
        button.setAttribute('title', label);
        button.setAttribute('aria-pressed', String(theme === 'dark'));
        button.querySelector('.theme-label').textContent = translate(theme === 'dark' ? 'Light mode' : 'Dark mode');
    }

    window.addEventListener('vazhi:languagechange', () => applyTheme(theme));
    applyTheme(theme);
    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(theme);
        document.getElementById('theme-toggle')?.addEventListener('click', () => {
            applyTheme(theme === 'dark' ? 'light' : 'dark');
            try { localStorage.setItem('vazhi-theme', theme); } catch {}
        });
    });
})();
