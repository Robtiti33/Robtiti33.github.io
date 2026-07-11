document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const loadingMsg = document.getElementById('loadingMsg');
    const cards = document.querySelectorAll('.card');

    // Función para ejecutar la búsqueda con retraso de 3 segundos
    function executeSearch() {
        const text = searchInput.value.toLowerCase().trim();

        // Mostrar aviso de carga
        loadingMsg.style.display = 'block';

        // Esperar 3000ms (3 segundos)
        setTimeout(() => {
            loadingMsg.style.display = 'none';

            cards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();

                if (title.includes(text)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        }, 3000);
    }

    // Evento al presionar el botón de la lupa
    searchBtn.addEventListener('click', () => {
        executeSearch();
    });

    // Evento al presionar 'Enter' dentro del input
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            executeSearch();
        }
    });
});