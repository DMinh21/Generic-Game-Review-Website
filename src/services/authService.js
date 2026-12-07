const API_URL = import.meta.env.VITE_DATABASE_URL;

export async function login(username, password) {

    const response = await fetch(`${API_URL}/login.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            username,
            password
        })
    });

    return await response.json();
}

export async function logout() {

    await fetch(`${API_URL}/logout.php`);

    localStorage.removeItem("user");
}

export async function register(user) {

    const response = await fetch(`${API_URL}/register.php`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(user)
    });

    return await response.json();
}



