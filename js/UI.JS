class UI {
    constructor() {
        this.gamesSection = document.getElementById("homePage");
        this.detailsSection = document.getElementById("detailsPage");
        this.navbar = document.getElementById("mainNav");
        this.hero = document.querySelector(".hero-section");
        this.gamesRow = document.getElementById("gamesRow");
        this.detailsContent = document.getElementById("detailsContent");
    }
    displayData(gamesList) {
        let cartona = "";

        gamesList.forEach(game => {
            cartona += `
                <div class="col-lg-3 col-md-6 mb-4">
                    <div class="card bg-dark text-white h-100 game-card" data-id="${game.id}">
                        <img src="${game.thumbnail}" class="card-img-top game-img" alt="${game.title}">
                        <div class="card-body">
                            <h5 class="card-title">${game.title}</h5>
                            <p class="card-text small text-muted custom-card-text">
  ${game.short_description.substring(0, 50)}...
</p>

                        </div>
                        <div class="card-footer d-flex justify-content-between">
                            <span class="badge bg-primary">Free</span>
                            <span class="badge bg-secondary">${game.genre}</span>
                        </div>
                    </div>
                </div>
            `;
        });

        this.gamesRow.innerHTML = cartona;
    }


    displayDetails(game) {
        const content = `
            <div class="row text-white">
                <div class="col-md-4">
                    <img src="${game.thumbnail}" class="w-100 rounded mb-3" />
                </div>

                <div class="col-md-8">
                    <h2>${game.title}</h2>
                    <p><strong>Genre:</strong> ${game.genre}</p>
                    <p><strong>Platform:</strong> ${game.platform}</p>
                    <p><strong>Publisher:</strong> ${game.publisher}</p>
                    <p><strong>Release Date:</strong> ${game.release_date}</p>
                    <p>${game.short_description}</p>

                    <a href="${game.game_url}" class="btn btn-primary" target="_blank">Play Now</a>
                </div>
            </div>
        `;

        this.detailsContent.innerHTML = content;
    }

    showDetails() {
        document.getElementById("btnBack").classList.remove("d-none");
        this.navbar.classList.add("d-none");
        this.hero.classList.add("d-none");

        this.gamesSection.classList.add("d-none");
        this.detailsSection.classList.remove("d-none");
    }

    showHome() {
        document.getElementById("btnBack").classList.add("d-none");
        this.navbar.classList.remove("d-none");
        this.hero.classList.remove("d-none");
        this.detailsSection.classList.add("d-none");
        this.gamesSection.classList.remove("d-none");
    }
}