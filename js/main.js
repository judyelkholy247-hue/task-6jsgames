document.addEventListener("DOMContentLoaded", async() => {
    const api = new Api();
    const ui = new UI();


    let gamesList = await api.getGames();
    ui.displayData(gamesList);
    ui.showHome();


    document.getElementById("gamesRow").addEventListener("click", async(e) => {
        const gameCard = e.target.closest(".game-card");
        if (!gameCard) return;

        const gameId = gameCard.dataset.id;
        let gameDetails = await api.getGameDetails(gameId);

        if (gameDetails) {
            ui.displayDetails(gameDetails);
            ui.showDetails();
        }
    });

    document.getElementById("btnBack").addEventListener("click", () => {
        ui.showHome();
    });
    const filterLinks = document.querySelectorAll(".filter-link");
    filterLinks.forEach(link => {
        link.addEventListener("click", async(e) => {
            e.preventDefault();


            filterLinks.forEach(l => l.classList.remove("active"));


            link.classList.add("active");


            const genre = link.dataset.genre;
            const filteredGames = await api.getGamesByGenre(genre);
            ui.displayData(filteredGames);
        });
    });
});


window.addEventListener('scroll', function() {
    const navbar = document.getElementById('mainNav');
    if (window.scrollY > 50) {
        navbar.classList.add('fixed-top-custom');
    } else {
        navbar.classList.remove('fixed-top-custom');
    }
});