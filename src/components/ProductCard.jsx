function ProductCard({nombre, precio,categoria}){
    return(
        <div className="service-card">
            <h2>{nombre}</h2>
            <strong>${precio}</strong>
            <p>{categoria}</p>
            <button>
                Comprar
            </button>

        </div>
    );
}

export default ProductCard;