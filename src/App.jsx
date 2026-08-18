import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import "./styles/global.css";
import Footer from "./components/Footer";
import ServiceCard from "./components/ServiceCard";
import Card1example from "./components/Card1example";
import Card2example from "./components/Card2example";
import Card from "./components/Card";
import photo from "./assets/photo.jpg";
import ProductCard from "./components/ProductCard";
import ProfileCard from "./components/ProfileCard";


function App(){

  return( 
    <>
    <Navbar/>
    <Hero/>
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

    
     
    <Footer/>
    
    </>

  );
}
export default App;