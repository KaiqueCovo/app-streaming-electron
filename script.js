// Inicializar Lucide Icons
lucide.createIcons();

// Dados Mockados dos Filmes
const movies = [
    {
        title: "Lilo & Stitch",
        year: "2025",
        rating: "7.2",
        image: "https://image.tmdb.org/t/p/w500/A31vEzaO3nL007N2J5Dqg9m2xJk.jpg"
    },
    {
        title: "Straume",
        year: "2024",
        rating: "7.9",
        image: "https://image.tmdb.org/t/p/w500/w0R7J5lW6eU87iYQyZqWkS5F6E.jpg"
    },
    {
        title: "Mission: Impossible - The Final Reckoning",
        year: "2025",
        rating: "8.2",
        image: "https://image.tmdb.org/t/p/w500/eP4S0y1R326127PqBwHn6d4R7H2.jpg"
    },
    {
        title: "Mufasa: The Lion King",
        year: "2024",
        rating: "6.6",
        image: "https://image.tmdb.org/t/p/w500/jbOSUAscJz32aB3475Q42A27aYx.jpg"
    },
    {
        title: "Dune: Part Two",
        year: "2024",
        rating: "8.5",
        image: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2JGjjc91p.jpg"
    },
    {
        title: "Kung Fu Panda 4",
        year: "2024",
        rating: "7.1",
        image: "https://image.tmdb.org/t/p/w500/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg"
    },
    {
        title: "Godzilla x Kong: The New Empire",
        year: "2024",
        rating: "6.8",
        image: "https://image.tmdb.org/t/p/w500/z1p34vh7dEOnLDmyCrlUVLuoDpd.jpg"
    },
    {
        title: "The Fall Guy",
        year: "2024",
        rating: "7.3",
        image: "https://image.tmdb.org/t/p/w500/tSz1qsmSJon0rqjHBxXZmrotbvf.jpg"
    }
];

// Popular o Grid de Filmes
const movieGrid = document.getElementById('movie-grid');

function renderMovies() {
    movieGrid.innerHTML = '';
    movies.forEach(movie => {
        const movieCard = document.createElement('div');
        movieCard.className = 'movie-card';
        
        movieCard.innerHTML = `
            <div class="movie-poster" style="background-image: url('${movie.image}')"></div>
            <h3 class="movie-title">${movie.title}</h3>
            <div class="movie-meta">
                <span class="movie-year">${movie.year}</span>
                <div class="movie-rating">
                    <i data-lucide="star" fill="currentColor"></i>
                    <span>${movie.rating}</span>
                </div>
            </div>
        `;
        
        movieGrid.appendChild(movieCard);
    });
    
    // Atualiza os ícones após inserir novo HTML
    lucide.createIcons();
}

renderMovies();

// Lógica de Categorias (Pílulas)
const categories = document.querySelectorAll('.category-pill');

categories.forEach(category => {
    category.addEventListener('click', () => {
        categories.forEach(c => c.classList.remove('active'));
        category.classList.add('active');
    });
});

// Lógica de Scroll do Carrossel de Categorias
const categoriesList = document.getElementById('categories-list');
const leftArrow = document.querySelector('.nav-arrow.left');
const rightArrow = document.querySelector('.nav-arrow.right');

leftArrow.addEventListener('click', () => {
    categoriesList.scrollBy({ left: -200, behavior: 'smooth' });
});

rightArrow.addEventListener('click', () => {
    categoriesList.scrollBy({ left: 200, behavior: 'smooth' });
});

// Lógica Responsiva: Menu Hambúrguer e Overlay
const sidebar = document.getElementById('sidebar');
const menuBtn = document.getElementById('menu-btn');
const closeBtn = document.getElementById('close-sidebar-btn');
const overlay = document.getElementById('sidebar-overlay');

function toggleSidebar() {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('show');
}

menuBtn.addEventListener('click', toggleSidebar);
closeBtn.addEventListener('click', toggleSidebar);
overlay.addEventListener('click', toggleSidebar);

// Lógica de Notificações Nativas do Electron
const notifyBtn = document.getElementById('notify-btn');

notifyBtn.addEventListener('click', () => {
    // O Electron suporta a API de Notificações nativa do HTML5
    new Notification('Serivia', {
        body: '🍿 Lembrete: Novos episódios da sua série favorita já estão disponíveis!',
        silent: false // Toca som
    });
});
