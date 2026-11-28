import {
    createContext,
    useContext,
    useState
} from "react";

import { iniciarSesion } from "../services/authService.js";


// =====================================
// Crear contexto
// =====================================
const AuthContext = createContext();


// =====================================
// Proveedor de autenticación
// =====================================
export const AuthProvider = ({ children }) => {

    // =================================
    // Recuperar usuario guardado
    // =================================
    const usuarioGuardado =
        localStorage.getItem("usuario");

    const [usuario, setUsuario] = useState(
        usuarioGuardado
            ? JSON.parse(usuarioGuardado)
            : null
    );


    // =================================
    // Recuperar token guardado
    // =================================
    const [token, setToken] = useState(
        localStorage.getItem("token")
    );


    // =================================
    // Login
    // =================================
    const login = async (datos) => {

        const resultado =
            await iniciarSesion(datos);


        setUsuario(
            resultado.usuario
        );


        setToken(
            resultado.token
        );


        localStorage.setItem(
            "token",
            resultado.token
        );


        localStorage.setItem(
            "usuario",
            JSON.stringify(
                resultado.usuario
            )
        );


        return resultado;
    };


    // =================================
    // Cerrar sesión
    // =================================
    const logout = () => {

        setUsuario(null);

        setToken(null);

        localStorage.removeItem("token");

        localStorage.removeItem("usuario");
    };


    return (
        <AuthContext.Provider
            value={{
                usuario,
                token,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};


// =====================================
// Hook para utilizar autenticación
// =====================================
export const useAuth = () => {

    return useContext(AuthContext);
};