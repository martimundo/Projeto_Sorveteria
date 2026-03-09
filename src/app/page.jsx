import Image from "next/image";
import estilos from "./page.module.css";
import banner from "../../public/banner-home.png";
import bannersabores from "../../public/banner-sabores.jpg";

export default function Home() {
  return (
    <>
      <section className={estilos.hero}>
        <div className={estilos.banner}>
          <Image src={banner} alt="Sorvete" width={300} height={300} />
          <h1>Sorvete Artesanal!</h1>
        </div>
      </section>

      <section className={estilos.sabores}>
        <div className={estilos.box}>
          <Image src={bannersabores} alt="Banner sabores" />
        </div>

        <div>
          <h2>Nossos sabores</h2>
          <span>Novos e Deliciosos</span>
          <p>Loren ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
      </section>

    </>

  );
}
