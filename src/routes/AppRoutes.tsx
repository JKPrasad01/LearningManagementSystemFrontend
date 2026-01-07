import {Navigate, Route, Routes} from "react-router-dom";
import Login from "../pages/auth/Login.tsx";
import Signup from "../pages/auth/Signup.tsx";

function AppRoutes() {
    return (
        <Routes>
            {/*Default*/}
            <Route path="/" element={<Navigate to="/login" />} />

            {/*Auth*/}
            <Route path={"/login"} element={<Login/>} />
            <Route path={"/signup"} element={<Signup/>}/>
        </Routes>
    );
}

export default AppRoutes;