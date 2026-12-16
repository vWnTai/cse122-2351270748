const themeToggleBtn = document.getElementById('theme-toggle');
const modeLabelEl = document.getElementById('mode-label');

function applyTheme(isDark) {
    document.body.classList.toggle('dark', isDark);
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    modeLabelEl.textContent = isDark ? 'Đang dùng: Chế độ Tối' : 'Đang dùng: Chế độ Sáng';
}

themeToggleBtn.addEventListener('click', function () {
    const nextIsDark = !document.body.classList.contains('dark');
    applyTheme(nextIsDark);
    localStorage.setItem('ex22-theme', nextIsDark ? 'dark' : 'light');
});

document.addEventListener('DOMContentLoaded', function () {
    const savedTheme = localStorage.getItem('ex22-theme');
    applyTheme(savedTheme === 'dark');
});
