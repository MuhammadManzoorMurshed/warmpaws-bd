import { useContext } from "react"
import authContext from "../contexts/auth-context.jsx/AuthContext"

export const useAuth = () => {
    return useContext(authContext);
}