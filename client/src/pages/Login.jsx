import { useState } from "react";
import {
    useNavigate,
    Link
} from "react-router-dom";

import Swal from "sweetalert2";

import { useAuth } from "../context/AuthContext.jsx";


// =====================================
// Página de Login
// =====================================
const Login = () => {

    const navigate = useNavigate();

    const { login } = useAuth();


    // =================================
    // Estados del formulario
    // =================================

    const [correo, setCorreo] = useState("");

    const [password, setPassword] = useState("");

    const [cargando, setCargando] = useState(false);


    // =================================
    // Enviar formulario
    // =================================

    const manejarLogin = async (evento) => {

        evento.preventDefault();

        setCargando(true);


        try {

            const resultado = await login({
                correo,
                password
            });


            await Swal.fire({
                icon: "success",
                title: "Bienvenido",
                text: resultado.mensaje,
                confirmButtonText: "Continuar"
            });


            // =================================
            // Redirigir según el rol
            // =================================

            if (resultado.usuario.rol === "admin") {

                navigate("/admin");

            } else {

                navigate("/");

            }


        } catch (error) {

            const mensaje =
                error.response?.data?.mensaje ||
                "No fue posible iniciar sesión.";


            Swal.fire({
                icon: "error",
                title: "Error de inicio de sesión",
                text: mensaje
            });


        } finally {

            setCargando(false);

        }
    };


    return (

        <div className="login-page">


            {/* =================================
                Encabezado
            ================================= */}

            <div className="login-brand">

                <h1>
                    New Laboral
                </h1>

                <p>
                    Rompiendo barreras hacia nuevas oportunidades.
                </p>

            </div>


            {/* =================================
                Contenido principal
            ================================= */}

            <div className="login-content">


                {/* =================================
                    Formulario
                ================================= */}

                <div className="login-card">


                    <div className="login-card-header">

                        <span>
                            ACCESO
                        </span>

                        <h2>
                            Iniciar sesión
                        </h2>

                        <p>
                            Ingresa a tu cuenta para continuar.
                        </p>

                    </div>


                    <form
                        onSubmit={manejarLogin}
                        className="login-form"
                    >


                        {/* Correo */}

                        <div className="form-group">

                            <label htmlFor="correo">
                                Correo electrónico
                            </label>

                            <input
                                id="correo"
                                type="email"
                                value={correo}
                                onChange={(evento) =>
                                    setCorreo(
                                        evento.target.value
                                    )
                                }
                                placeholder="correo@gmail.com"
                                required
                            />

                        </div>


                        {/* Contraseña */}

                        <div className="form-group">

                            <label htmlFor="password">
                                Contraseña
                            </label>

                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(evento) =>
                                    setPassword(
                                        evento.target.value
                                    )
                                }
                                placeholder="Ingresa tu contraseña"
                                required
                            />

                        </div>


                        {/* Botón de inicio de sesión */}

                        <button
                            type="submit"
                            className="login-button"
                            disabled={cargando}
                        >

                            {cargando
                                ? "Ingresando..."
                                : "Iniciar sesión →"
                            }

                        </button>

                    </form>


                    {/* =================================
                        Registro
                    ================================= */}

                    <div className="register-prompt">

                        <span>
                            ¿No tienes una cuenta?
                        </span>

                        <Link to="/registro">
                            Regístrate
                        </Link>

                    </div>


                </div>


                {/* =================================
                    Quiénes somos
                ================================= */}

                <div className="about-card">

                    <span className="about-label">
                        ¿QUIÉNES SOMOS?
                    </span>

                    <h2>
                        Un equipo con una misión
                    </h2>

                    <p>

                        Somos{" "}

                        <strong>
                            Yilma, Ubeimar, Yenifer y Kevin
                        </strong>

                        , un equipo que creó{" "}

                        <strong>
                            New Laboral
                        </strong>{" "}

                        con la intención de ayudar a las personas
                        a enfrentar los procesos de selección
                        con mayor confianza.

                    </p>


                    <p>

                        Creamos New Laboral para{" "}

                        <strong>
                            romper barreras, dejar atrás los miedos
                            y demostrar que cada persona tiene el potencial
                            para alcanzar nuevas oportunidades.
                        </strong>

                    </p>


                    <div className="motivational-message">

                        “Tu próxima oportunidad comienza
                        cuando decides intentarlo.”

                    </div>

                </div>

            </div>


            {/* =================================
                Footer
            ================================= */}

            <footer className="login-footer">

                <span>
                    New Laboral
                </span>

                <span>
                    Preparándote para tu próxima oportunidad.
                </span>

            </footer>


        </div>

    );

};


export default Login;