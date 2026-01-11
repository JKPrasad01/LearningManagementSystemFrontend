import {type Role, useAuth} from "../Context/AuthContext.tsx";
import {Outlet, useNavigate} from "react-router-dom";

function RoleProtectedRoutes({allowed}:{allowed:Role[]}) {
    const navigate = useNavigate();
    const {isAuthenticated ,hasRole} = useAuth();

    if(!isAuthenticated) return navigate("/login");

    return hasRole(...allowed)?<Outlet/> : navigate("/unauthorized");
}

export default RoleProtectedRoutes;