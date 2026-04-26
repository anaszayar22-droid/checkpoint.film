const searchInput = document.getElementById('search');

searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const movies = document.querySelectorAll('.movie');

    movies.forEach(movie => {
        const title = movie.querySelector('h3').innerText.toLowerCase();
        if(title.includes(term)) {
            movie.style.display = 'block';
        } else {
            movie.style.display = 'none';
        }
    });
});