function Card(props){
    return(
        <div>
            <h2>{props.nombre}</h2>
            <p>Nivel: {props.nivel}</p>
            <p>Categoria: {props.categoria}</p>
            <p>Experiencia: {props.experiencia}</p>
            <p>disponibilidad: {props.disponible}</p>
        </div>
    );
}

export default Card;