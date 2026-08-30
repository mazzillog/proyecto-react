import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import "./styles/global.css";
import Footer from "./components/Footer";
import ServiceCard from "./components/ServiceCard";
import Card1example from "./components/Card1example";
import Card2example from "./components/Card2example";
import Card from "./components/Card";
import ProductCard from "./components/ProductCard";
import ProfileCard from "./components/ProfileCard";
import { use, useState } from "react";
import PasswordToggle  from "./components/PasswordToggle";
import DynamicInput from "./components/DynamicInput";
import "./styles/login.css";
import Login  from "./components/login";
import "./styles/modal.css";
import Modal from "./components/Modal";










function App(){

  function handleClick() {
    console.log("El usuario hizo click");
  }

  function saludar() {
    alert("Hola, bienvenido a React");
  }
  
  function guardar() {
    console.log("Guardando...");
  }

  function eliminar() {
    console.log("Eliminando...");
  }

  function seleccionarProducto(nombre) {
    console.log("Seleccionaste:", nombre);
  }


  function manejarCambio(event) {
    console.log(event.target.value);
  }

  function manejarNombre(event) {

    console.log(
      "Nombre:",
      event.target.value
    );
  }

  function enviarFormulario(event) {

    event.preventDefault();

    console.log("Formulario enviado");

  }

  function enviarform(event){
    event.preventDefault();
    console.log("Formulario Enviado.");
  }

    function nombreescrito(event){
      console.log(
        "nombre escrito:",
        event.target.value
      )
    }
  
  function rojo(){
    console.log("rojo");
  }

   function verde(){
    console.log("verde");
  }

   function azul(){
    console.log("azul");
  }


  const [contador, setContador] = useState(0);

  function aumentar() {

    setContador(contador + 1);
  }

  function disminuir () {
    setContador(contador - 1);
  }


  function reset () {
    setContador(0);

  };









  const [nombre, setNombre] = useState("");

  const [edad, setEdad] = useState(0);

  const [activo, setActivo] = useState(false);

  const [mostrar, setMostrar] = useState(false);

  const [menuAbierto, setMenuAbierto] = useState(false);

  const [servicio, setServicio] = useState("");





  return( 
    <>

    <Navbar/>
    <Hero/>

    

    <h1>formulario.</h1>

    <form onSubmit={enviarform}>
     <input
      type="text" 
      placeholder="nombre" />
      <br />
      <input 
      type="mail" 
      placeholder="email"
      
      />

      <br />

      <textarea 
      placeholder="mensaje">

      </textarea>
      <br />

      <button type="submit">
      Enviar Mensaje
      </button>

    </form>


    <br />

    <h1>Formulariooo</h1>

      <input
        type="text"
        placeholder="Escribe tu nombre"
        onChange={nombreescrito}
      />

    <button onClick={rojo}>
      rojo
    </button>

    <button onClick={verde}>
      Verde
    </button>

    <button onClick={azul}>
      azul
    </button>
    <br />

     <button onClick={handleClick}>
      Haz click
    </button>

    <button onClick={saludar}>
      Saludar
    </button>

    <button onClick={guardar}>
        Guardar
      </button>

      <button onClick={eliminar}>
        Eliminar
      </button>

      <button
        onClick={() => seleccionarProducto("React")}
      >
        React
      </button>

      <button
        onClick={() => seleccionarProducto("Node.js")}
      >
        Node.js
      </button>

      <input
      type="text"
      onChange={manejarCambio}
    />

    <br />

     <h1>Formulario</h1>

      <input
        type="text"
        placeholder="Escribe tu nombre"
        onChange={manejarNombre}
      />

      <br />

      <form onSubmit={enviarFormulario}>

      <input
        type="text"
        placeholder="Nombre"
      />

      <button type="submit">
        Enviar
      </button>

    </form>

    <br />

     <div className="form-container">

      <form
        className="contact-form"
        onSubmit={enviarFormulario}
      >

        <h1>Contacto</h1>

        <input
          type="text"
          placeholder="Nombre"
        />

        <input
          type="email"
          placeholder="Email"
        />

        <textarea
          placeholder="Mensaje"
        />

        <button type="submit">
          Enviar mensaje
        </button>

      </form>

    </div>

    <ServiceCard/>
    <br />
    <Card1example/>
    <br />
    <Card2example/>

        <Card
          nombre="React"
          nivel="Avanzado"
          categoria="Frontend"
          experiencia={3}
          disponible={false}
        />

      <br />

      <section className="services">

      <ServiceCard
        titulo="Diseño Web"
        descripcion="Creamos páginas web modernas."
        precio={500}
      />

      <ServiceCard
        titulo="React"
        descripcion="Aplicaciones web modernas."
        precio={800}
      />

      <ServiceCard
        titulo="Node.js"
        descripcion="APIs y servidores."
        precio={700}
      />

    </section>

    <br />

    <section className="services">

          <ProductCard
        nombre="Iphone 17"
        precio={999}
        categoria="Nuevo"
        
        />

            <ProductCard
        nombre="Iphone 16"
        precio={699}
        categoria="Usado"
        
        />

            <ProductCard
        nombre="Iphone 17 Pro Max"
        precio={1299}
        categoria="Nuevo"
        
        />

    </section>

     <section className="services">

        <ProfileCard
        nombre="Luis"
        prefesion="Frontend Developer"
        ciudad="Dalton"
        experiencia={5}

        />
     </section>

     <br />

     <div className="container">

      <h1 className="contador">{contador}</h1>
      <div className="botonescotainer">
      <button onClick={aumentar} className="boton">
        Sumar
      </button>

      <button onClick={disminuir} className="boton">
         restar
         </button>

         <button onClick={reset} className="boton-reset">
          reset

         </button>
      </div>
    </div>

    <br />

   

    <div>

      <input
        type="text"
        placeholder="Escribe tu nombre"
        onChange={(event) => {
          setNombre(event.target.value);
        }}
      />

      <h1>
        Hola {nombre}
      </h1>

    </div>

    <br />

    <div>

      <button
        onClick={() => setMostrar(!mostrar)}
      >
        Mostrar información
      </button>

      {mostrar && (
        <p>
          Esta información está visible.
        </p>
      )}

    </div>

    <button
  onClick={() => setMenuAbierto(!menuAbierto)}
>
  ☰
</button>
<br />

{menuAbierto && (
  <nav>
    <a>Inicio</a>
    <a>Servicios</a>
    <a>Contacto</a>
  </nav>
)}

<br />

 <div className="service-selector">

  <h1>¿Qué servicio necesitas?</h1>

  <div className="service-buttons">

    <button
      onClick={() => setServicio("Diseño Web")}
    >
      Diseño Web
    </button>

    <button
      onClick={() => setServicio("Desarrollo React")}
    >
      Desarrollo React
    </button>

    <button
      onClick={() => setServicio("Backend")}
    >
      Backend
    </button>

  </div>

  {servicio && (
    <div className="selected-service">
      <span>Servicio seleccionado</span>
      <h2>{servicio}</h2>
    </div>
  )}

</div>
<br />

<PasswordToggle/>
<br />
<DynamicInput/>
<br />
<Login/>
<br />
<Modal/>



  <br />


    <Footer/>
    
    </>

  

  );
}
export default App;

