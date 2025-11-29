import {Navigate, Outlet} from "react-router-dom";
import {useAuth} from "@/hooks/useAuth.js";

export default function RequireRole({allowedRoles}) {
    const {user} = useAuth()

    if(!allowedRoles.includes(user.role)) return <Navigate to="/"/>

    return (
        <Outlet/>
    )
}