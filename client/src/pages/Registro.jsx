import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import { registrarUsuario } from "../services/usuariosService.js";


// =====================================
// Página de Registro
// =====================================
const Registro = () => {

    const navigate = useNavigate();


    // =================================
    // Estados del formulario
    // =================================

    const [nombre, setNombre] = useState("");

    const [apellido, setApellido] = useState("");

    const [correo, setCorreo] = useState("");

    const [password, setPassword] = useState("");

    const [cargando, setCargando] = useState(false);


    // =================================
    // Registrar usuario
    // =================================

    const manejarRegistro = async (evento) => {

        evento.preventDefault();

        setCargando(true);


        try {

            await registrarUsuario({

                nombre,
                apellido,
                correo,
                password

            });


            await Swal.fire({

                icon: "success",

                title: "Registro exitoso",

                text: "Tu cuenta fue creada correctamente.",

                confirmButtonText: "Ir al login"

            });


            navigate("/login");


        } catch (error) {

            const mensaje =
                error.response?.data?.mensaje ||
                "No fue posible registrar el usuario.";


            Swal.fire({

                icon: "error",

                title: "No fue posible registrarte",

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
                    Formulario de registro
                ================================= */}

                <div className="login-card">

                    <div className="login-card-header">

                        <span>
                            NUEVA CUENTA
                        </span>

                        <h2>
                            Crear cuenta
                        </h2>

                        <p>
                            Regístrate para comenzar tu proceso.
                        </p>

                    </div>


                    <form
                        onSubmit={manejarRegistro}
                        className="login-form"
                    >


                        {/* Nombre */}

                        <div className="form-group">

                            <label htmlFor="nombre">
                                Nombre
                            </label>

                            <input
                                id="nombre"
                                type="text"
                                value={nombre}
                                onChange={(evento) =>
                                    setNombre(
                                        evento.target.value
                                    )
                                }
                                placeholder="Ingresa tu nombre"
                                required
                            />

                        </div>


                        {/* Apellido */}

                        <div className="form-group">

                            <label htmlFor="apellido">
                                Apellido
                            </label>

                            <input
                                id="apellido"
                                type="text"
                                value={apellido}
                                onChange={(evento) =>
                                    setApellido(
                                        evento.target.value
                                    )
                                }
                                placeholder="Ingresa tu apellido"
                                required
                            />

                        </div>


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
                                placeholder="Crea una contraseña"
                                required
                            />

                        </div>


                        {/* Botón */}

                        <button
                            type="submit"
                            className="login-button"
                            disabled={cargando}
                        >

                            {cargando
                                ? "Creando cuenta..."
                                : "Crear cuenta →"
                            }

                        </button>


                        {/* Volver al login */}

                        <button
                            type="button"
                            className="register-back-button"
                            onClick={() => navigate("/login")}
                        >
                            ← Volver al inicio de sesión
                        </button>

                    </form>

                </div>


                {/* =================================
                    Información
                ================================= */}

                <div className="about-card">

                    <span className="about-label">
                        NEW LABORAL
                    </span>

                    <h2>
                        Tu próxima oportunidad
                    </h2>

                    <p>
                        Crea tu cuenta y prepárate para
                        enfrentar tus procesos de selección
                        con mayor confianza.
                    </p>

                    <p>
                        En New Laboral podrás practicar
                        entrevistas y conocer tus resultados
                        para identificar oportunidades de mejora.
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


export default Registro;