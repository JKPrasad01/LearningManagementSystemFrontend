import {Navigate, Route, Routes} from "react-router-dom";
import Login from "../pages/auth/Login.tsx";
import Signup from "../pages/auth/Signup.tsx";
import UserDashBoard from "../pages/User/UserDashBoard.tsx";
import Demo from "../pages/practices/Demo.tsx";
import ProtectedRoutes from "./ProtectedRoutes.tsx";

function AppRoutes() {
    return (
        <Routes>
            {/*Default*/}
            <Route path="/" element={<Navigate to="/login" />} />

            {/*public routes*/}
            <Route path={"/login"} element={<Login/>} />
            <Route path={"/signup"} element={<Signup/>}/>


            <Route element={<ProtectedRoutes />} >
                <Route path={"/dashboard"} element={<UserDashBoard/>}/>
                <Route path={"/profile"} element={<Demo/>}/>

                {/*/!* Admin only *!/*/}
                {/*<Route element={<RoleProtectedRoutes allowed={["ADMIN"]} />}>*/}
                {/*    <Route path="/admin" element={<AdminDashboard />} />*/}
                {/*</Route>*/}

            </Route>
        </Routes>
    );
}

export default AppRoutes;