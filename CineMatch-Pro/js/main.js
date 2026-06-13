class Filme {
    constructor(titulo, duracao, capaUrl, youtubeId) {
        this.titulo = titulo;
        this.duracao = parseInt(duracao, 10);
        this.capaUrl = capaUrl;
        this.youtubeId = youtubeId;
    }
}

document.getElementById('form-filme').addEventListener('submit', function(event) {
    event.preventDefault();

    const titulo = document.getElementById('titulo').value;
    const duracao = document.getElementById('duracao').value;
    const capaUrl = document.getElementById('capaUrl').value;
    const youtubeId = document.getElementById('youtubeId').value;

    const novoFilme = new Filme(titulo, duracao, capaUrl, youtubeId);

    const filmesLocalStorage = JSON.parse(localStorage.getItem('cinematch_filmes')) || [];
    filmesLocalStorage.push(novoFilme);

    localStorage.setItem('cinematch_filmes', JSON.stringify(filmesLocalStorage));

    alert('Filme cadastrado com sucesso!');
    document.getElementById('form-filme').reset();
});
