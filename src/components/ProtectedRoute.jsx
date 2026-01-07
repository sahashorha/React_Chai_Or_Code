import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { Children } from "react";

const ProtectedRoute = ({ Children }) =>{
    const auth = useAuth();
    return auth.isAuthenticated() ? Children : <Navigate to = "/login"/>;
};
export default ProtectedRoute;