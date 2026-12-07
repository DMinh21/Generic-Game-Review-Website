const API_URL = import.meta.env.VITE_DATABASE_URL;

export async function submitReview(review) {

    const response = await fetch(
        `${API_URL}/submitReview.php`,
        {
            method: "POST",
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify(review)
        }
    );

    return await response.json();

}


export async function getReviews(gameId, {limit = 5, offset = 0}) {

    const response = await fetch(
        `${API_URL}/getReviews.php?game_id=${gameId}&limit=${limit}&offset=${offset}`
    );

    return await response.json();

}

export async function deleteReview(reviewId, userId) {

    const response = await fetch(`${API_URL}/deleteReview.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            review_id: reviewId,
            user_id: userId
        })
    });

    return await response.json();

}

export async function toggleFavorite(reviewId, userId){

    const response = await fetch(
        `${API_URL}/favoriteReview.php`,
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                review_id:reviewId,
                user_id:userId
            })
        }
    );

    return await response.json();

}