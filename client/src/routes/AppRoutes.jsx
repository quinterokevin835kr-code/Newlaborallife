import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Login from "../pages/Login.jsx";
import Registro from "../pages/Registro.jsx";
import Home from "../pages/Home.jsx";
import Entrevista from "../pages/Entrevista.jsx";
import ResultadoEntrevista from "../pages/ResultadoEntrevista.jsx";
import Admin from "../pages/Admin.jsx";

import ProtectedRoute from "./ProtectedRoute.jsx";


const AppRoutes = () => {

    return (

        <BrowserRouter>

            <Routes>


                {/* =========================
                    Login
                ========================= */}

                <Route
                    path="/login"
                    element={
                        <Login />
                    }
                />


                {/* =========================
                    Registro
                ========================= */}

                <Route
                    path="/registro"
                    element={
                        <Registro />
                    }
                />


                {/* =========================
                    Inicio candidato
                ========================= */}

                <Route
                    path="/"
                    element={
                        <ProtectedRoute
                            rolPermitido="usuario"
                        >
                            <Home />
                        </ProtectedRoute>
                    }
                />


                {/* =========================
                    Entrevista
                ========================= */}

                <Route
                    path="/entrevista/:entrevistaId"
                    element={
                        <ProtectedRoute
                            rolPermitido="usuario"
                        >
                            <Entrevista />
                        </ProtectedRoute>
                    }
                />


                {/* =========================
                    Resultado entrevista
                ========================= */}

                <Route
                    path="/resultado/:entrevistaId"
                    element={
                        <ProtectedRoute
                            rolPermitido="usuario"
                        >
                            <ResultadoEntrevista />
                        </ProtectedRoute>
                    }
                />


                {/* =========================
                    Panel administrador
                ========================= */}

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute
                            rolPermitido="admin"
                        >
                            <Admin />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>

    );

};


export default AppRoutes;