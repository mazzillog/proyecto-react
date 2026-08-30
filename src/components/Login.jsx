import { useState } from "react";

function Login() {

  const [logueado, setLogueado] = useState(false);

  return (

    <div className="app">

      {logueado ? (

        <div className="dashboard">

          <h1>👋 Bienvenido</h1>

          <p>
            Has iniciado sesión correctamente.
          </p>

          <button
            onClick={() => setLogueado(false)}
          >
            Cerrar sesión
          </button>

        </div>

      ) : (

        <div className="login">

          <h1>Iniciar sesión</h1>

          <input
            type="email"
            placeholder="Email"
          />

          <input
            type="password"
            placeholder="Contraseña"
          />

          <button
            onClick={() => setLogueado(true)}
          >
            Entrar
          </button>

        </div>

      )}

    </div>

  );
}

export default Login;