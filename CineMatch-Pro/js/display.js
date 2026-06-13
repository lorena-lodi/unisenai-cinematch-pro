document.addEventListener('DOMContentLoaded', () => {
    const gridCatalogo = document.getElementById('grid-catalogo');
    const totalMinutosEl = document.getElementById('total-minutos');
    const totalFilmesEl = document.getElementById('total-filmes');

    const filmes = JSON.parse(localStorage.getItem('cinematch_filmes')) || [];

    const totalMinutos = filmes.reduce((acumulador, filme) => acumulador + filme.duracao, 0);
    
    totalMinutosEl.textContent = `${totalMinutos} min`;
    totalFilmesEl.textContent = filmes.length;

    if (filmes.length === 0) {
        gridCatalogo.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #a8a8b3;">Nenhum filme catalogado ainda.</p>`;
        return;
    }

    filmes.forEach(filme => {
        const articleCard = document.createElement('article');
        articleCard.classList.add('card');

        articleCard.innerHTML = `
            <div class="card-img-wrapper">
                <img src="${filme.capaUrl}" alt="Capa do filme ${filme.titulo}">
            </div>
            <div class="card-content">
                <h3 class="card-title" title="${filme.titulo}">${filme.titulo}</h3>
                <p class="card-duration">⏱️ Duração: ${filme.duracao} minutos</p>
                <div class="card-video">
                    <iframe 
                        src="https://www.youtube.com/embed/${filme.youtubeId}" 
                        title="Trailer do filme ${filme.titulo}" 
                        allowfullscreen>
                    </iframe>
                </div>
            </div>
        `;

        gridCatalogo.appendChild(articleCard);
    });
});
