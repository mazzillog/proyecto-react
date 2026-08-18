function Card1example(){

    const nombre="Luis";
    const Profesion="Programador";
    const ciudad= "Dalton,Ga";
    const btn="Ver Perfil";
    
    return(
        <div className="container">
            <div className="card">
                <img src= "/assets/photo.jpg" />
                <h1>{nombre}</h1>
                <h2>{Profesion}</h2>
                <p>{ciudad}</p>
                <button>
                    {btn}
                </button>


            </div>

        </div>
    );
}

export default Card1example;