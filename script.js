document.addEventListener('DOMContentLoaded', function() {
    const body = document.body;
    const toggleDarkModeBtn = document.getElementById('toggleDarkMode');
    const toggleHighContrastBtn = document.getElementById('toggleHighContrast');

    // Recupera as preferências de acessibilidade salvas (Opcional, mas recomendado para moderna)
    const storedDarkMode = localStorage.getItem('darkMode') === 'true';
    const storedHighContrast = localStorage.getItem('highContrast') === 'true';

    // Aplica o tema salvo (se houver)
    if (storedDarkMode) {
        body.classList.add('dark-theme');
        updateDarkModeButtonText();
    }
    if (storedHighContrast) {
        body.classList.add('high-contrast');
    }

    // --- TEMA ESCURO (Dark Mode) ---
    toggleDarkModeBtn.addEventListener('click', function() {
        body.classList.toggle('dark-theme');
        localStorage.setItem('darkMode', body.classList.contains('dark-theme'));
        updateDarkModeButtonText();
    });

    function updateDarkModeButtonText() {
        toggleDarkModeBtn.innerHTML = body.classList.contains('dark-theme')
            ? '<i class="fas fa-sun"></i> Tema Claro'
            : '<i class="fas fa-moon"></i> Tema Escuro';
    }

    // --- ALTO CONTRASTE (High Contrast) ---
    toggleHighContrastBtn.addEventListener('click', function() {
        body.classList.toggle('high-contrast');
        localStorage.setItem('highContrast', body.classList.contains('high-contrast'));
    });
});