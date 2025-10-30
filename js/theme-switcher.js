// ====================================
// === Lógica para el cambio de Tema (Dark/Light) ===
// ====================================

document.addEventListener('DOMContentLoaded', () => {
    const themeButton = document.getElementById('theme-btn');
    const body = document.body;
    const savedTheme = localStorage.getItem('theme');
    
    // Configuración inicial del tema
    const initialTheme = savedTheme || 'dark-mode';
    
    // Aplicar el tema guardado o por defecto
    body.classList.add(initialTheme);
    themeButton.textContent = initialTheme === 'dark-mode' ? 'Modo Claro' : 'Modo Oscuro';

    // Event listener para el botón
    themeButton.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            // Cambiar a Modo Claro
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            localStorage.setItem('theme', 'light-mode');
            themeButton.textContent = 'Modo Oscuro';
        } else {
            // Cambiar a Modo Oscuro
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
            themeButton.textContent = 'Modo Claro';
        }
    });
});