import Sabores from "../../components/Sabores/page.jsx";
import estilos from "./sabores.module.css";
import Image from "next/image";
import FrutasVermelhas from "../../../public/FrutasVermelhasHibisco.png";
import Maracuja from "../../../public/MaracujaGengibre.png";
import LimaoSiciliano from "../../../public/LimaoSiciliano.png";
import ChocolateLaranja from "../../../public/ChocolatLaranja.png";
import CocoMatcha from "../../../public/CocoMatcha.png";
import BannerPicole from "../../../public/Banner_Picole.png";


export default function paginaSabores() {
  return (
    <>

      <section className={estilos.banner_sabores}>
        <h1>Os melhores Sabores da Região</h1>
      </section>

      <Sabores />

      <section className={estilos.secao_picoles}>
        <Image src={BannerPicole} alt="Picolés Exóticos" width={400} height={200} />
        <div className={estilos.paragrafo}>
          <h2>Venha experimentar nossos Picolés Exóticos!</h2>
          <p>Descubra sabores únicos e ineditos que vão surpreender seu paladar!</p>
        </div>       
      </section>
     

      <section className={estilos.card_container}>        
        <div className={estilos.card}>
          <Image src={FrutasVermelhas} alt="Frutas Vermelhas com Hibisco" width={80} height={80} />
          <h2>Frutas Vermelhas com Hibisco</h2>
          <p>Explosão de morango, framboesa e hibisco floral. Refrescante e sofisticado.</p>
        </div>

        <div className={estilos.card}>
          <Image src={Maracuja} alt="Maracujá com Gengibre" width={80} height={80} />
          <h2>Maracujá com Gengibre</h2>
          <p>Combinação tropical com toque picante e energizante. Um sabor vibrante.</p>
        </div>

        <div className={estilos.card}>
          <Image src={LimaoSiciliano} alt="Limão Siciliano com Manjericão" width={80} height={80} />
          <h2>Limão Siciliano com Manjericão</h2>
          <p>Cítrico e aromático, ideal para dias quentes. Frescor com personalidade.</p>
        </div>

        <div className={estilos.card}>
          <Image src={ChocolateLaranja} alt="Chocolate Meio Amargo com Laranja" width={80} height={80} />
          <h2>Chocolate Meio Amargo com Laranja</h2>
          <p>Intenso e elegante, com contraste cítrico que surpreende o paladar.</p>
        </div>

        <div className={estilos.card}>
          <Image src={CocoMatcha} alt="Coco com Matcha" width={80} height={80} />
          <h2>Coco com Matcha</h2>
          <p>Exótico e cremoso, une o frescor do coco com o chá verde japonês.</p>
        </div>
      </section>
    </>


  )
}