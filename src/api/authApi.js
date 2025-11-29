const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000"

export async function loginUser(credentials) {
    const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials)
    })

    if(!response.ok) {
        throw new Error("Неверный логин или пароль")
    }

    return response.json()
}

export async function me(token) {
    const response = await fetch(`${API_URL}/auth/me`, {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        },
    })

    if(!response.ok) {
        throw new Error("Сессия истекла")
    }

    return response.json()
}