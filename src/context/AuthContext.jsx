import {createContext, useContext, useState} from 'react'
import {loginUser} from "@/api/authApi.js";

const AuthContext = createContext(null)

export function AuthProvider({children}) {
    const [user, setUser] = useState(null)

    const isAuthenticated = !!user
    const role = user?.role

    const login = async (credentials) => {
        try {
            const data = await loginUser(credentials)
            setUser(data.user)
            localStorage.setItem("token", data.token)
        } catch (e) {
            console.error("Ошибка загрузки пользователя", e.message)
            throw e
        }
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem("token")
    }

    const value = {
        user,
        isAuthenticated,
        role,
        login,
        logout
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)

    if(!context) {
        throw new Error("useAuth must be used within an AuthProvider")
    }
    return context
}