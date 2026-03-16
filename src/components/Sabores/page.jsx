import estilos from "./Sabores.module.css";
import Image from "next/image";
import ChocoBelga from "../../../public/Sorvete_ChocoBelga.png";
import FrutasTropicais from "../../../public/Sorvete Frutas Tropi.png";
import MatchaMel from "../../../public/Sorvete Matcha com Manjericao.png";
import MorangoManjericao from "../../../public/Sorvete Morango com Manjericao.png";
import DoceDeleite from "../../../public/Sorvete Doce de Leit.png";
import Link from "next/link";

export default function Sabores() {
  return (  
  <>
    {/*SEÇÃO SABORES DA NOVA TEMPORA*/ }
    <section>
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

  </>
  )
}