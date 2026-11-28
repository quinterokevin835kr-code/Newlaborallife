import { Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext.jsx";


// =====================================
// Ruta protegida
// =====================================
const ProtectedRoute = ({
    children,
    rolPermitido
}) => {

    const {
        token,
        usuario
    } = useAuth();


    // =================================
    // Si no hay token
    // =================================
    if (!token) {

        return (
            <Navigate
                to="/login"
                replace
            />
        );

    }


    // =================================
    // Si se exige un rol
    // =================================
    if (
        rolPermitido &&
        usuario?.rol !== rolPermitido
    ) {

        return (
            <Navigate
                to="/"
                replace
            />
        );

    }


    // =================================
    // Usuario autorizado
    // =================================
    return children;

};


export default ProtectedRoute;