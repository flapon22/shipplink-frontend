import React, { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import api from "~/lib/api";

type UserType = "seller" | "partner"

interface AuthContextType {
    token?: string | null
    user?: UserType
    isLoading?: boolean
    login: (user_type: UserType, email: string, password: string) => Promise<void>
    logout: () => void
}

const AuthContext = createContext<AuthContextType>({
    login: async () => {},
    logout: () => {},
    isLoading: false
})

function AuthProvider({ children } : { children: React.ReactNode }) {

    const [token, setToken] = useState<string | null>()
    const [user, setUser] = useState<UserType>()
    const [isLoading, setIsLoading] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem("token")

        if (token) {
            setToken(token)
            setUser(localStorage.getItem("user") as UserType)
            api.setSecurityData(token)
        } else {
            setToken(null)
            api.setSecurityData(null)
        }
    })

    async function login(user_type: UserType, email: string, password: string) {

        try {

            setIsLoading(true)
            const loginFunction = user_type === "seller" ? api.seller.loginSeller : api.partner.loginDeliveryPartner
            const { data } = await loginFunction({ username:email, password })
    
            if (data?.access_token) {
                setToken(data.access_token)
                setUser(user_type)
                api.setSecurityData(data.access_token)
    
                localStorage.setItem("token", data.access_token)
                localStorage.setItem("user", user_type)

                navigate(`/dashboard`)
    
                console.log("Logged in successfully")
            }

        } catch (error) {
            toast.error("Login failed. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }

    function logout() {
        api.seller.logoutSeller()
        setToken(null)
        setUser(undefined)
        api.setSecurityData(null)

        localStorage.removeItem("token")
        localStorage.removeItem("user")
    }

    return (
        <AuthContext.Provider value={{ token, user, login, logout, isLoading }}>
            {token === undefined ? <div>Loading...</div> : children}
        </AuthContext.Provider>
    )
}

export { AuthContext, AuthProvider, type AuthContextType, type UserType }