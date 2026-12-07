const BASE_URL = "https://www.freetogame.com/api";

let gamesCache = null;


function normalizeGame(game) {
    return {
        ...game,
        name: game.title,
        background_image: game.thumbnail,
        released: game.release_date,
        rating: ((game.id - 1) % 3 + 1) + 1/10 * ((game.id - 1) % 10 + 1), 
        genres: game.genre ? [{ id: 0, name: game.genre }] : []
    };

}

// Fetch the full list once and cache it.
async function fetchAllGames() {

    if (gamesCache) return gamesCache;

    const response = await fetch(`${BASE_URL}/games`);
    const data = await response.json();

    gamesCache = data.map(normalizeGame);

    return gamesCache;

}

export async function getPopularGames() {

    const response = await fetch(`${BASE_URL}/games?sort-by=relevance`);
    const data = await response.json();

    return data.slice(0, 4).map(normalizeGame);

}

export async function getGame(id) {

    const response = await fetch(`${BASE_URL}/game?id=${id}`);
    const data = await response.json();

    return normalizeGame(data);

}

export async function searchGames(search) {

    const games = await fetchAllGames();
    const term = search.toLowerCase();

    return games
        .filter(game => game.title.toLowerCase().includes(term))
        .slice(0, 12);

}

export async function getTags() {
    const games = await fetchAllGames();
    const tags = new Set();

    games.forEach(game => {
        if (game.genre) {
            tags.add(game.genre);
        }
    });

    return Array.from(tags).map((tag, index) => ({ id: index, name: tag }));
}