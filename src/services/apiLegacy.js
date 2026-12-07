const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

const BASE_URL = "https://api.rawg.io/api";

export async function getPopularGames() {

    const response = await fetch(
        `${BASE_URL}/games?ordering=-added&page_size=4&key=${API_KEY}`
    );

    const data = await response.json();

    return data.results;

}

export async function getGame(id){

    const response = await fetch(
        `${BASE_URL}/games/${id}?key=${API_KEY}`
    );

    return await response.json();

}


export async function searchGames(search, tag = "") {

    let url =
        `${BASE_URL}/games?page_size=12&search=${encodeURIComponent(search)}&key=${API_KEY}`;

    if (tag !== "") {
        url += `&tags=${encodeURIComponent(tag)}`;
    }

    const response = await fetch(url);

    const data = await response.json();

    return data.results;

}

export async function getTags() {

    const response = await fetch(
        `${BASE_URL}/tags?ordering=-games_count&page_size=20&key=${API_KEY}`
    );

    const data = await response.json();

    return data.results;

}