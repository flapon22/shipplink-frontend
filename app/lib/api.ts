import { Api } from "./client";

const api  = new Api({
    baseURL: "https://shipplink-zalem-7e6308e8.koyeb.app",
    securityWorker: (token) => {
        if (token) {
            return {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        }
        return {}
    }
})

export default api