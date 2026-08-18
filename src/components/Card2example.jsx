function Card2example(){
    const producto="telefono";
    const precio= 120;
    const descuento= 25;
    const btn= "Comprar";
    const total=precio - descuento;

    return(
        <div className="container">
            <div className="card">
                <h1>{producto}</h1>
                <h2>Precio: {precio}</h2>
                <h3>Descueto: {descuento}</h3>
                <h4>Total: {total}</h4>
                <br />
                <button>
                    {btn}
                </button>

            </div>

        </div>



    );
}

export default Card2example;