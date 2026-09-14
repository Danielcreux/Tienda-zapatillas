const THEME_KEY = 'sportstep_theme';

export function createThemeController({ body, toggle, storage }) {
    function render(isDark) {
        body.classList.toggle('dark-mode', isDark);
        toggle.setAttribute('aria-pressed', String(isDark));
        toggle.setAttribute('aria-label', isDark ? 'Activar tema claro' : 'Activar tema oscuro');

        const sun = toggle.querySelector('.fa-sun');
        const moon = toggle.querySelector('.fa-moon');
        const slider = toggle.querySelector('.toggle-slider');
        sun.style.opacity = isDark ? '0.5' : '1';
        moon.style.opacity = isDark ? '1' : '0.5';
        slider.style.transform = isDark ? 'translateX(28px)' : 'translateX(0)';
    }

    return {
        init() {
            render(storage.get(THEME_KEY, 'light') === 'dark');
        },
        toggle() {
            const isDark = !body.classList.contains('dark-mode');
            render(isDark);
            storage.set(THEME_KEY, isDark ? 'dark' : 'light');
        }
    };
}
