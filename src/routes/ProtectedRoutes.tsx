import {Outlet, useNavigate} from "react-router-dom";


const ProtectedRoutes=()=> {
    const navigate =useNavigate();
    const isAuthenticated = !!localStorage.getItem("token");
    return isAuthenticated? <Outlet/> : navigate("/login");
}
export default ProtectedRoutes;