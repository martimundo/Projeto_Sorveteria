import Image from "next/image";
import estilos from "./page.module.css";
import banner from "../../public/banner-home.png";
import bannersabores from "../../public/banner-sabores.jpg";
import bannerveventos from "../../public/eventos-image.jpg";
import sobreimagem from "../../public/sobre-image.jpg";

export default function Home() {
  return (
    <>
      <section className={estilos.hero}>
        <div className={estilos.banner}>
          <Image src={banner} alt="Sorvete" width={300} height={300} />
          <h1>Sorvete Artesanal!</h1>
        </div>
      </section>

      {/*SEÇÃO DE DABORES*/}
      <section className={estilos.sabores}>
        <div className={estilos.sabores_banner}>
          <Image src={bannersabores} alt="Banner sabores" />
        </div>

        <div className={estilos.sabores_container}>
          <h2>Nossos sabores</h2>
          <span>Novos e Deliciosos</span>
          <p>Loren ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
      </section>

      {/*SEÇÃO DE EVENTOS*/}
      <section className={estilos.sabores}>        

        <div className={estilos.sabores_container}>
          <h2>Nossos sabores</h2>
          <span>Novos e Deliciosos</span>
          <p>Loren ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
        <div className={estilos.sabores_banner}>
          <Image src={bannerveventos} alt="Banner eventos" />
        </div>
      </section>

{/*SEÇÃO DE DABORES*/}
      <section className={estilos.sabores}>
        <div className={estilos.sabores_banner}>
          <Image src={sobreimagem} alt="Banner sabores" />
        </div>

        <div className={estilos.sabores_container}>
          <h2>Nossos sabores</h2>
          <span>Novos e Deliciosos</span>
          <p>Loren ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
      </section>


    </>

  );
}
