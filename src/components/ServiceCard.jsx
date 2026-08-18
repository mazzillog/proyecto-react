function ServiceCard({ titulo, descripcion, precio }) {

  return (

    <div className="service-card">

      <h2>{titulo}</h2>

      <p>{descripcion}</p>

      <strong>${precio}</strong>

      <button>
        Ver servicio
      </button>

    </div>

  );

}

export default ServiceCard;