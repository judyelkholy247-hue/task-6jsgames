class Api {
    constructor() {
        this.baseUrl = "https://free-to-play-games-database.p.rapidapi.com/api";
        this.headers = {
            "x-rapidapi-key": "ee839c53f2mshe6589c1da446722p159dc9jsn9a321a5b174b",
            "x-rapidapi-host": "free-to-play-games-database.p.rapidapi.com"
        };
    }

    async getGames() {
        const url = `${this.baseUrl}/games?platform=browser&category=mmorpg&sort-by=release-date`;

        try {
            const response = await fetch(url, { method: "GET", headers: this.headers });

            if (!response.ok) throw new Error("Error loading games");

            return await response.json();
        } catch (error) {
            console.error("API ERROR (games): ", error);
            return [];
        }
    }

    async getGameDetails(id) {
        const url = `${this.baseUrl}/game?id=${id}`;

        try {
            const response = await fetch(url, { method: "GET", headers: this.headers });

            if (!response.ok) throw new Error("Error loading details");

            return await response.json();
        } catch (error) {
            console.error("API ERROR (details): ", error);
            return null;
        }
    }

    async getGamesByGenre(genre) {
        const url = `${this.baseUrl}/games?platform=browser&category=${genre}&sort-by=release-date`;
        try {
            const response = await fetch(url, { method: "GET", headers: this.headers });
            if (!response.ok) throw new Error("Error loading games by genre");
            return await response.json();
        } catch (error) {
            console.error("API ERROR (games by genre): ", error);
            return [];
        }
    }
}