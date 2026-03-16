import Image from "next/image";
import Sabores from "../components/Sabores/page.jsx";
import Link from "next/link";
import estilos from "./page.module.css";
import banner from "../../public/banner-home.png";
import bannersabores from "../../public/banner-sabores.jpg";
import bannerveventos from "../../public/eventos-image.jpg";
import sobreimagem from "../../public/sobre-image.jpg";
import ChocoBelga from "../../public/Sorvete_ChocoBelga.png";
import FrutasTropicais from "../../public/Sorvete Frutas Tropi.png";
import MatchaMel from "../../public/Sorvete Matcha com Manjericao.png";
import MorangoManjericao from "../../public/Sorvete Morango com Manjericao.png";
import DoceDeleite from "../../public/Sorvete Doce de Leit.png";


export default function Home() {
  return (
    <>
      <section className={estilos.hero}>
        <div className={estilos.banner}>
          <Image src={banner} alt="Sorvete" width={300} height={300} />
          <h1>Sorvete Artesanal!</h1>
        </div>
      </section>

      {/*SEÇÃO DE SABORES*/}
      <section className={estilos.sabores}>
        <div className={estilos.sabores_banner}>
          <Image src={bannersabores} alt="Banner sabores" />
        </div>

        <div className={estilos.sabores_container}>
          <h2>Nossos sabores</h2>
          <span>Novos e Deliciosos</span>
          <p>Uma explosão refrescante de manga, maracujá e abacaxi, suavizada pelo sabor cremoso do coco. Ideal para quem busca leveza e frescor. </p>
        </div>
      </section>

      {/*SEÇÃO DE EVENTOS*/}
      <section className={estilos.sabores}>

        <div className={estilos.sabores_container}>
          <h2>Nossos Eventos</h2>
          <span>Delicia com Sorvete!</span>
          <p>Cada sabor foi desenvolvido para proporcionar experiências únicas, agradando tanto os paladares clássicos quanto os mais aventureiros.</p>
        </div>
        <div className={estilos.sabores_banner}>
          <Image src={bannerveventos} alt="Banner eventos" />
        </div>
      </section>

      {/*SEÇÃO DE SABORES*/}
      <section className={estilos.sabores}>
        <div className={estilos.sabores_banner}>
          <Image src={sobreimagem} alt="Banner sabores" />
        </div>

        <div className={estilos.sabores_container}>
          <h2>Sobre Nós</h2>
          <span>Novos e Deliciosos</span>
          <p>Venha desfrutar esses sabores com os .</p>
        </div>
      </section>
      <Sabores />        

      {/*SEÇÃO LANCHES*/}
      <div className={estilos.titulo_lanches}>
        <h2>Hambúrguer Artesanal</h2>
      </div>
      <section className={estilos.banner_lanches}>

        <div className={estilos.lanches_content}>
          <div className={estilos.lanches_text}>
            <h3>Hambúrguer Artesanal</h3>
            <p>Feito com ingredientes frescos, pão brioche, carne suculenta e acompanhamentos irresistíveis. Uma explosão de sabor para quem ama lanches de verdade!</p>
            <a href="/Cardapio" className={estilos.btn}>Ver Cardápio</a>
          </div>
          <div className={estilos.lanche_image}>            
              
          </div>
        </div>
      </section>
    </>

  );
}
