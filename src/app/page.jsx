import Image from "next/image";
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
import Hamburguer from "../../public/Hamburguer.png";
import Hamburguer1 from "../../public/Hamburguer_artesanal001.png";
import Hamburguer2 from "../../public/Hamburguer_artesanal002.png";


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
      
      {/*SEÇÃO SABORES DA NOVA TEMPORA*/}
      <section >
        <div className={estilos.sobres_temporada}>
          <h2>Novos Sabores Exclusivos da Temporada</h2>
        </div>
        <div className={estilos.card_container}>
          <div className={estilos.card}>
            <Image src={FrutasTropicais} alt="Sorvete de Frutas Tropicais" />
            <h2>Frutas Tropicais com Coco</h2>
            <p>Refrescante mistura de manga, maracujá e abacaxi.</p>
            <Link href="/Cardapio" className={estilos.botao}>
              Peça Agora
            </Link>
          </div>
          <div className={estilos.card}>
            <Image src={ChocoBelga} alt="Sorvete de Chocolate Belga" />
            <h2>Chocolate Belga com Flor de Sal</h2>
            <p>Chocolate intenso equilibrado com cristais de flor de sal.</p>
            <Link href="/Cardapio" className={estilos.botao}>
              Peça Agora
            </Link>
          </div>
          <div className={estilos.card}>
            <Image src={MorangoManjericao} alt="Sorvete de Morando com Manjericão" />
            <h2>Morango com Manjericão</h2>
            <p>Doce do morango combinado ao frescor aromático do manjericão.</p>
            <Link href="/Cardapio" className={estilos.botao}>
              Peça Agora
            </Link>
          </div>
          <div className={estilos.card}>
            <Image src={DoceDeleite} alt="Sorvete de Doce de Leite" />
            <h2>Doce de Leite com Nozes</h2>
            <p>Cremoso doce de leite com crocantes nozes caramelizadas.</p>
            <Link href="/Cardapio" className={estilos.botao}>
              Peça Agora
            </Link>
          </div>
          <div className={estilos.card}>
            <Image src={ChocoBelga} alt="Sorvete de Chocolate Belga" />
            <h2>Matcha com Mel Silvestre</h2>
            <p>Chá verde matcha suavizado pelo mel silvestre.</p>
            <Link href="/Cardapio" className={estilos.botao}>
              Peça Agora
            </Link>
          </div>
        </div>
      </section>

      {/*SEÇÃO LANCHES*/}
      <div className={estilos.sobres_temporada}>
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
