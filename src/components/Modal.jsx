import { useState } from "react";

function Modal() {

  const [modalAbierto, setModalAbierto] = useState(false);

  return (

    <div>

      <button
        onClick={() => setModalAbierto(true)}
      >
        Abrir modal
      </button>

      {modalAbierto && (

        <div className="modal-overlay">

          <div className="modal">

            <h2>Hola 👋</h2>

            <p>
              Este es nuestro primer modal en React.
            </p>

            <button
              onClick={() => setModalAbierto(false)}
            >
              Cerrar
            </button>

          </div>

        </div>

      )}

    </div>

  );
}

export default Modal;