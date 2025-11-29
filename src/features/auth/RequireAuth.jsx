import {Navigate, Outlet} from "react-router-dom";
import {useAuth} from "@/hooks/useAuth.js";

export default function RequireAuth() {
    const {isAuthenticated} = useAuth()

    if(!isAuthenticated) return <Navigate to="/login"/>

    return (
        <Outlet/>
    )
}